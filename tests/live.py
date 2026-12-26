"""Explicit opt-in download with the local Gopeed engine for one user-supplied ID."""
import argparse
from collections import Counter
import hashlib
from pathlib import Path
import json
import re
import time
from PIL import Image
from gopeed_host import Host, EXT

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("id")
    p.add_argument("--pages",type=int)
    p.add_argument("--resolve-only",action="store_true")
    p.add_argument("--check-inputs",action="store_true",help="Verify alternative links and chapter numbers for the same album only")
    p.add_argument("--directory",type=Path,default=EXT)
    args = p.parse_args()
    if not re.fullmatch(r"[1-9][0-9]{0,11}",args.id):
        p.error("Expected one numeric album ID")
    title = "JM"+args.id
    with Host([title]) as gp:
        gp.install(args.directory)
        started = time.monotonic()
        result = gp.resolve("jm:"+args.id)
        files = result["files"]
        paths = [Path(f["path"] or ".")/f["name"] for f in files]
        assert paths and len(set(paths)) == len(paths)
        assert all(not x.is_absolute() and '..' not in x.parts for x in paths)
        elapsed = round(time.monotonic()-started,2)
        print("Resolved",len(files),"pages in",elapsed,"seconds. Chapter counts:",list(Counter(p.parent for p in paths).values()))
        if args.pages and len(files) != args.pages:
            raise RuntimeError("Unexpected page count")
        # Use chapter identifiers returned by this album only. Do not guess adjacent IDs.
        def check_forms():
            counts = {}
            for path in paths:
                match = re.search(r"\[([0-9]+)\]$",path.parent.name)
                if match:
                    key = match.group(1)
                    counts[key] = counts.get(key,0)+1
            tests = [("album-link",f"https://18comic.vip/album/{args.id}/?ref=1,2#top",len(paths)),
                     ("repeated-id",f"jm:{args.id}，JM{args.id}",len(paths))]
            if counts:
                last_id = list(counts)[-1]
                tests.append(("reader-link", f"https://18comic.org/photo/{last_id}/?page=4",counts[last_id]))
            if len(counts)>1:
                tests.append(("chapter-batch",",".join(f"jm://photo/{key}" for key in counts),len(paths)))
            results = {}
            for name,url,expected in tests:
                t0 = time.monotonic()
                r = gp.resolve(url)
                assert len(r["files"]) == expected and "失败" not in r["name"], name
                if name == "chapter-batch":
                    assert len({f["path"] for f in r["files"]}) == len(counts)
                results[name] = {"pages":expected,"resolveSec":round(time.monotonic()-t0,2)}
                print("PASS:",name,results[name])
            return results
        if args.resolve_only:
            if args.check_inputs:
                check_forms()
            return
        result["name"] = title
        dest = gp.out/title
        task_ids = gp.group(result)
        pending = set(task_ids)
        bad = set()
        last = -1
        while pending and time.monotonic()-started < 1000:
            for key in list(pending):
                state = gp.call("GET", "tasks/"+key)["status"]
                if state in ("done","error"):
                    if state == "error":
                        bad.add(key)
                    pending.remove(key)
            saved = len(task_ids)-len(pending)-len(bad)
            if last != saved:
                print("Completed",saved,"of",len(files),"errors",len(bad),round(time.monotonic()-started,1),"s")
                last = saved
            if pending:
                time.sleep(1.5)
        if bad or pending:
            raise RuntimeError(f"Failed {len(bad)}, still running {len(pending)}")
        sizes = []
        total = 0
        for path in paths:
            with Image.open(dest/path) as img:
                img.load()
                sizes.append(img.size)
                total += (dest/path).stat().st_size
        assert len([p for p in dest.rglob("*") if p.is_file()])==len(paths)
        report = dict(version=gp.info["version"],resolveSec=elapsed,processedSec=round(time.monotonic()-started,2),
            pages=len(files),chapterPages=list(Counter(p.parent for p in paths).values()),bytes=total,
            smallest=list(min(sizes)),largest=list(max(sizes)),readable=len(sizes),
            bundleSHA256={name:hashlib.sha256((args.directory/name).read_bytes()).hexdigest()
                          for name in ("manifest.json","index.js","README.md","icon.png","LICENSE","THIRD_PARTY_NOTICES.md")})
        (gp.run/"verified.json").write_text(json.dumps(report,indent=2),encoding="utf8")
        print("PASS: full download and image decoding",len(sizes),"pages",total,"bytes",report["processedSec"],"seconds")
        if args.check_inputs:
            report["forms"] = check_forms()
            (gp.run/"verified.json").write_text(json.dumps(report,indent=2),encoding="utf8")
if __name__ == '__main__':
    main()
