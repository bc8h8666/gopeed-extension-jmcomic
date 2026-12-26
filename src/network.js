// Only anonymous read operations are used. The SDK runs in Goja and uses the
// host's fetch, so no Node process, web page, user cookie store or daemon is needed.
const backupImageHosts = ["cdn-msp.jmapinodeudzn.net","cdn-msp.jmapiproxy1.cc",
    "cdn-msp2.jmapiproxy2.cc","cdn-msp.jmdanjonproxy.vip","cdn-msp3.jmapinodeudzn.net"];
function isImageHost(host) {
    return /^cdn-msp\d*\.(?:18comic\.(?:vip|org)|jmdanjonproxy\.(?:vip|xyz)|jmapiproxy[1-3]\.cc|jmapinodeudzn\.net)$/.test(host);
}
function imageJob(cid, threshold, filename, url, root, fromApi) {
    if (typeof filename !== "string" || !/^[\w-]{1,96}\.(webp|jpe?g|png|gif)$/i.test(filename))
        throw new Error("章节包含未支持的图片格式。");
    const rows = stripCount(cid, threshold, filename);
    const ext = rows ? "png" : filename.split(".").pop().toLowerCase();
    const path = "/media/photos/" + cid + "/" + filename;
    const alt = fromApi ? backupImageHosts.map(function (h) { return "https://" + h + path; }) : [];
    return {url:url, alternatives:alt, rows:rows,ext:ext,mime:"image/" + (ext === "jpg" ? "jpeg" : ext),
        headers:fromApi ? {Accept:"image/*"} :
            {Referer:root + "/photo/" + cid, Accept:"image/webp,image/png,image/jpeg,image/gif"}};
}
async function mapLimited(list, count, fn) {
    const result = new Array(list.length);
    let next = 0, stopped = false;
    async function worker() {
        while (!stopped && next < list.length) {
            const index = next++;
            try { result[index] = await fn(list[index],index); }
            catch(e) { stopped = true; throw e; }
        }
    }
    await Promise.all(Array.from({length:Math.min(count,list.length)},worker));
    return result;
}
function newMetadataClient(deadline) {
    let client, pending;
    let closed = false;
    function start(domains) {
        return JmSdk.createUpstreamClient({
            domains:domains, timeoutMs:5200,retries:0,
            fetch:function(url,opts) {
                if (closed || Date.now() >= deadline) throw new Error("解析超时");
                if (!/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,24}(?:\/|$)/i.test(String(url)))
                    throw new Error("接口地址不受支持");
                return fetch(url,opts);
            }
        });
    }
    async function init() {
        client = start();
        try { await client.initialize(); }
        catch (e) {
            client.dispose();
            if (closed || Date.now() >= deadline) throw e;
            // Fallback if the discovery service itself is unavailable.
            client = start(["www.cdnbtd.net","www.cdnplaystation6.vip","www.cdnaspa.vip"]);
            await client.initialize();
        }
        return client;
    }
    return {
        get:function () { if (!pending) pending = init(); return pending; },
        closed:function () { return closed; },
        close:function () { closed = true; if (client) client.dispose(); }
    };
}
function normalizedChapters(list, defaultID) {
    if (list !== undefined && !Array.isArray(list)) throw new Error("章节列表格式异常");
    const unique = new Map();
    for (const row of list || []) {
        const id = String(row.id);
        if (!/^[1-9]\d{0,11}$/.test(id)) throw new Error("章节编号异常");
        const n = Number(row.sort);
        if (!unique.has(id)) unique.set(id,{id:id,order:Number.isSafeInteger(n) && n > 0 ? n : unique.size+1});
    }
    if (!unique.size) return [{id:defaultID,order:1}];
    return Array.from(unique.values()).sort(function(a,b){return a.order-b.order;});
}
async function apiPages(target, session) {
    const client = await session.get();
    let title = "";
    let chapters = [{id:target.id,order:1}];
    if (target.kind === "album") {
        const book = await client.request("/album",{id:target.id});
        if (String(book.id) !== target.id || typeof book.name !== "string") throw new Error("返回作品编号不符");
        title = safeTitle(book.name);
        chapters = normalizedChapters(book.series,target.id);
    }
    const parts = await mapLimited(chapters,2,async function(ch) {
        const photo = await client.request("/chapter",{id:ch.id});
        if (photo.id != null && String(photo.id) !== ch.id) throw new Error("返回章节编号不符");
        if (!Array.isArray(photo.images) || !photo.images.length || photo.images.length > 5000)
            throw new Error("章节未返回有效页数");
        const template = await client.getChapterTemplate(ch.id);
        const layout = /\bscramble_id\s*=\s*["']?(\d+)\b/.exec(template);
        if (!layout) throw new Error("章节布局信息缺失");
        const info = await client.initialize();
        const host = String(info.imageBaseUrl).replace(/^https:\/\//,"").replace(/\/$/,"").toLowerCase();
        const base = "https://" + (isImageHost(host) ? host : backupImageHosts[0]);
        const jobs = photo.images.map(function(filename) {
            return imageJob(ch.id,Number(layout[1]),filename,base+"/media/photos/"+ch.id+"/"+filename,"",true);
        });
        return {title:safeTitle(String(photo.name || "")), jobs:jobs};
    });
    return {title:title || parts[0].title || "JMComic",chapters:chapters,parts:parts};
}
