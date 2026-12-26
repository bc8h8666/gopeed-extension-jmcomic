"""Test-only driver for the official 64-bit Windows Gopeed desktop library.
No existing profiles, API listener or Flutter automation. One host per process.
"""
from __future__ import annotations
import ctypes as ct
import json
import os
from pathlib import Path
import queue
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]
EXT = ROOT / os.environ.get("JM_BUILD_DIR","extension")
RUNS = ROOT / '.test-runs'

class StartResult(ct.Structure):
    _fields_ = [('port', ct.c_int64), ('err', ct.c_void_p)]

Callback = ct.CFUNCTYPE(None, ct.c_uint64, ct.c_int, ct.c_void_p)

class Host:
    def __init__(self, subdirs=()):
        RUNS.mkdir(exist_ok=True)
        self.run = Path(tempfile.mkdtemp(prefix="gp-", dir=RUNS))
        self.out = self.run / 'out'
        self.out.mkdir()
        self.allowed = [self.out]
        for subdir in subdirs:
            path = (self.out / subdir).resolve()
            if self.out not in path.parents:
                raise ValueError("Invalid fixture path")
            self.allowed.append(path)
        print('Test directory:', self.run, flush=True)
        path = Path(os.environ.get("GOPEED_HOME", Path.home() / "AppData" / "Local" / "Programs" / "gopeed")).resolve()
        if not (path / 'libgopeed.dll').is_file():
            raise RuntimeError("Set GOPEED_HOME to the directory containing libgopeed.dll.")
        self.dlls = os.add_dll_directory(str(path))
        os.environ['PATH'] = str(path) + os.pathsep + os.environ['PATH']
        self.dll = ct.CDLL(str(path / 'libgopeed.dll'))
        self.dll.Start.argtypes = [ct.c_char_p]
        self.dll.Start.restype = StartResult
        self.dll.Stop.argtypes = []
        self.dll.Stop.restype = None
        self.dll.InvokeAsync.argtypes = [ct.c_char_p] * 4 + [ct.c_uint64, Callback]
        self.dll.InvokeAsync.restype = None
        self.dll.FreeCString.argtypes = [ct.c_void_p]
        self.dll.FreeCString.restype = None
        self.callback = Callback(self.complete)
        self.results = queue.Queue()
        self.seq = 0

    def complete(self, rid, ok, buf):
        result = ct.string_at(buf).decode('utf-8', 'replace')
        self.dll.FreeCString(buf)
        self.results.put((rid, ok, result))

    def __enter__(self):
        cfg = dict(network="tcp", address="127.0.0.1:0", apiEnable=False, storage="mem",
                   storageDir=str(self.run / "storage"), tempDir=str(self.run / "temp"),
                   # Gopeed checks these using Go filepath.Match. Escape literal brackets.
                   whiteDownloadDirs=[str(p).replace("[", "[[]") for p in self.allowed], refreshInterval=100)
        result = self.dll.Start(json.dumps(cfg, ensure_ascii=False).encode())
        if result.err:
            raise RuntimeError(ct.string_at(result.err).decode())
        self.info = self.call("GET", "info")
        print("Engine:", self.info, flush=True)
        return self

    def __exit__(self, *args):
        self.dll.Stop()
        self.dlls.close()

    def call(self, method, path, data=None):
        self.seq += 1
        payload = b"" if data is None else json.dumps(data, ensure_ascii=False).encode()
        self.dll.InvokeAsync(method.encode(), ("/api/v1/" + path).encode(), b"", payload, self.seq, self.callback)
        rid, ok, content = self.results.get(timeout=85)
        if not ok or self.seq != rid:
            raise RuntimeError(content[:500])
        body = json.loads(content)
        if body['code'] != 0:
            raise RuntimeError(f"{method} {path}: {body.get('msg', str(body))[:600]}")
        return body.get('data')

    def install(self, directory):
        return self.call("POST", "extensions", {"url": str(directory.resolve()), "devMode": True})

    def resolve(self, url):
        # On URL fixture tests a missed match must not fall through to the network.
        req = {"rawUrl":url, "url":"fixture:offline"} if url.startswith(("https:","http:")) else {"url":url}
        return self.call("POST", "resolve", {"req": req})["res"]

    def create(self, item, out=None):
        opts = dict(name=item["name"], path=str(out or self.out), skipAutoCategorize=True)
        return self.call("POST", "tasks", dict(req=item["req"], opts=opts))

    def group(self, resource, selected=None):
        # Mirror PendingDownload.creationItems / planDownloads on desktop v2.0.
        items = []
        for i, f in enumerate(resource["files"]):
            if selected is not None and i not in selected:
                continue
            opts = dict(name=f["name"], path=f.get("path",""), size=f.get("size",0), skipAutoCategorize=True)
            items.append(dict(req=f["req"], opts=opts))
        result = self.call("POST", "tasks/batch", dict(group=True, groupName=resource["name"],
                           opts=dict(path=str(self.out)), reqs=items))
        assert result["parentId"] and len(result["taskIds"]) == len(items)
        return result["taskIds"]

    def wait(self, ids, timeout=90):
        end = time.monotonic() + timeout
        pending = set(ids)
        while pending and time.monotonic() < end:
            for task_id in list(pending):
                task = self.call("GET", "tasks/" + task_id)
                if task["status"] == "error":
                    raise RuntimeError(f"Download failed: {task.get('error', task.get('errorMsg', task['status']))}")
                if task["status"] == "done":
                    pending.remove(task_id)
            if pending:
                time.sleep(.12)
        if pending:
            raise TimeoutError(f"{len(pending)} unfinished, last status={task['status']}")

if __name__ == "__main__":
    with Host() as host:
        probe = host.run / "probe"
        probe.mkdir()
        fixtures = ROOT / "tests" / "probe"
        (probe / "manifest.json").write_bytes((fixtures / "manifest.fixture.json").read_bytes())
        (probe / "index.js").write_bytes((fixtures / "index.js").read_bytes())
        print("Installed:", host.install(probe))
        res = host.resolve("jm:123456")
        print("Resolved:", res["name"], flush=True)
        host.wait([host.create(item) for item in res['files']])
        assert (host.out / "hello.txt").read_bytes() == b"hello world"
        print("PASS: original Gopeed Blob wrote the expected 11 bytes.")
