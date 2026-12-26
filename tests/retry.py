"""Offline image retry/preference regression. Loopback fixtures only; no real sites or downloads."""
from __future__ import annotations

import json
import secrets
import socket
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

from gopeed_host import Host, ROOT
from images import Fixtures, fixture


class PrimaryImages:
    """Loopback origin that drops connections until enabled, then serves fixtures or 404."""

    def __init__(self):
        self.prefix = "/" + secrets.token_hex(8) + "/"
        self.images = {}
        self.requests = []
        self.lock = threading.Lock()
        self.healthy = threading.Event()
        parent = self

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_GET(self):
                with parent.lock:
                    parent.requests.append(self.path)
                if not parent.healthy.is_set():
                    # Fail at the transport layer before sending an HTTP response.
                    self.close_connection = True
                    try:
                        self.connection.shutdown(socket.SHUT_RDWR)
                    except OSError:
                        pass
                    return
                item = parent.images.get(self.path)
                if item is None:
                    self.send_error(404)
                    return
                mime, data = item
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                try:
                    self.wfile.write(data)
                except OSError:
                    pass

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)

    def url(self, relative):
        return f"http://127.0.0.1:{self.server.server_port}{self.prefix}{relative}"

    def add(self, relative, mime, data):
        url = self.url(relative)
        self.images[urlsplit(url).path] = (mime, data)
        return url

    def count(self, relative=None):
        with self.lock:
            if relative is None:
                return len(self.requests)
            return self.requests.count(self.prefix + relative)

    def __enter__(self):
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        return self

    def __exit__(self, *args):
        self.server.shutdown()
        self.server.server_close()


def extension_source(jobs):
    driver = """
gopeed.events.onResolve(async function (ctx) {
    const retrySource = makeImageSource();
    const missingSource = makeImageSource();
    ctx.res = {
        name: "JM image retry offline test",
        files: [
            {name: jobs[0].name, req: {url: await retrySource(jobs[0])}},
            {name: jobs[1].name, req: {url: await retrySource(jobs[1])}},
            {name: jobs[2].name, req: {url: await missingSource(jobs[2])}}
        ]
    };
});
"""
    return (ROOT / "src/image.js").read_text("utf8") + "\nconst jobs = " + json.dumps(jobs) + ";\n" + driver


def test():
    _, original1 = fixture(173, 97, 0, "PNG")
    _, original2 = fixture(181, 101, 0, "PNG")
    _, alternative1 = fixture(149, 83, 0, "PNG")
    _, alternative2 = fixture(157, 89, 0, "PNG")
    assert len({original1, original2, alternative1, alternative2}) == 4

    with Host() as gp, PrimaryImages() as primary, Fixtures() as alternative:
        primary1 = primary.add("001.png", "image/png", original1)
        primary2 = primary.add("002.png", "image/png", original2)
        alt1 = alternative.add("001.png", "image/png", alternative1)
        alt2 = alternative.add("002.png", "image/png", alternative2)
        missing = primary.url("missing/404.png")
        assert urlsplit(primary1).hostname == urlsplit(alt1).hostname == "127.0.0.1"
        assert urlsplit(primary1).port != urlsplit(alt1).port
        jobs = [
            {"name": "001.png", "mime": "image/png", "url": primary1, "alternatives": [alt1]},
            {"name": "002.png", "mime": "image/png", "url": primary2, "alternatives": [alt2]},
            {"name": "404.png", "mime": "image/png", "url": missing, "alternatives": []},
        ]

        ext = gp.run / "retry-ext"
        ext.mkdir()
        (ext / "manifest.json").write_bytes((ROOT / "tests/probe/manifest.fixture.json").read_bytes())
        (ext / "index.js").write_text(extension_source(jobs), "utf8")
        gp.install(ext)

        res = gp.resolve("jm:123456")
        assert len(res["files"]) == 3
        assert primary.count() == 0 and not alternative.hits, "resolve eagerly fetched an image"
        first, second, not_found = res["files"]

        gp.wait([gp.create(first)], timeout=45)
        assert (gp.out / first["name"]).read_bytes() == alternative1
        alt1_path = urlsplit(alt1).path
        assert alternative.hits == [alt1_path], alternative.hits
        assert primary.count("001.png") >= 1, "primary source was not attempted"

        # The primary origin is healthy now; only the remembered preferred source may be used.
        primary_before = primary.count()
        primary.healthy.set()
        gp.wait([gp.create(second)], timeout=45)
        assert (gp.out / second["name"]).read_bytes() == alternative2
        alt2_path = urlsplit(alt2).path
        assert alternative.hits == [alt1_path, alt2_path], alternative.hits
        assert primary.count() == primary_before and primary.count("002.png") == 0, "second image contacted the original source"

        missing_before = primary.count("missing/404.png")
        failed = gp.create(not_found)
        try:
            gp.wait([failed], timeout=30)
        except RuntimeError:
            pass
        else:
            raise AssertionError("404 image without alternatives unexpectedly succeeded")
        assert gp.call("GET", "tasks/" + failed)["status"] == "error"
        assert primary.count("missing/404.png") - missing_before == 1, "404 image was retried"
        out = gp.out / not_found["name"]
        assert not out.exists() or out.stat().st_size == 0

    print("PASS: offline image retry used the alternative after a transport failure, the next image preferred it, and an unbacked 404 stopped after one request")


if __name__ == "__main__":
    test()
