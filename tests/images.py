"""Offline round trip. Only the isolated Python harness uses Pillow and a loopback fixture."""
import io
import json
import secrets
import random
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from PIL import Image, ImageChops, ImageDraw
from gopeed_host import Host, ROOT

def fixture(w, h, strips, fmt):
    # Each scanline is unique. Grid lines, diagonals and labels make incorrect order obvious.
    noisy = fmt == "NOISE"
    lossy = fmt == "LOSSY"
    if lossy:
        fmt = "WEBP"
    if noisy:
        fmt = "PNG"
    normal = Image.new("RGB", (w, h))
    draw = ImageDraw.Draw(normal)
    for y in range(h):
        draw.line((0,y,w-1,y), (32 + 156*y//h, 208-133*y//h, 75 + y%142))
    for x in range(0,w,53):
        draw.line((x,0,x,h), (213,239,247), width=1)
    draw.line((0,0,w-1,h-1), (249,184,39), width=9)
    for i in range(10):
        draw.text((w//8, (i*10+2)*h//100), f"{i+1:02d}  /  {fmt}", fill="white",font_size=max(12, w//16))
    if noisy:
        normal = Image.frombytes("RGB",(w,h), random.Random(823).randbytes(w*h*3))
    # Independent forward arrangement. Split starting at the top and stack in reverse.
    if strips:
        base, rem = divmod(h, strips)
        edges = [0] + [rem + i*base for i in range(1, strips+1)]
        parts = list(zip(edges, edges[1:]))[::-1]
    else:
        parts = [(0,h)]
    stored = Image.new("RGB", (w,h))
    cursor = 0
    for top, end in parts:
        stored.paste(normal.crop((0, top, w, end)), (0,cursor))
        cursor += end-top
    stream = io.BytesIO()
    stored.save(stream, fmt, lossless=not lossy, quality=83 if lossy else 94, subsampling=0)
    if (fmt == "JPEG" or lossy) and strips:
        # Compression changes the source. Expected values come from the decoded
        # source JPEG, using the independently recorded forward coordinates.
        with Image.open(io.BytesIO(stream.getvalue())) as readback:
            cursor = 0
            for top, end in parts:
                normal.paste(readback.crop((0,cursor,w,cursor+end-top)),(0,top))
                cursor += end-top
    return normal, stream.getvalue()

class Fixtures:
    def __init__(self):
        self.key = "/" + secrets.token_hex(12) + "/"
        self.body = {}
        self.hits = []
        parent = self
        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *a):
                pass
            def do_GET(self):
                path = self.path
                if path not in parent.body:
                    return self.send_error(404)
                parent.hits.append(path)
                mime, data = parent.body[path]
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
        self.server = ThreadingHTTPServer(("127.0.0.1",0), Handler)

    def add(self, path, mime, data):
        self.body[self.key + path] = (mime, data)
        return f"http://127.0.0.1:{self.server.server_port}{self.key}{path}"

    def __enter__(self):
        threading.Thread(target=self.server.serve_forever,daemon=True).start()
        return self

    def __exit__(self,*args):
        self.server.shutdown()
        self.server.server_close()

def test(cases):
    with Host() as gp, Fixtures() as fx:
        ext = gp.run / "ext"
        ext.mkdir()
        (ext / 'manifest.json').write_bytes((ROOT / 'tests/probe/manifest.fixture.json').read_bytes())
        jobs, refs = [], []
        for i, (w,h,count,fmt) in enumerate(cases):
            ref, data = fixture(w,h,count,fmt)
            title = f"{i:02d}-{fmt}-{count}"
            suffix = "png" if count else fmt.lower()
            name = title + "." + suffix
            origin = {"NOISE":"png","LOSSY":"webp"}.get(fmt,fmt.lower())
            source_file = gp.run / (title + "-source." + origin)
            source_file.write_bytes(data)
            ref.save(gp.run / (title + "-ref.png"))
            refs.append((ref, data, name, count, fmt))
            mime = "image/" + origin
            jobs.append(dict(name=name, rows=count, mime="image/" + suffix, url=fx.add(title, mime, data)))
        code = (ROOT / "src/image.js").read_text("utf8") + "\nconst jobs = " + json.dumps(jobs) + ";\n"
        code += """
gopeed.events.onResolve(async function (ctx) {
    const make = makeImageSource();
    const files = [];
    for (const job of jobs) {
        files.push({name:job.name,req:{url:await make(job)}});
    }
    ctx.res = { name:"JM offline test", files:files };
});"""
        (ext / 'index.js').write_text(code, "utf8")
        gp.install(ext)
        start = time.monotonic()
        res = gp.resolve("jm:123456")
        assert len(res['files']) == len(cases)
        assert not fx.hits, "resolve eagerly fetched page data"
        print("Resolved",len(res['files']),"lazy images. Starting tasks...")
        tasks = [gp.create(f) for f in res["files"]]
        gp.wait(tasks, timeout=150)
        print("Completed in %.2fs, %d HTTP fetches" % (time.monotonic()-start, len(fx.hits)))
        for normal, data, name, count, fmt in refs:
            file = gp.out / name
            if not count:
                assert file.read_bytes() == data
            with Image.open(file) as im:
                actual = im.convert("RGB")
                assert im.size == normal.size
                if count:
                    assert im.format == 'PNG'
                delta = ImageChops.difference(actual, normal)
                extrema = max(b for a,b in delta.getextrema())
                print(name, im.size, file.stat().st_size, 'bytes, max channel error', extrema)
                if count:
                    assert delta.getbbox() is None
                    assert ImageChops.difference(Image.open(io.BytesIO(data)).convert("RGB"), normal).getbbox()
        print("PASS: downloaded files verified")

if __name__ == '__main__':
    test([(337,513,10,'WEBP'),(255,319,6,'PNG'),(211,271,0,'WEBP'),
          (1080,1701,8,'JPEG'),(1280,1800,20,'WEBP'),(1024,1537,14,'NOISE'),
          (350,512,2,'PNG'),(768,1317,16,'WEBP'),(193,507,12,'PNG'),
          (1280,2048,4,'WEBP'),(510,711,18,'WEBP'),
          (1125,1601,12,'LOSSY'), (791,1120,8,'LOSSY')])
