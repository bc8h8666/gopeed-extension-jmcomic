from pathlib import Path
import sys
from PIL import Image, ImageChops
from gopeed_host import Host, EXT

def demo(directory):
    with Host(["JM - Gopeed 自测"]) as gp:
        print("Extension:",gp.install(directory))
        result = gp.resolve("jm:test")
        assert [f['name'] for f in result["files"]] == ["01-input.png", "02-restored.png"]
        gp.wait(gp.group(result))
        folder = gp.out / result["name"]
        with Image.open(folder / '01-input.png') as src, Image.open(folder / '02-restored.png') as out:
            assert src.size == out.size == (540,807)
            rows = [src.crop((0,i*80,540,807 if i==9 else (i+1)*80)) for i in range(10)]
            ref = Image.new("RGB", src.size)
            y = 0
            for row in reversed(rows):
                ref.paste(row,(0,y))
                y += row.height
            assert ImageChops.difference(ref,out.convert('RGB')).getbbox() is None
            assert ImageChops.difference(ref,src.convert('RGB')).getbbox()
            print("PASS: jm:test returned two PNG files and all",out.width*out.height,"restored pixels matched.")
        try:
            gp.resolve('jm:not-a-number')
        except RuntimeError as e:
            assert "jm:作品编号" in str(e), str(e)
            print("PASS: invalid input gives a user-facing message")
        else:
            raise AssertionError("Invalid identifier was accepted")

if __name__ == "__main__":
    demo(Path(sys.argv[1]) if len(sys.argv)>1 else EXT)
