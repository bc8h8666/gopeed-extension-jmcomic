"""Check that selecting the same local directory picks up a changed manifest.
Runs entirely in an isolated test directory with generated metadata.
"""
import json
import shutil

from gopeed_host import EXT, Host

def test():
    with Host() as gp:
        target = gp.run / "local"
        shutil.copytree(EXT, target)
        manifest = target / "manifest.json"
        spec = json.loads(manifest.read_text("utf8"))
        expected = spec["version"]
        spec["version"] = "0.1.0"
        spec["scripts"][0]["match"]["urls"] = ["jm://*/*"]
        manifest.write_text(json.dumps(spec), encoding="utf8")
        def version():
            installed = gp.call("GET", "extensions")
            return [x["version"] for x in installed if x.get("name") == spec["name"]]
        identity = gp.install(target)
        assert version() == ["0.1.0"]
        shutil.copyfile(EXT / "manifest.json",manifest)
        assert gp.install(target) == identity
        assert version() == [expected]
        assert len(gp.resolve("jmcomic:test")["files"]) == 2
        print("PASS: reinstalling the same local folder picks up the current manifest and new URL rules")

if __name__ == "__main__":
    test()
