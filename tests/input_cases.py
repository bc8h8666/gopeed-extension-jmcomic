"""Offline Gopeed resolution tests for single and combined JM inputs."""
from collections import Counter
from pathlib import PureWindowsPath
from urllib.parse import urlsplit

from gopeed_host import Host
from offline_site import Fixtures, book, chapter, install_fixtures


FIRST = "900000000011"
SECOND = "900000000012"
SITE = "https://18comic.vip"
WWW_SITE = "https://www.18comic.org"
ALBUM_URL = f"{SITE}/album/{FIRST}/a-slug?x=1"
PHOTO_URL = f"{WWW_SITE}/photo/{SECOND}/?page=3"
PAGE_COUNTS = {FIRST: 2, SECOND: 3}


def resolve(gp, text):
    # Extend Host.resolve's HTTPS fallback to every input, including nested URLs.
    req = {"rawUrl": text, "url": "fixture:offline"}
    return gp.call("POST", "resolve", {"req": req})["res"]


def check_files(text, files, ids):
    assert len(files) == sum(PAGE_COUNTS[cid] for cid in ids), text
    folders = set()
    destinations = set()
    offset = 0
    for cid in ids:
        end = offset + PAGE_COUNTS[cid]
        group = files[offset:end]
        folder = PureWindowsPath(group[0].get("path", ""))
        if len(ids) > 1:
            assert folder != PureWindowsPath(".") and not folder.anchor, text
            assert folder not in folders, text
            folders.add(folder)
        for item in group:
            assert PureWindowsPath(item.get("path", "")) == folder, text
            destination = folder / item["name"]
            assert destination not in destinations, (text, destination)
            destinations.add(destination)
        offset = end


def test():
    pages = {}
    for cid, count in PAGE_COUNTS.items():
        # Both books use the same title and overlapping source filenames.
        names = [f"{i:05d}.png" for i in range(1, count + 1)]
        pages[f"{SITE}/album/{cid}"] = ("text/html", book(cid))
        pages[f"{SITE}/photo/{cid}"] = ("text/html", chapter(cid, names))
    pages[f"{WWW_SITE}/photo/{SECOND}"] = pages[f"{SITE}/photo/{SECOND}"]
    mobile = "https://m.18comic.org"
    mirror = "https://comic18j-momo.com"
    pages[f"{mobile}/photo/{SECOND}"] = pages[f"{SITE}/photo/{SECOND}"]
    for kind in ["album","photo"]:
        pages[f"{mirror}/{kind}/{FIRST}"] = pages[f"{SITE}/{kind}/{FIRST}"]

    cases = [
        (f"jm:{FIRST},{SECOND}", (FIRST, SECOND)),
        (f"jm:{FIRST} {SECOND}", (FIRST, SECOND)),
        (f"jm:{FIRST}，JM{SECOND}", (FIRST, SECOND)),
        (f"jm:{SECOND},{FIRST},{SECOND}", (SECOND, FIRST)),
        (f"jm:{FIRST},JM{FIRST}", (FIRST,)),
        (f"jm://album/{FIRST}", (FIRST,)),
        (f"jm://photo/{FIRST}", (FIRST,)),
        (ALBUM_URL, (FIRST,)),
        (PHOTO_URL, (SECOND,)),
        (f"jm:{ALBUM_URL}", (FIRST,)),
        (f"jm:{PHOTO_URL}", (SECOND,)),
        (f"JM:{FIRST}、jm:{SECOND}", (FIRST, SECOND)),
        (f"jmcomic:{FIRST}；JM-{SECOND}", (FIRST, SECOND)),
        (f"jm:JM{SECOND}|JM_{FIRST}", (SECOND, FIRST)),
        (f"jm://{FIRST}", (FIRST,)),
        (f"jm: {FIRST}, JM {SECOND}", (FIRST, SECOND)),
        (f"{SITE}/album?id={FIRST}&page=4", (FIRST,)),
        (f"{SITE}/albums/{FIRST}/a-title-2?ref=7#p3", (FIRST,)),
        (f"{mirror}/album/{FIRST}/one,two?foo=1,2", (FIRST,)),
        (f"http://m.18comic.org/photos/{SECOND}/?page=4#page=6", (SECOND,)),
        (f"jm:{mirror}/album/{FIRST}/a-title?ref=7,8", (FIRST,)),
    ]
    with Host() as gp, Fixtures() as fx:
        mapping = install_fixtures(gp, fx, pages)
        routes = {urlsplit(url).path: key for key, url in mapping.items()}
        for text, ids in cases:
            fx.hits.clear()
            try:
                res = resolve(gp, text)
            except RuntimeError as e:
                raise AssertionError(text) from e
            assert "失败" not in res["name"], text
            files = res["files"]
            check_files(text, files, ids)
            expected = [f"{SITE}/photo/{cid}" for cid in ids]
            if text.endswith(PHOTO_URL):
                expected = [f"{WWW_SITE}/photo/{SECOND}"]
            elif mirror in text:
                expected = [f"{mirror}/album/{FIRST}", f"{mirror}/photo/{FIRST}"]
            elif "m.18comic.org" in text:
                expected = [f"{mobile}/photo/{SECOND}"]
            elif not text.startswith("jm://photo/"):
                expected.extend(f"{SITE}/album/{cid}" for cid in ids)
            actual = Counter(routes[path] for path in fx.hits)
            assert actual == Counter(expected), (text, actual)

        negatives = ("jm:0", "jm:01", "jm:-1", "jm:1234567890123",
                     "jm:12x", f"jm:{FIRST},0", "jm://photo/0",
                     f"{SITE}/album/{FIRST}?id={SECOND}",
                     f"{SITE}/album?id={FIRST}&id={SECOND}",
                     f"jm:https://unrelated.invalid/album/{FIRST}",
                     f"{SITE}/album/{FIRST}x", f"{SITE}/album/{FIRST} , {SECOND}",
                     f"{SITE}/album/{FIRST}?%69d={SECOND}", f"{SITE}/photo/{FIRST}?id=abc")
        for text in negatives:
            fx.hits.clear()
            try:
                resolve(gp, text)
            except RuntimeError:
                assert not fx.hits, (text, fx.hits)
            else:
                raise AssertionError(f"Accepted invalid input: {text}")
    print(f"PASS: {len(cases)} valid and {len(negatives)} invalid inputs, order, deduplication and paths")


if __name__ == "__main__":
    test()
