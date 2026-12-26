"""Loopback-only git HTTP install and update test for the Gopeed 2.0.0 engine.

The fixture repository, generated manifests, git helper files and engine storage
stay inside Host.run. The temporary HTTP server binds only 127.0.0.1 on an
ephemeral port, serves only git-upload-pack/info/refs for one fixed repository
path, rejects receive-pack, and shuts down before the test returns.
"""
from __future__ import annotations

import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, quote, urlsplit

from gopeed_host import EXT, Host

REPO_NAME = "repo.git"
DIRECTORY = "extension"
AUTHOR = "test"
REMOTE_NAME = "Gopeed Loopback Test"
REMOTE_EMAIL = "loopback@127.0.0.1"
DEMO_NAME = "JM - Gopeed 自测"
DEMO_FILES = ["01-input.png", "02-restored.png"]
MAX_BODY = 1024 * 1024


def _git_env(home: Path, tmp: Path) -> dict[str, str]:
    env = {k:v for k,v in os.environ.items() if not k.upper().startswith("GIT_")}
    env.update({
        "GIT_CONFIG_GLOBAL": os.devnull,
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_TERMINAL_PROMPT": "0",
        "HOME": str(home),
        "TMP": str(tmp),
        "TEMP": str(tmp),
    })
    return env


def _run(cmd: list[str], cwd: Path, env: dict[str, str], *, timeout: int = 60) -> str:
    proc = subprocess.run(
        cmd,
        cwd=str(cwd),
        env=env,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        timeout=timeout,
    )
    if proc.returncode:
        detail = proc.stderr.decode("utf-8", "replace").strip()[:800]
        raise RuntimeError(f"{' '.join(cmd)} failed with exit {proc.returncode}: {detail}")
    return proc.stdout.decode("utf-8", "replace").strip()


def _parse_cgi(raw: bytes) -> tuple[int, dict[str, str], bytes]:
    if b"\r\n\r\n" in raw:
        head, body = raw.split(b"\r\n\r\n", 1)
    elif b"\n\n" in raw:
        head, body = raw.split(b"\n\n", 1)
    else:
        raise RuntimeError("git-http-backend returned no CGI header block")
    status = 200
    headers: dict[str, str] = {}
    for line in head.decode("latin-1").splitlines():
        if not line.strip():
            continue
        name, sep, value = line.partition(":")
        if not sep:
            raise RuntimeError("Malformed CGI header from git-http-backend")
        if name.strip().lower() == "status":
            status = int(value.strip().split()[0])
        else:
            headers[name.strip()] = value.strip()
    return status, headers, body


class _GitHttpHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = "LoopbackGitTest/1.0"

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        self._dispatch("GET")

    def do_POST(self):
        self._dispatch("POST")

    def _reply(self, status: int, body: bytes = b"", headers: dict[str, str] | None = None):
        headers = headers or {}
        self.send_response(status)
        has_type = False
        for key, value in headers.items():
            lower = key.lower()
            if lower in {"status", "content-length", "transfer-encoding", "connection"}:
                continue
            if lower == "content-type":
                has_type = True
            self.send_header(key, value)
        if not has_type:
            self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Connection", "close")
        self.end_headers()
        if body:
            self.wfile.write(body)
        self.close_connection = True

    def _read_body(self) -> bytes:
        self.connection.settimeout(10)
        if "chunked" in self.headers.get("Transfer-Encoding", "").lower():
            chunks: list[bytes] = []
            total = 0
            while True:
                line = self.rfile.readline(65536)
                if not line:
                    raise RuntimeError("Truncated chunked request body")
                size = int(line.split(b";", 1)[0].strip(), 16)
                if size < 0:
                    raise RuntimeError("Invalid chunk length")
                if size == 0:
                    while True:
                        trailer = self.rfile.readline(65536)
                        if trailer in (b"\r\n", b"\n", b""):
                            break
                    break
                total += size
                if total > MAX_BODY:
                    raise RuntimeError("Request body too large")
                chunks.append(self.rfile.read(size))
                if self.rfile.read(2) != b"\r\n":
                    raise RuntimeError("Malformed chunk terminator")
            return b"".join(chunks)
        raw_length = self.headers.get("Content-Length")
        if raw_length is None:
            return b""
        length = int(raw_length)
        if length < 0 or length > MAX_BODY:
            raise RuntimeError("Invalid Content-Length")
        return self.rfile.read(length) if length else b""

    def _dispatch(self, method: str):
        fixture: LoopbackGitServer = self.server.fixture
        parsed = urlsplit(self.path)
        path, query = parsed.path, parsed.query
        if "receive-pack" in path or "receive-pack" in query:
            self._reply(403, b"receive-pack is disabled in this fixture\n")
            return
        try:
            if path == fixture.info_refs_path:
                if method != "GET":
                    self._reply(403, b"info/refs only supports GET\n")
                    return
                params = parse_qs(query, keep_blank_values=True)
                if params != {"service": ["git-upload-pack"]}:
                    self._reply(403, b"only service=git-upload-pack is allowed\n")
                    return
                body = b""
                cgi_query = "service=git-upload-pack"
            elif path == fixture.upload_pack_path:
                if method != "POST":
                    self._reply(403, b"git-upload-pack only supports POST\n")
                    return
                if query:
                    self._reply(403, b"unexpected query for git-upload-pack\n")
                    return
                body = self._read_body()
                cgi_query = ""
            else:
                self._reply(404, b"unknown fixture path\n")
                return
            raw = fixture.run_cgi(method, path, cgi_query, self.headers, body)
            status, headers, output = _parse_cgi(raw)
            self._reply(status, output, headers)
        except Exception as exc:
            self._reply(500, f"fixture error: {exc}\n".encode("utf-8"))


class LoopbackGitServer:
    """Temporary git-http-backend server restricted to one local repository."""

    def __init__(self, git_root: Path, repo_name: str = REPO_NAME):
        self.root = Path(git_root).resolve()
        self.root.mkdir(parents=True, exist_ok=True)
        self.repo = self.root / repo_name
        self.repo_name = repo_name
        self.home = self.root.parent / "git-home"
        self.tmp = self.root.parent / "git-tmp"
        self.templates = self.tmp / "empty-template"
        for path in (self.home, self.tmp, self.templates):
            path.mkdir(parents=True, exist_ok=True)
        self.env = _git_env(self.home, self.tmp)
        self.git_exe = shutil.which("git")
        if not self.git_exe:
            raise RuntimeError("git is required for the loopback install test")
        self.git_exec_path = Path(_run([self.git_exe, "--exec-path"], self.root, self.env))
        backend_name = "git-http-backend.exe" if os.name == "nt" else "git-http-backend"
        self.backend = self.git_exec_path / backend_name
        if not self.backend.is_file():
            found = shutil.which("git-http-backend")
            if not found:
                raise RuntimeError(f"git-http-backend not found under {self.git_exec_path}")
            self.backend = Path(found)
        self.httpd: ThreadingHTTPServer | None = None
        self.thread: threading.Thread | None = None
        self.port: int | None = None

    @property
    def info_refs_path(self) -> str:
        return f"/{self.repo_name}/info/refs"

    @property
    def upload_pack_path(self) -> str:
        return f"/{self.repo_name}/git-upload-pack"

    @property
    def receive_pack_path(self) -> str:
        return f"/{self.repo_name}/git-receive-pack"

    @property
    def repo_url(self) -> str:
        if self.port is None:
            raise RuntimeError("Loopback git server has not started")
        return f"http://127.0.0.1:{self.port}/{self.repo_name}"

    def start(self):
        if self.httpd is not None:
            raise RuntimeError("Loopback git server is already running")
        self.httpd = ThreadingHTTPServer(("127.0.0.1", 0), _GitHttpHandler)
        self.httpd.fixture = self
        self.httpd.daemon_threads = True
        self.port = self.httpd.server_address[1]
        self.thread = threading.Thread(
            target=self.httpd.serve_forever,
            kwargs={"poll_interval": 0.05},
            name="loopback-git-http",
            daemon=True,
        )
        self.thread.start()
        return self

    def close(self):
        if self.httpd is not None:
            self.httpd.shutdown()
            self.httpd.server_close()
            self.httpd = None
        if self.thread is not None:
            self.thread.join(timeout=5)
            self.thread = None

    def __enter__(self):
        return self.start()

    def __exit__(self, *args):
        self.close()

    def git(self, *args: str) -> str:
        return _run([self.git_exe, "-C", str(self.repo), *args], self.root, self.env)

    def init_repo(self):
        _run(
            [self.git_exe, "init", "-b", "main", f"--template={self.templates}", str(self.repo)],
            self.root,
            self.env,
        )
        self.git("config", "--local", "http.uploadpack", "true")
        self.git("config", "--local", "http.receivepack", "false")
        self.git("config", "--local", "core.autocrlf", "false")

    def commit(self, message: str):
        self.git(
            "-c", f"user.name={REMOTE_NAME}",
            "-c", f"user.email={REMOTE_EMAIL}",
            "-c", "commit.gpgsign=false",
            "commit", "-m", message,
        )

    def run_cgi(self, method: str, path_info: str, query: str, headers, body: bytes) -> bytes:
        env = self.env.copy()
        env.update({
            "GIT_PROJECT_ROOT": str(self.root),
            "GIT_HTTP_EXPORT_ALL": "1",
            "GIT_EXEC_PATH": str(self.git_exec_path),
            "REQUEST_METHOD": method,
            "PATH_INFO": path_info,
            "QUERY_STRING": query,
            "CONTENT_TYPE": headers.get("Content-Type", ""),
            "REMOTE_ADDR": "127.0.0.1",
            "SERVER_NAME": "127.0.0.1",
            "SERVER_PORT": str(self.port),
            "SERVER_PROTOCOL": "HTTP/1.1",
            "GATEWAY_INTERFACE": "CGI/1.1",
            "SCRIPT_NAME": "",
            "REQUEST_URI": path_info + (("?" + query) if query else ""),
        })
        if headers.get("Git-Protocol"):
            env["HTTP_GIT_PROTOCOL"] = headers["Git-Protocol"]
        if headers.get("Content-Encoding"):
            env["HTTP_CONTENT_ENCODING"] = headers["Content-Encoding"]
        if body:
            env["CONTENT_LENGTH"] = str(len(body))
        elif headers.get("Content-Length") is not None:
            env["CONTENT_LENGTH"] = headers["Content-Length"]
        proc = subprocess.run(
            [str(self.backend)],
            input=body,
            env=env,
            cwd=str(self.root),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=60,
        )
        if proc.returncode:
            detail = proc.stderr.decode("utf-8", "replace").strip()[:800]
            raise RuntimeError(f"git-http-backend exited {proc.returncode}: {detail}")
        return proc.stdout


def _next_version(version: str) -> str:
    match = re.fullmatch(r"(\d+)\.(\d+)\.(\d+)", version.strip())
    if not match:
        raise AssertionError(f"Expected a three-part numeric version in EXT/manifest.json, got {version!r}")
    major, minor, patch = (int(part) for part in match.groups())
    return f"{major}.{minor}.{patch + 1}"


def _installed(gp: Host, name: str) -> dict:
    items = gp.call("GET", "extensions") or []
    assert isinstance(items, list), f"Unexpected extensions response: {items!r}"
    matches = [item for item in items if isinstance(item, dict) and item.get("name") == name]
    assert len(matches) == 1, f"Expected one installed extension named {name!r}, got {items!r}"
    entry = matches[0]
    if "author" in entry:
        assert entry["author"] == AUTHOR, entry
    return entry


def _wait_version(gp: Host, name: str, expected: str, timeout: float = 25.0) -> dict:
    deadline = time.monotonic() + timeout
    while True:
        entry = _installed(gp, name)
        if entry.get("version") == expected:
            return entry
        if time.monotonic() >= deadline:
            raise AssertionError(f"Expected installed version {expected!r}, got {entry.get('version')!r}")
        time.sleep(0.2)


def _new_version(data):
    if isinstance(data, dict):
        return data.get("newVersion")
    if isinstance(data, str):
        return data
    return None


def _update_path(identity: str) -> str:
    return "extensions/" + quote(identity, safe="@.-_~") + "/update"


def _check_update(gp: Host, entry: dict, install_result, name: str, expected: str) -> tuple[str, object]:
    identity = f"{AUTHOR}@{name}"
    assert install_result == identity and entry["identity"] == identity
    data = gp.call("GET", _update_path(identity))
    assert _new_version(data) == expected, data
    return identity, data


def _check_demo(gp: Host, stage: str):
    result = gp.resolve("jm:test")
    assert result.get("name") == DEMO_NAME, f"{stage}: unexpected jm:test name {result.get('name')!r}"
    files = result.get("files") or []
    names = [item.get("name") for item in files]
    assert names == DEMO_FILES, f"{stage}: unexpected jm:test files {names!r}"
    assert all(int(item.get("size") or 0) > 0 for item in files), f"{stage}: empty jm:test output"
    for item in files:
        item["name"] = stage.replace(" ", "-") + "-" + item["name"]
    gp.wait([gp.create(item) for item in files])
    for item in files:
        data = (gp.out / item["name"]).read_bytes()
        assert data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) == item["size"]
    print(f"PASS: {stage} jm:test saved {len(files)} PNG files")


def test():
    source_manifest = EXT / "manifest.json"
    if not EXT.is_dir() or not source_manifest.is_file():
        raise RuntimeError(f"Missing built extension at {EXT}; build it before running this test")
    original = json.loads(source_manifest.read_text("utf-8"))
    name = original.get("name")
    base_version = original.get("version")
    assert isinstance(name, str) and name, f"Missing manifest name in {source_manifest}"
    assert isinstance(base_version, str) and base_version, f"Missing manifest version in {source_manifest}"
    next_version = _next_version(base_version)
    print(f"Extension {EXT} version {base_version} -> {next_version}")

    with Host([DEMO_NAME]) as gp:
        git_root = gp.run / "git"
        git_root.mkdir()
        server = LoopbackGitServer(git_root)
        server.start()
        try:
            server.init_repo()
            target = server.repo / DIRECTORY
            shutil.copytree(EXT, target)
            manifest_path = target / "manifest.json"
            spec = json.loads(manifest_path.read_text("utf-8"))
            spec["author"] = AUTHOR
            spec["homepage"] = server.repo_url
            repository = dict(spec.get("repository") or {})
            repository["url"] = server.repo_url
            repository["directory"] = DIRECTORY
            spec["repository"] = repository
            manifest_path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            parsed = urlsplit(repository["url"])
            assert parsed.scheme == "http" and parsed.hostname == "127.0.0.1"
            assert parsed.port == server.port and parsed.path == "/" + REPO_NAME
            assert not parsed.username and not parsed.password and not parsed.query and not parsed.fragment
            server.git("add", "--", DIRECTORY)
            server.commit(f"loopback fixture {base_version}")

            install_url = server.repo_url + "#" + DIRECTORY
            print("Install URL:", install_url)
            install_result = gp.call("POST", "extensions", {"url": install_url, "devMode": False})
            print("Install result:", install_result)
            entry = _wait_version(gp, name, base_version)
            shown = {key: entry[key] for key in ("name", "author", "version", "identity") if key in entry}
            print("Installed:", shown)
            _check_demo(gp, "after git install")

            spec["version"] = next_version
            manifest_path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            server.git("add", "--", f"{DIRECTORY}/manifest.json")
            server.commit(f"loopback fixture {next_version}")

            identity, update_info = _check_update(gp, entry, install_result, name, next_version)
            print("GET update response:", update_info)
            print(f"PASS: GET extensions/{identity}/update reported newVersion={next_version}")
            update_result = gp.call("POST", _update_path(identity), {})
            print("POST update result:", update_result)
            entry = _wait_version(gp, name, next_version)
            print(f"PASS: POST extensions/{identity}/update installed version {entry['version']}")
            _check_demo(gp, "after upgrade")
        finally:
            server.close()

    print("PASS: loopback HTTP git URL#extension install, update check, upgrade and jm:test passed")


if __name__ == "__main__":
    test()
