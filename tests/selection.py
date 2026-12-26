"""Exercise partial selection and a missed/broken source without making any real site requests."""
from PIL import Image, ImageChops
from gopeed_host import Host
from images import Fixtures, fixture
from offline_site import install_fixtures, chapter, book, expected_rows

def test():
    cid = "990000000002"
    root = "[JM" + cid + "] Test & 仿真"
    with Host([root]) as gp, Fixtures() as fx:
        names = [f"{i:05d}.webp" for i in range(1,101)]
        site = "https://18comic.vip/"
        cdn = "https://cdn-msp.18comic.org/media/photos/" + cid + "/"
        pages = {
            site+"album/"+cid: ("text/html",book(cid)),
            site+"photo/"+cid: ("text/html",chapter(cid,names,True))
        }
        selected = {i for i in range(100) if i%2 == 1} | {0}
        normals = {}
        for i in selected:
            normal, data = fixture(166+i,355,expected_rows(cid,names[i]),'WEBP')
            pages[cdn+names[i]] = ("image/webp", data)
            normals[i] = normal
        mapping = install_fixtures(gp,fx,pages)
        res = gp.resolve("jm:"+cid)
        assert len(res["files"]) == 100 and len(fx.hits) == 2
        tasks = gp.group(res, selected)
        gp.wait(tasks)
        assert len(tasks) == len(selected)
        assert len(fx.hits) == 2+len(selected)
        assert {u.split("/")[-1] for u in mapping.values()} == {path.split("/")[-1] for path in fx.hits}
        folder = gp.out / root
        assert len(list(folder.glob("*.png"))) == len(selected)
        for i in selected:
            with Image.open(folder / f"{i+1:03d}.png") as out:
                assert out.size == normals[i].size
                assert ImageChops.difference(out.convert("RGB"),normals[i]).getbbox() is None
        print("PASS: 100 pages resolved, 51 selected, 51 image requests and 51 correct files, 49 skipped")
if __name__ == '__main__':
    test()
