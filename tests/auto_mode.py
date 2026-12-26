"""Exercise the packaged router and automatic fallback in the Gopeed engine.
Only this temporary copy uses a fake metadata client and a closed Fetch transport.
"""
from gopeed_host import Host, EXT
import shutil

TRANSPORT = r"""
// The fixtures have no network fallback.
const marks = Object.create(null);
globalThis.fetch = async function (url,opts) {
    const u = new URL(url);
    const n = (marks[u.pathname] || 0)+1;
    marks[u.pathname] = n;
    if (opts.redirect !== "manual") throw new Error("Unexpected redirect policy");
    if (u.pathname === "/album/900000000071" && n === 1)
        return new Response("temporarily down",{status:503});
    if (u.pathname === "/album/900000000071" && n === 2)
        return new Response("",{status:302,headers:{Location:"https://comic18j-momo.com/album/900000000071/canonical"}});
    if (u.hostname === "comic18j-momo.com" && u.pathname === "/album/900000000071/canonical")
        return new Response('<span class="number">JM900000000071</span><h1 id="book-name">redirect ok</h1>');
    if (u.hostname === "comic18j-momo.com" && u.pathname === "/photo/900000000071")
        return new Response('<img src="https://cdn-msp.18comic.org/media/albums/blank.jpg"><script>var scramble_id = 220980; var page_arr = ["00001.webp"];</script>');
    if (u.pathname === "/album/900000000072")
        return new Response("",{status:301,headers:{Location:"https://unrelated.invalid/album/900000000072"}});
    if (u.pathname === "/album/900000000073")
        return new Response("",{status:302,headers:{Location:"/error/album_missing"}});
    if (u.pathname === "/album/900000000074")
        return new Response("",{status:302,headers:{Location:"/album/900000000071"}});
    if (u.pathname === "/album/900000000075")
        return new Response("",{status:429,headers:{"Retry-After":"3600"}});
    return new Response("missing",{status:404});
};
JmSdk = {
    createUpstreamClient:function() {
        let closed = false;
        return {
            initialize:async function () {return {imageBaseUrl:"https://cdn-msp.jmapinodeudzn.net"};},
            request:async function (route,params) {
                if (closed) throw new Error("DISPOSED");
                if (params.id === "900000000099") return new Promise(function(){});
                if (params.id === "900000000070") {
                    if (route === "/album") return {id:params.id,name:"Client",
                        series:[{id:"900000000080",sort:2},{id:"900000000070",sort:1},{id:"900000000080",sort:2}]};
                    return {id:params.id,name:"Chapter 1",images:["001.webp","002.webp"]};
                }
                if (params.id === "900000000080" && route === "/chapter")
                    return {id:params.id,name:"Chapter 2",images:["001.webp"]};
                throw new Error("TIMEOUT");
            },
            getChapterTemplate:async function(){return "var scramble_id = 220980;";},
            dispose:function(){closed=true;}
        };
    }
};
const originalTimeout = globalThis.setTimeout;
globalThis.setTimeout = function(fn,ms) {
    return originalTimeout(fn,ms===51000 ? 1200 : ms);
};
"""

def test():
    with Host() as gp:
        ext = gp.run/"transport"
        shutil.copytree(EXT,ext)
        with (ext/"index.js").open("a",encoding="utf8") as f:
            f.write("\n"+TRANSPORT)
        gp.install(ext)
        group=gp.resolve("jm:900000000070,900000000071")
        assert len(group["files"]) == 4, group["name"]
        folders = [f["path"] for f in group["files"]]
        assert "001话" in folders[0] and "002话" in folders[2] and "redirect ok" in folders[3]
        print("PASS: API, chapter order, HTML fallback, 503 retry and same-ID canonical redirect")
        for tail,reason in (("72","主机"),("73","未收录"),("74","保留原编号"),("75","429")):
            try:
                gp.resolve("jm:9000000000"+tail)
            except RuntimeError as e:
                assert reason in str(e),e
            else:
                raise AssertionError("Unexpected redirect success")
        print("PASS: unrelated host, missing album, changed ID and long retry-after handled")
        partial = gp.resolve("jm:900000000070,900000000099")
        assert len(partial["files"]) == 3 and "900000000099" in partial["name"]
        print("PASS: batch timeout preserves successfully resolved books")
if __name__ == "__main__":
    test()
