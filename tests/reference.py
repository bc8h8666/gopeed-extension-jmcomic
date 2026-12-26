"""Optional: compare the JS layout function and Gopeed files with the local jmcomic package.
No client is created and no remote data is used.
"""
import importlib.metadata
import io
import json
from pathlib import Path
import random
import subprocess
import sys
import tempfile

from PIL import Image, ImageChops
from jmcomic import JmImageTool
from gopeed_host import ROOT, RUNS

def verify_layout():
    rng = random.Random(8192)
    ids = [220979,220980,268849,268850,421925,421926,421927]
    ids += [rng.randint(200000,9999999) for _ in range(120)]
    inputs = [[str(c),220980,f"{i:05d}.webp"] for c in ids for i in range(1,17)]
    script = """
const fs = require("node:fs"), vm = require("node:vm");
const ctx = vm.createContext({});
for (const f of ["vendor/md5.min.js","src/parser.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
process.stdout.write(JSON.stringify(JSON.parse(fs.readFileSync(0,"utf8")).map(x => ctx.stripCount(...x))));
"""
    got = json.loads(subprocess.check_output(["node","-e",script],cwd=ROOT,input=json.dumps(inputs).encode()))
    expected = [JmImageTool.get_num(threshold, int(cid), name.split(".")[0]) for cid, threshold, name in inputs]
    assert got == expected
    assert set(got) == set(range(0,21,2))
    print("PASS: JS and jmcomic",importlib.metadata.version('jmcomic'),"agree on",len(got),"layout decisions")
    return len(got)

def verify_images(run):
    run = Path(run).resolve()
    assert run.parent == RUNS.resolve()
    originals = sorted(run.glob("*-source.*"))
    assert len(originals) >= 11
    with tempfile.TemporaryDirectory(dir=run) as temp:
        for origin in originals:
            prefix = origin.stem.removesuffix("-source")
            strips = int(prefix.split("-")[-1])
            if not strips:
                assert (run/"out"/(prefix+origin.suffix)).read_bytes() == origin.read_bytes()
                continue
            target = Path(temp) / "python.png"
            with Image.open(io.BytesIO(origin.read_bytes())) as img:
                JmImageTool.decode_and_save(strips,img,str(target))
            with Image.open(target) as py, Image.open(run/"out"/(prefix+".png")) as js:
                assert py.size == js.size and ImageChops.difference(py.convert("RGB"),js.convert("RGB")).getbbox() is None, prefix
    print("PASS:",len(originals)-1,"Gopeed downloads agree pixel-for-pixel with jmcomic; 1 pass-through unchanged")

if __name__ == "__main__":
    verify_layout()
    verify_images(sys.argv[1])
