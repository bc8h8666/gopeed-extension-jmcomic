"""Offline integration test for comma-separated multi-book jm: inputs.

Only synthetic loopback fixtures and generated images are used. No real comic
IDs, internet requests, real downloads or desktop engine windows are involved.
"""
from collections import Counter
import io
from pathlib import PureWindowsPath
from urllib.parse import urlsplit

from PIL import Image, ImageChops
from gopeed_host import Host
from images import Fixtures, fixture
from offline_site import book, chapter, expected_rows, install_fixtures

SITE = "https://18comic.vip"
CDN = "https://cdn-msp.18comic.org/media/photos"
FIRST = "990000000011"
SECOND = "990000000012"
BAD_VERIFY = "990000000013"
BAD_MISMATCH = "990000000014"
OTHER_ID = "990000000015"
TITLE = "Test & 仿真"
PAGE_NAMES = ("00001.webp", "00002.png", "00003.gif")
PAGE_FORMATS = ("WEBP", "PNG", "GIF")
OUTPUT_NAMES = ("001.png", "002.png", "003.gif")


def album_folder(cid):
    return f"[JM{cid}] {TITLE}"


def build_fixtures():
    pages = {}
    refs = {}
    for cid in (FIRST, SECOND):
        pages[f"{SITE}/album/{cid}"] = ("text/html", book(cid))
        pages[f"{SITE}/photo/{cid}"] = ("text/html", chapter(cid, list(PAGE_NAMES)))
        items = []
        for j, (name, fmt) in enumerate(zip(PAGE_NAMES, PAGE_FORMATS)):
            strips = expected_rows(cid, name)
            normal, data = fixture(337 + 24 * j, 513 + 32 * j, strips, fmt)
            suffix = "?p=1&q=2" if j == 0 else ""
            url = f"{CDN}/{cid}/{name}{suffix}"
            pages[url] = ("image/" + fmt.lower(), data)
            out_name = f"{j + 1:03d}." + ("png" if strips else name.rsplit(".", 1)[1])
            items.append({"url": url, "strips": strips, "normal": normal,
                          "data": data, "out_name": out_name})
        refs[cid] = items
    pages[f"{SITE}/album/{BAD_VERIFY}"] = ("text/html", "<html>verification required</html>")
    pages[f"{SITE}/album/{BAD_MISMATCH}"] = ("text/html", book(OTHER_ID))
    return pages, refs


def resolve(gp, text):
    req = {"rawUrl": text, "url": "fixture:offline"}
    return gp.call("POST", "resolve", {"req": req})["res"]


def check_resolved(res, ids, expected_name):
    assert res["name"] == expected_name, res["name"]
    expected = {PureWindowsPath(album_folder(cid)) / name for cid in ids for name in OUTPUT_NAMES}
    actual = set()
    offset = 0
    for cid in ids:
        folder = PureWindowsPath(album_folder(cid))
        group = res["files"][offset:offset + len(PAGE_NAMES)]
        assert [item["name"] for item in group] == list(OUTPUT_NAMES), group
        for item in group:
            assert PureWindowsPath(item["path"]) == folder, item
            actual.add(folder / item["name"])
        offset += len(PAGE_NAMES)
    assert len(res["files"]) == offset
    assert actual == expected, actual


def test():
    pages, refs = build_fixtures()
    good_ids = (FIRST, SECOND)
    folders = [album_folder(cid) for cid in good_ids]
    group_name = "JM 合集 2 本"
    with Host([group_name, *folders]) as gp, Fixtures() as fx:
        mapping = install_fixtures(gp, fx, pages)
        routes = {urlsplit(url).path: original for original, url in mapping.items()}

        # Two different books sharing the same title and the same page names.
        res = resolve(gp, f"jm:{FIRST},{SECOND}")
        check_resolved(res, good_ids, group_name)
        meta = Counter([f"{SITE}/album/{cid}" for cid in good_ids] +
                       [f"{SITE}/photo/{cid}" for cid in good_ids])
        assert Counter(routes[path] for path in fx.hits) == meta, fx.hits
        assert len(fx.hits) == sum(meta.values())
        tasks = gp.group(res)
        assert len(tasks) == len(res["files"]) == len(good_ids) * len(PAGE_NAMES)
        gp.wait(tasks, timeout=90)
        expected_hits = meta + Counter(item["url"] for cid in good_ids for item in refs[cid])
        assert Counter(routes[path] for path in fx.hits) == expected_hits, fx.hits

        group_dir = gp.out / group_name
        assert [p.name for p in gp.out.iterdir()] == [group_name]
        assert sorted(p.name for p in group_dir.iterdir()) == sorted(folders)
        disk = sorted(p.relative_to(group_dir).as_posix() for p in group_dir.rglob("*") if p.is_file())
        expected_disk = sorted(f"{folder}/{name}" for folder in folders for name in OUTPUT_NAMES)
        assert disk == expected_disk, disk
        for cid in good_ids:
            for item in refs[cid]:
                path = group_dir / album_folder(cid) / item["out_name"]
                assert path.is_file(), path
                if item["strips"]:
                    with Image.open(path) as out:
                        assert out.format == "PNG", (path, out.format)
                        assert out.size == item["normal"].size, (path, out.size)
                        assert ImageChops.difference(out.convert("RGB"), item["normal"]).getbbox() is None, path
                    with Image.open(io.BytesIO(item["data"])) as stored:
                        assert ImageChops.difference(stored.convert("RGB"), item["normal"]).getbbox(), path
                else:
                    assert path.read_bytes() == item["data"], path

        # Repeated IDs, including with the JM prefix, are resolved only once.
        fx.hits.clear()
        dedup = resolve(gp, f"jm:{FIRST},JM{FIRST},{SECOND},{SECOND}")
        check_resolved(dedup, good_ids, group_name)
        assert Counter(routes[path] for path in fx.hits) == meta, fx.hits
        assert len(fx.hits) == sum(meta.values())

        # Partial failures keep good books and list failed IDs in the group name.
        fx.hits.clear()
        partial = resolve(gp, f"jm:{FIRST},{BAD_VERIFY},{SECOND},{BAD_MISMATCH}")
        failed_name = f"JM 合集 2 本（失败 2 项 {BAD_VERIFY},{BAD_MISMATCH}）"
        check_resolved(partial, good_ids, failed_name)
        assert BAD_VERIFY in partial["name"] and BAD_MISMATCH in partial["name"]
        partial_meta = Counter([
            f"{SITE}/album/{FIRST}", f"{SITE}/album/{SECOND}",
            f"{SITE}/photo/{FIRST}", f"{SITE}/photo/{SECOND}",
            f"{SITE}/album/{BAD_VERIFY}", f"{SITE}/album/{BAD_MISMATCH}",
        ])
        assert Counter(routes[path] for path in fx.hits) == partial_meta, fx.hits
        assert len(fx.hits) == sum(partial_meta.values())

    print("PASS: offline multi-book jm: comma input, duplicate dedup, 2 books / 6 files "
          "batch-downloaded with folder and pixel checks, partial failure IDs shown")


if __name__ == "__main__":
    test()
