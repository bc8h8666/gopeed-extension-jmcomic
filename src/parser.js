// Public page metadata only. Treat HTML as text, never execute page scripts.
// webDomains is injected by tools/build.mjs from the manifest's host list.
function webHost(site) {
    const host = String(site || "18comic.vip").trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/$/, "");
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(host) ||
        /\.(?:localhost|local|internal|home|lan|test|invalid)$/.test(host) || host.length > 253)
        throw new Error("请在扩展设置中填写有效的 JM 网页域名。");
    return host;
}
function supportedHost(host, site) {
    const plain = host.toLowerCase().replace(/^(?:www|m)\./,"");
    return webDomains.indexOf(plain) >= 0 || plain === site.replace(/^(?:www|m)\./,"");
}
function parseItem(item, site) {
    const text = item.replace(/^(?:jmcomic|jm)\s*[:：]\s*/i,"").replace(/^\/\//,"");
    const bare = /^(?:(?:jm|jmcomic)[-_]?)?([1-9]\d{0,11})\/?$/i.exec(text);
    if (bare) return {kind:"album",id:bare[1],root:"https://"+site};
    const parts = /^(?:(?:https?:\/\/)?([a-z0-9.-]+)\/|\/)?(albums?|photos?)(?:\/([1-9]\d{0,11})(?=\/|[?#]|$)|\/?(?=\?))([^ \t]*)$/i.exec(text);
    if (!parts) throw new Error("请输入 jm:作品编号，可用逗号分隔多个编号。输入 jm:test 可离线自测。");
    const host = parts[1] ? parts[1].toLowerCase() : site;
    if (!supportedHost(host,site)) throw new Error("该链接的主机未列入 JM 网页域名，请使用 jm:作品编号。");
    const tail = parts[4].split("#",1)[0];
    const queryAt = tail.indexOf("?");
    let id = parts[3];
    if (queryAt !== -1) {
        for (const pair of tail.slice(queryAt+1).split("&")) {
            const split = pair.indexOf("=");
            const key = split === -1 ? pair : pair.slice(0,split);
            if (decodeURIComponent(key).toLowerCase() !== "id") continue;
            const value = split === -1 ? "" : decodeURIComponent(pair.slice(split+1));
            if (!/^[1-9]\d{0,11}$/.test(value) || (id && id !== value))
                throw new Error("链接中的编号缺失或相互矛盾。");
            id = value;
        }
    }
    if (!id) throw new Error("链接中没有有效编号。");
    return {kind:/^photo/i.test(parts[2]) ? "photo" : "album",id:id,root:"https://"+host};
}
function targetsFromText(text, site) {
    const input = text.trim();
    if (/^jm(?:comic)?:test$/i.test(input)) return [{kind:"test"}];
    const host = webHost(site);
    const first = input.replace(/^jm(?:comic)?:\s*/i,"");
    // A browser URL may contain punctuation in its title or tracking parameters.
    // Do not treat a standalone URL's title/query as a list of IDs.
    const items = /^https?:\/\//i.test(first) ? [first] :
        first.replace(/(jm(?:comic)?[:：]?)\s+(?=\d)/gi,"$1").split(/[\s,，、;；|]+/).filter(Boolean);
    if (!items.length) throw new Error("请输入 jm:作品编号。");
    const seen = new Set(), targets = [];
    for (const item of items) {
        const target = parseItem(item,host);
        const key = target.kind + "/" + target.id;
        if (!seen.has(key)) targets.push(target);
        seen.add(key);
    }
    return targets;
}

function unescapeText(text) {
    const named = {amp:"&", gt:">", lt:"<", quot:'"', apos:"'", nbsp:" "};
    return text.replace(/&(#x[0-9a-f]+|#\d+|amp|gt|lt|quot|apos|nbsp);/gi, function (s,k) {
        k = k.toLowerCase();
        if (k[0] !== "#") return named[k];
        const value = k[1] === "x" ? parseInt(k.slice(2),16) : Number(k.slice(1));
        return value >= 32 && value <= 1114111 ? String.fromCodePoint(value) : " ";
    });
}
function safeTitle(text) {
    const title = unescapeText(text.replace(/<[^>]*>/g," ")).replace(/[\\/:*?"<>|%\x00-\x1f\u202a-\u202e\u2066-\u2069]/g," ")
        .replace(/\s+/g," ").trim();
    return Array.from(title).slice(0, 72).join("").replace(/[. ]+$/, "");
}

function albumInfo(html, id) {
    const title = /\bid\s*=\s*["']book-name["'][^>]*>([\s\S]{1,2048}?)<\//i.exec(html);
    if (!title) throw new Error("未读到作品信息。请检查编号、站点可用性或网页是否要求验证。");
    const actual = /class\s*=\s*["']number["'][^>]*>[^<]*?JM(\d+)/i.exec(html);
    if (actual && actual[1] !== id) throw new Error("返回的作品编号不符，已停止。");
    const chapters = [];
    const seen = new Set();
    const tags = /\bdata-album\s*=\s*["']([1-9]\d{0,11})["']/gi;
    let m;
    while ((m = tags.exec(html))) {
        const label = html.slice(tags.lastIndex, tags.lastIndex + 1200).split(/\bdata-album\s*=/i,1)[0];
        const order = /第\s*(\d{1,6})\s*[話话]/.exec(label);
        if (order && !seen.has(m[1])) {
            chapters.push({id:m[1], order:Number(order[1])});
            seen.add(m[1]);
        }
    }
    if (!chapters.length) chapters.push({id:id,order:1});
    chapters.sort(function (a,b) { return a.order - b.order; });
    return {title:safeTitle(title[1]), chapters:chapters};
}

// The public reader uses the final hex character of this standard digest as
// a layout selector. Use the chapter id and the original filename stem.
function stripCount(chapter, threshold, filename) {
    const n = Number(chapter);
    if (/\.gif$/i.test(filename) || n < threshold) return 0;
    if (n < 268850) return 10;
    const stem = filename.slice(0,filename.lastIndexOf("."));
    const digest = md5(String(chapter) + stem);
    return 2 + 2 * (digest.charCodeAt(31) % (n < 421926 ? 10 : 8));
}

function photoInfo(html, chapter, root) {
    const pageId = /<meta\b[^>]*\bproperty=["']og:url["'][^>]*\bcontent=["'][^"']*\/photo\/(\d+)/i.exec(html);
    if (pageId && pageId[1] !== chapter) throw new Error("返回的章节编号不符。");
    const split = /\bscramble_id\s*=\s*["']?(\d+)\b/.exec(html);
    const list = /\bpage_arr\s*=\s*(\[[^\]]*\])/.exec(html);
    if (!split || !list) throw new Error("章节元数据不完整，请检查站点或网页验证。");
    let names;
    try { names = JSON.parse(list[1]); }
    catch (_) { throw new Error("章节图片列表格式有变化。"); }
    if (!Array.isArray(names) || !names.length || names.length > 5000)
        throw new Error("章节图片数量异常。");
    const tags = /\bdata-original\s*=\s*["'](https:\/\/[a-z0-9.-]+\/media\/photos\/(\d+)\/([^"'?#/]+)(?:\?[^"']*)?)["']/gi;
    const original = Object.create(null);
    let cdn;
    let m;
    while ((m = tags.exec(html))) {
        if (m[2] !== chapter) continue;
        original[m[3]] = unescapeText(m[1]);
        if (!cdn) cdn = m[1].split("/")[2];
    }
    if (!cdn) {
        const img = /\bsrc\s*=\s*["']https:\/\/([a-z0-9.-]+)\/media\/albums\/blank/i.exec(html);
        if (img) cdn = img[1];
    }
    if (!cdn) throw new Error("未找到章节图片主机。");
    const title = /<title[^>]*>([^|<]*)/i.exec(html);
    const jobs = names.map(function (filename) {
        if (typeof filename !== "string" || !/^[\w-]{1,96}\.(webp|jpe?g|png|gif)$/i.test(filename))
            throw new Error("章节包含未支持的图片格式。");
        const url = original[filename] || ("https://" + cdn + "/media/photos/" + chapter + "/" + filename);
        const host = url.split("/")[2].toLowerCase();
        if (!isImageHost(host)
            && host.replace(/^cdn-msp\d*\./, "") !== root.slice(8).replace(/^www\./,""))
            throw new Error("未识别的图片主机。");
        return imageJob(chapter,Number(split[1]),filename,url,root,false);
    });
    return {title:title ? safeTitle(title[1]) : "", jobs:jobs};
}
