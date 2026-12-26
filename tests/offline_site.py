"""Synthetic public page responses. No requests are sent to a real comic host."""
import base64
import hashlib
import json
import shutil
import time

from PIL import Image, ImageChops
from gopeed_host import Host, EXT
from images import Fixtures, fixture

def expected_rows(id, name):
    if int(id) < 220980 or name.endswith(".gif"):
        return 0
    if int(id) < 268850:
        return 10
    digit = hashlib.md5((id+name.split(".")[0]).encode(), usedforsecurity=False).hexdigest()[-1]
    return 2 + 2*(ord(digit) % (10 if int(id)<421926 else 8))

def book(id, chapters=None):
    head = f'<html><span class="number">作品：JM{id}</span><h1 id="book-name">Test &amp; 仿真 : / ?</h1>'
    return head + ''.join(f'<a data-album="{c}"><span>第{i}話 标题</span></a>' for i,c in chapters or []) + '</html>'

def chapter(id, names, fallback=False):
    if fallback:
        tag = '<img src="https://cdn-msp.18comic.org/media/albums/blank.jpg">'
    else:
        tag = f'<img data-original="https://cdn-msp.18comic.org/media/photos/{id}/{names[0]}?p=1&amp;q=2">'
    return (f'<meta property="og:url" content="https://18comic.vip/photo/{id}">'
            f'<title>Chapter {id} | sample</title>{tag}'
            f'<script>var scramble_id = 220980; var page_arr = {json.dumps(names)};</script>')

def install_fixtures(gp, fx, pages):
    # Prefix ONLY the test copy with a closed allowlist transport. Unmapped requests fail.
    mapping = {}
    for i, (key, (mime, content)) in enumerate(pages.items()):
        mapping[key] = fx.add(str(i),mime,content.encode() if isinstance(content,str) else content)
    ext = gp.run / 'fixture-ext'
    shutil.copytree(EXT,ext)
    manifest = ext / 'manifest.json'
    settings = json.loads(manifest.read_text('utf8'))
    for opt in settings['settings']:
        if opt['name'] == 'webOnly':
            opt['value'] = True
    manifest.write_text(json.dumps(settings),encoding='utf8')
    script = ext/'index.js'
    prefix = """
(function(original, map) {
    globalThis.fetch = function (url, opts) {
        if (!Object.prototype.hasOwnProperty.call(map, url)) throw new Error("Unmapped fixture URL");
        return original(map[url], opts);
    };
})(globalThis.fetch, """ + json.dumps(mapping) + ");\n"
    script.write_text(prefix + script.read_text("utf8"), "utf8")
    gp.install(ext)
    return mapping

def test():
    chapters = ["220979", "268849", "268850", "421925", "421926", "990000000001"]
    folders = ["[JM900000000001] Test & 仿真"]
    with Host(folders) as gp, Fixtures() as fx:
        site = "https://18comic.vip/"
        cdn = "https://cdn-msp.18comic.org/media/photos/"
        pages = {}
        def html(path, data):
            pages[site + path] = ("text/html; charset=utf-8",data)
        ref = []
        for n, cid in enumerate(chapters):
            names = ['00001.webp','00002.png','00003.jpg','00004.gif']
            html("photo/"+cid, chapter(cid,names,n%2))
            for j, name in enumerate(names):
                strips = expected_rows(cid,name)
                fmt = ('WEBP','PNG','JPEG','GIF')[j]
                im, data = fixture(241+n,367+j*8,strips,fmt)
                url = cdn + cid + "/" + name + ("?p=1&q=2" if j==0 and n%2==0 else "")
                pages[url] = ("image/"+fmt.lower(),data)
                ref.append((im,data,strips,cid))
        # Reversed and repeated links simulate desktop/mobile navigation in one document.
        order = list(enumerate(chapters,1))[::-1]
        encoded = base64.b64encode(book("900000000001",order+order).encode()).decode()
        html("album/900000000001",f'<script>const html = base64DecodeUtf8("{encoded}")</script>')
        html("album/220979",book("220979"))
        html("album/900000000002","<html>verification required</html>")
        html("album/900000000003",book("900000000003"))
        html("photo/900000000003",chapter("900000000003",["00001.png"]))
        pages[cdn+"900000000003/00001.png?p=1&q=2"] = ("text/html","<html>not an image</html>")
        html("photo/900000000004",chapter("900000000004",["00001.png"]).replace("cdn-msp.18comic.org","127.0.0.1"))
        html("photo/900000000005",chapter("900000000005",["../bad.png"],True))
        install_fixtures(gp,fx,pages)
        start = time.monotonic()
        res = gp.resolve("jm:900000000001")
        print("Resolved:",res["name"],len(res["files"]),"pages")
        assert len(res["files"]) == len(ref) and len(fx.hits) == 1+len(chapters)
        assert "Test & 仿真" in res["name"] and "/" not in res["name"]
        for i,f in enumerate(res["files"]):
            assert f["path"] == "第%03d话 [%s]" % (i//4+1,chapters[i//4])
            assert f["name"].startswith("%03d." % (i%4+1))
        gp.wait(gp.group(res))
        print("Done in %.2fs" % (time.monotonic()-start))
        for f,(normal,data,strips,cid) in zip(res["files"],ref):
            name = gp.out / res["name"] / f["path"] / f["name"]
            if strips:
                assert f['name'].endswith('.png')
                with Image.open(name) as out:
                    assert ImageChops.difference(out.convert("RGB"),normal).getbbox() is None
            else:
                assert name.read_bytes() == data
        print("PASS: 6 chapters / 24 files, order, titles, all strip rules, GIF + unmodified files")
        assert len(gp.resolve("jm://album/220979")['files']) == 4
        assert len(gp.resolve(site+"photo/421926")['files']) == 4
        assert len(gp.resolve(site+"album/220979")['files']) == 4
        print("PASS: ID, album URL, chapter URL, single-chapter fallback")
        for target, message in [("jm:900000000002","作品信息"),(site+"photo/900000000004","主机"),
                                (site+"photo/900000000005","图片格式")]:
            try:
                gp.resolve(target)
            except RuntimeError as e:
                assert message in str(e), e
            else:
                raise AssertionError("Unexpectedly accepted invalid metadata")
        print("PASS: unrecognized page, untrusted image host and path traversal rejected")
        bad = gp.resolve("jm:900000000003")["files"][0]
        failed = gp.create(bad)
        try:
            gp.wait([failed], timeout=40)
        except RuntimeError:
            assert not (gp.out / bad["name"]).exists() or not (gp.out / bad["name"]).stat().st_size
            print("PASS: invalid image response marked as a failed download")
        else:
            raise AssertionError("Broken page was saved")
if __name__ == "__main__":
    test()
