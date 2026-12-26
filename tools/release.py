"""Produce local, reproducible archives after the offline suite. Never publish."""
from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import shutil
import subprocess
import sys
import tempfile
import zipfile

import yaml

ROOT = Path(__file__).resolve().parents[1]
RUNS = ROOT / ".test-runs"
DIST = ROOT / "dist"
PLUGIN = ("manifest.json", "index.js", "icon.png", "README.md", "LICENSE", "THIRD_PARTY_NOTICES.md")
# A narrow allowlist keeps logs, local caches, credentials and samples out of both ZIPs.
SOURCE = (
    ".gitattributes", ".gitignore", "README.md", "SECURITY.md", "CHANGELOG.md", "LICENSE",
    "THIRD_PARTY_NOTICES.md", "requirements-dev.txt", "package-lock.json", "package.json",
    ".github/ISSUE_TEMPLATE/config.yml", ".github/ISSUE_TEMPLATE/bug_report.yml",
    "docs/DEVELOPMENT.md", "docs/assets/01-input.png", "docs/assets/02-restored.png",
    "src/manifest.template.json", "src/INSTALL.md", "src/icon.png", "src/web-hosts.json",
    "src/main.js", "src/parser.js", "src/image.js", "src/network.js", "src/demo.js", "src/sdk-url.mjs",
    "tools/build.mjs", "tools/sdk.mjs", "tools/release.py",
    "vendor/blueimp-LICENSE.txt", "vendor/md5.min.js", "tests/package.test.mjs",
    "tests/probe/manifest.fixture.json", "tests/probe/index.js",
    "tests/gopeed_host.py", "tests/live.py", "tests/demo.py", "tests/images.py",
    "tests/reference.py", "tests/offline_site.py", "tests/selection.py", "tests/input_cases.py",
    "tests/multibook.py", "tests/retry.py", "tests/auto_mode.py", "tests/local_update.py",
    "tests/git_install.py",
) + tuple("extension/" + name for name in PLUGIN)


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def capture(*args, env):
    result = subprocess.run(args, cwd=ROOT, env=env, encoding="utf8", errors="replace",
                            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=360)
    print(result.stdout, end="", flush=True)
    result.check_returncode()
    return result.stdout.splitlines()


def check_forms():
    folder = ROOT / ".github/ISSUE_TEMPLATE"
    assert yaml.safe_load((folder/"config.yml").read_text("utf8"))["blank_issues_enabled"] is False
    form = yaml.safe_load((folder/"bug_report.yml").read_text("utf8"))
    assert form["name"] and form["description"] and form["body"]
    fields = [x for x in form["body"] if x["type"] != "markdown"]
    labels = [x["attributes"]["label"] for x in fields]
    assert len(labels) == len(set(labels))
    assert any(x["type"] == "checkboxes" and x["attributes"]["options"][0]["required"] for x in fields)
    print("PASS: issue form fields and reporting options")


def archive(path, base, names, slug, extract):
    assert len(names) == len(set(names))
    expected = {}
    for name in sorted(names):
        item = base / name
        if not item.is_file() or item.is_symlink() or not item.resolve().is_relative_to(base.resolve()):
            raise ValueError(f"Missing or unsafe release input: {name}")
        assert not PurePosixPath(name).is_absolute() and ".." not in PurePosixPath(name).parts
        expected[slug + "/" + name] = item.read_bytes()
    with zipfile.ZipFile(path, "w") as z:
        for name, data in expected.items():
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None and z.namelist() == list(expected)
        z.extractall(extract)
    for key, data in expected.items():
        assert (extract / key).read_bytes() == data
    print("PASS: verified", path.name, len(expected), "files", flush=True)
    return extract / slug


def main():
    if not __debug__:
        raise RuntimeError("Use Python without -O to keep assertions enabled.")
    env = dict(os.environ, JM_BUILD_DIR="extension", PYTHONDONTWRITEBYTECODE="1",
               PYTHONUTF8="1", NO_PROXY="127.0.0.1,localhost")
    check_forms()
    capture("node", "tools/build.mjs", "--check", env=env)
    capture("node", "--test", "tests/package.test.mjs", env=env)
    manifest = json.loads((ROOT/"extension/manifest.json").read_text("utf8"))
    slug = manifest["name"]
    if slug != "gopeed-extension-jmcomic":
        raise ValueError("Unexpected extension name")
    prefix = slug + "-v" + manifest["version"]
    RUNS.mkdir(exist_ok=True)
    stage = Path(tempfile.mkdtemp(dir=RUNS, prefix="release-"))
    plugin_file = stage / (prefix + ".zip")
    source_file = stage / (prefix + "-source.zip")
    plugin = archive(plugin_file, ROOT/"extension", PLUGIN, slug, stage/"plugin")
    source = archive(source_file, ROOT, SOURCE, slug, stage/"source")
    assert all((plugin/name).read_bytes() == (source/"extension"/name).read_bytes() for name in PLUGIN)
    assert list(source.rglob("manifest.json")) == [source/"extension/manifest.json"]
    env["JM_BUILD_DIR"] = str(plugin)

    def test(name, *extra):
        lines = capture(sys.executable, "-X", "utf8", "-u", "tests/"+name+".py", *extra, env=env)
        assert any(line.startswith("PASS:") for line in lines), name
        for line in lines:
            if line.startswith("Test directory: "):
                location = Path(line.partition(": ")[2]).resolve()
                assert location.parent == RUNS.resolve()
                return location

    test("demo", str(plugin))
    images = test("images")
    test("reference", str(images))
    for module in ("offline_site", "selection", "input_cases", "multibook", "retry",
                   "auto_mode", "local_update", "git_install"):
        test(module)

    # Check that all packaged inputs still match after the engine tests.
    for name in SOURCE:
        assert digest(ROOT/name) == digest(source/name), name
    for name in PLUGIN:
        assert digest(ROOT/"extension"/name) == digest(plugin/name), name
    DIST.mkdir(exist_ok=True)
    sums = stage / "SHA256SUMS.txt"
    sums.write_text("".join(f"{digest(f)}  {f.name}\n" for f in (plugin_file,source_file)),
                    encoding="utf8", newline="\n")
    for file in (plugin_file, source_file, sums):
        dst = DIST / file.name
        shutil.copyfile(file, dst)
        assert digest(file) == digest(dst)
    print(sums.read_text("utf8"), end="")
    print("PASS: verified local install and source ZIPs. No remote upload.")


if __name__ == "__main__":
    main()
