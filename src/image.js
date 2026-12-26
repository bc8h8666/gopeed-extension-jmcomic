// Runs in a local, blank WebView2 page. Keep this function self-contained.
// No remote HTML or executable content is loaded into the image processor.
async function renderRows(encoded, count) {
    if (typeof encoded !== "string") throw new Error("Expected a Base64 image from the WebView bridge");
    const data = Uint8Array.fromBase64 ? Uint8Array.fromBase64(encoded)
        : Uint8Array.from(atob(encoded), function (c) { return c.charCodeAt(0); });
    const bitmap = await createImageBitmap(new Blob([data]));
    const w = bitmap.width;
    const h = bitmap.height;
    const canvas = document.createElement("canvas");
    try {
        if (!Number.isInteger(count) || count < 2 || count > 20 || h < count)
            throw new Error("Invalid row count");
        if (w > 16384 || h > 32767 || w * h > 32000000)
            throw new Error("Image exceeds canvas limits");
        canvas.width = w;
        canvas.height = h;
        const g = canvas.getContext("2d", {alpha:true});
        if (!g) throw new Error("Canvas unavailable");
        g.imageSmoothingEnabled = false;
        const regular = Math.floor(h / count);
        // In the stored image the bottom strip contains all remainder rows.
        let src = h;
        for (let i = 0; i < count; i++) {
            const rows = regular + (i === 0 ? h % count : 0);
            src -= rows;
            g.drawImage(bitmap, 0, src, w, rows, 0, h - src - rows, w, rows);
        }
        const url = canvas.toDataURL("image/png");
        if (url.indexOf("data:image/png;base64,") !== 0) throw new Error("PNG encoding failed");
        return url.slice(22);
    } finally {
        bitmap.close();
        canvas.width = canvas.height = 0;
    }
}

// Goja has no atob. Convert the ASCII response without an intermediate binary string.
const value64 = new Uint8Array(128);
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (let i = 0; i < alphabet.length; i++) value64[alphabet.charCodeAt(i)] = i;
function pngBytes(str) {
    if (typeof str !== "string" || str.slice(0,8) !== "iVBORw0K" || str.length % 4)
        throw new Error("Invalid PNG returned by WebView");
    return decode64(str);
}
function decode64(str) {
    const n = str.length;
    const out = new Uint8Array(n / 4 * 3 - (str.endsWith("==") ? 2 : str.endsWith("=") ? 1 : 0));
    for (let i = 0, j = 0; i < n; i += 4) {
        const x = (value64[str.charCodeAt(i)] << 18) | (value64[str.charCodeAt(i+1)] << 12) |
            (value64[str.charCodeAt(i+2)] << 6) | value64[str.charCodeAt(i+3)];
        out[j++] = x >>> 16;
        if (j < out.length) out[j++] = x >>> 8;
        if (j < out.length) out[j++] = x;
    }
    return out;
}

// Bound both declared and chunked responses, including after decompression.
async function readBounded(response, limit) {
    if (!response.body) throw new Error("Empty response");
    const reader = response.body.getReader();
    const chunks = [];
    let length = 0;
    try {
        if (Number(response.headers.get("content-length")) > limit) throw new Error("Response too large");
        for (;;) {
            const part = await reader.read();
            if (part.done) break;
            length += part.value.byteLength;
            if (length > limit) throw new Error("Response too large");
            chunks.push(part.value);
        }
    } catch (e) {
        try { await reader.cancel(); } catch (_) {}
        throw e;
    } finally {
        reader.releaseLock();
    }
    if (chunks.length === 1) return chunks[0];
    const result = new Uint8Array(length);
    let pos = 0;
    for (const chunk of chunks) {
        result.set(chunk,pos);
        pos += chunk.byteLength;
    }
    return result;
}

function checkImage(data) {
    if (data.length < 12) throw new Error("Empty or truncated image");
    const header = String.fromCharCode.apply(null, data.subarray(0,12));
    const end = data.length;
    if (header.slice(0,4) === "RIFF" && header.slice(8) === "WEBP") {
        const size = new DataView(data.buffer,data.byteOffset,12).getUint32(4,true);
        if (size >= 12 && size+8 <= end) return;
    }
    if ((header.slice(0,6) === "GIF89a" || header.slice(0,6) === "GIF87a") && data[end-1] === 59) return;
    if (header.slice(0,8) === "\x89PNG\r\n\x1a\n" && end > 32 &&
        String.fromCharCode.apply(null,data.subarray(end-8,end-4)) === "IEND") return;
    if (data[0] === 255 && data[1] === 216 && data[2] === 255 &&
        data[end-2] === 255 && data[end-1] === 217) return;
    throw new Error("Response is not a supported image");
}

function sleepMs(ms) {
    return new Promise(function(resolve) { setTimeout(resolve,ms); });
}
function retryAfterMs(value) {
    if (!value) return 0;
    const n = Number(value);
    const ms = Number.isFinite(n) ? n * 1000 : Date.parse(value)-Date.now();
    return Number.isFinite(ms) && ms > 0 ? ms : 0;
}

function makeImageSource() {
    let page;
    let preferred = "";
    let renderTail = Promise.resolve();
    let active = 0;
    const queue = [];
    // Limit simultaneous transfers. Keep a single blank canvas page per resource.
    async function requestImage(url,job) {
        const abort = new AbortController();
        const timeout = setTimeout(function () { abort.abort(); }, 13500);
        try {
            const response = await fetch(url, {headers:job.headers || {}, redirect:"error", signal:abort.signal});
            if (response.status !== 200) {
                const err = new Error("图片 HTTP " + response.status);
                err.status = response.status;
                err.delay = retryAfterMs(response.headers.get("retry-after"));
                abort.abort();
                throw err;
            }
            const input = await readBounded(response,32*1024*1024);
            checkImage(input);
            return input;
        } finally {
            clearTimeout(timeout);
        }
    }
    async function attemptImage(job, urls, attempt) {
        const url = urls[attempt % urls.length];
        try {
            const input = await requestImage(url,job);
            preferred = url.slice(0,url.indexOf("/",8)+1);
            return input;
        } catch(e) {
            if (attempt >= 2 || e.message === "Response too large" || e.status === 401 || e.status === 403 ||
                (e.status === 404 && urls.length === 1) || e.delay > 10000)
                throw e;
            await sleepMs(Math.max(e.delay || 0,250*(attempt+1)));
            return attemptImage(job,urls,attempt+1);
        }
    }
    async function render(input, rows) {
        if (!page) page = await gopeed.runtime.webview.open({headless:true});
        // Gopeed's Go JSON bridge serializes Uint8Array arguments as Base64.
        const result = await page.execute(renderRows, input, rows);
        return pngBytes(result);
    }
    function acquire() {
        if (active >= 3) return new Promise(function(resolve){queue.push(resolve);});
        active++;
        return Promise.resolve();
    }
    function release() {
        if (queue.length) queue.shift()();
        else active--;
    }
    async function load(job) {
        const urls = Array.from(new Set([job.url].concat(job.alternatives || [])));
        if (preferred) urls.sort(function(a,b) {
            return Number(b.indexOf(preferred) === 0) - Number(a.indexOf(preferred) === 0);
        });
        const input = await attemptImage(job,urls,0);
        if (!job.rows) return input;
        // Use a separate render function instead of capturing an async try-block local.
        const scheduled = renderTail.then(render.bind(null,input,job.rows));
        renderTail = scheduled.then(function(){},function(){});
        return scheduled;
    }
    return async function (job) {
        const opener = async function () {
            await acquire();
            const bytes = await load(job).finally(release);
            return new ReadableStream({
                start: function (controller) {
                    controller.enqueue(bytes);
                    controller.close();
                }
            });
        };
        return gopeed.runtime.blob.createObjectURL(opener, {contentType:job.mime});
    };
}
