// The HTML fallback only follows canonical locations for the requested resource.
// Never forward a browser URL's tracking query or a server-provided redirect to an unrelated host.
function nextLocation(url, value, site) {
    let dest;
    try { dest = new URL(value,url); } catch (_) { throw new Error("网页重定向地址无效。"); }
    if (dest.pathname.indexOf("/error/album_missing") === 0) throw new Error("网页端未收录该作品。");
    if (!value || dest.protocol !== "https:" || dest.username || dest.password || dest.port ||
        !supportedHost(dest.hostname,site)) throw new Error("网页重定向的主机不受支持。");
    const id = /\/(album|photo)\/(\d+)(?:\/|$)/.exec(new URL(url).pathname);
    const next = /\/(album|photo)\/(\d+)(?:\/|$)/.exec(dest.pathname);
    if (!id || !next || id[1] !== next[1] || id[2] !== next[2])
        throw new Error("重定向后网页没有保留原编号。");
    return dest.origin + dest.pathname;
}
async function readHTML(url, deadline) {
    const left = deadline - Date.now();
    if (left <= 0) throw new Error("章节解析超时，请分章节添加。");
    const abort = new AbortController();
    const timer = setTimeout(function () { abort.abort(); }, Math.min(left,7000));
    try {
        const response = await fetch(url, {
            signal:abort.signal, redirect:"manual",
            headers:{Referer:new URL(url).origin + "/", Accept:"text/html", "Accept-Language":"zh-CN,zh;q=0.9"}
        });
        if (response.status !== 200) {
            const status = response.status;
            const location = response.headers.get("location");
            const pause = retryAfterMs(response.headers.get("retry-after"));
            abort.abort();
            return {status:status,location:location,pause:pause};
        }
        const html = new TextDecoder().decode(await readBounded(response,6*1024*1024));
        const embedded = /\bhtml\s*=\s*base64DecodeUtf8\(["']([A-Za-z0-9+/=]+)["']\)/.exec(html);
        if (!embedded) return {status:200,html:html};
        const text = embedded[1];
        return {status:200,html:new TextDecoder().decode(decode64(text + "=".repeat((4-text.length%4)%4)))};
    } catch (e) {
        if (e.message === "Response too large") throw new Error("网页内容过大。");
        return {status:0,reason:abort.signal.aborted ? "连接超时" : "网络请求失败"};
    } finally {
        clearTimeout(timer);
    }
}
async function getPage(url, site, deadline, redirects, attempts) {
    const reply = await readHTML(url,deadline);
    if (reply.status === 200) return {html:reply.html,root:new URL(url).origin};
    if ([301,302,303,307,308].indexOf(reply.status) >= 0) {
        if (redirects >= 2) throw new Error("网页重定向次数过多。");
        return getPage(nextLocation(url,reply.location,site),site,deadline,redirects+1,attempts);
    }
    const transient = !reply.status || reply.status >= 500 || reply.status === 408 || reply.status === 429;
    const pause = Math.max(reply.pause || 0,450);
    if (transient && attempts < 1 && pause <= 8000 && Date.now()+pause+1000 < deadline) {
        await sleepMs(pause);
        return getPage(url,site,deadline,redirects,attempts+1);
    }
    throw new Error((reply.reason || ("HTTP " + reply.status)) + "（" + new URL(url).hostname + "）。");
}
async function htmlPages(target, deadline) {
    const host = target.root.slice(8);
    let root = target.root;
    let album = {title:"",chapters:[{id:target.id,order:1}]};
    if (target.kind === "album") {
        const page = await getPage(root+"/album/"+target.id,host,deadline,0,0);
        root = page.root;
        album = albumInfo(page.html,target.id);
    }
    const parts = await mapLimited(album.chapters,2,async function(ch) {
        const page = await getPage(root+"/photo/"+ch.id,host,deadline,0,0);
        return photoInfo(page.html,ch.id,page.root);
    });
    return {title:album.title || parts[0].title || "JMComic",chapters:album.chapters,parts:parts};
}
async function fetchBook(target, session, deadline, webOnly) {
    if (webOnly) return htmlPages(target,deadline);
    try { return await apiPages(target,session); }
    catch (err) {
        if (session.closed() || Date.now() >= deadline) throw new Error("解析超时，请分行添加。");
        const reason = err.code || err.message || "未返回目录";
        try { return await htmlPages(target,deadline); }
        catch (fallback) { throw new Error("客户端 " + reason + "，网页 " + fallback.message); }
    }
}
async function resolveBooks(targets,webOnly) {
    const deadline = Date.now() + 48000;
    const session = newMetadataClient(deadline);
    let timer;
    const books = targets.map(function(target) {
        return {target:target,failure:"解析超时。可换用每行一个 jm:编号 分开解析。"};
    });
    try {
        const work = mapLimited(targets,2,async function(target,index) {
            if (session.closed() || Date.now() >= deadline) return;
            try {
                const data = await fetchBook(target,session,deadline,webOnly);
                data.label = "[JM" + target.id + "] " + data.title;
                data.target = target;
                if (!session.closed()) books[index] = data;
            } catch(e) {
                if (!session.closed()) books[index] = {target:target,failure:e.message || "未能解析作品"};
            }
        });
        const limit = new Promise(function(resolve) {
            timer = setTimeout(resolve,51000);
        });
        await Promise.race([work,limit]);
    } finally {
        clearTimeout(timer);
        session.close();
    }
    const good = books.filter(function(b){return !b.failure;});
    const errors = books.filter(function(b){return b.failure;});
    if (!good.length) throw new Error(errors[0].failure);
    const make = makeImageSource();
    const files = [];
    for (const book of good) {
        const chapters = book.chapters;
        const root = books.length > 1 ? (book.target.kind === "photo" ? "单章 " : "") + book.label : "";
        for (let i = 0; i < chapters.length; i++) {
            const dir = chapters.length === 1 ? "" :
                "第" + String(chapters[i].order).padStart(3,"0") + "话 [" + chapters[i].id + "]";
            const folder = [root,dir].filter(Boolean).join("/");
            const jobs = book.parts[i].jobs;
            for (let j = 0; j < jobs.length; j++) {
                const job = jobs[j];
                const name = String(j+1).padStart(Math.max(3,String(jobs.length).length),"0") + "." + job.ext;
                files.push({name:name, path:folder, req:{url:await make(job)}});
            }
        }
    }
    let name = books.length === 1 ? good[0].label : "JM 合集 " + good.length + " 本";
    if (errors.length) {
        name += "（失败 " + errors.length + " 项 " + errors.slice(0,5).map(function(b){return b.target.id;}).join(",") + "）";
    }
    return {name:name,range:false,files:files};
}

gopeed.events.onResolve(async function (ctx) {
    try {
        const options = gopeed.settings || {};
        const text = ctx.req.rawUrl || ctx.req.url;
        const targets = targetsFromText(text, options.site);
        if (!gopeed.runtime.blob || !gopeed.runtime.webview || !gopeed.runtime.webview.isAvailable())
            throw new Error("需要支持 WebView 和 Blob 的 Gopeed 2.0 桌面版。");
        ctx.res = targets[0].kind === "test" ? await demoResource() : await resolveBooks(targets,options.webOnly === true);
    } catch (e) {
        throw new MessageError("JMComic · " + (e.message || "解析失败"));
    }
});
