gopeed.events.onResolve(async function (ctx) {
    const blob = new Blob(["hello world"], {type:"text/plain"});
    const url = await gopeed.runtime.blob.createObjectURL(blob);
    const w = gopeed.runtime.webview;
    if (!w.isAvailable()) throw new Error("WebView unavailable");
    const page = await w.open({headless:true});
    let probe;
    try {
        probe = await page.execute(async function (x) {
            const canvas = document.createElement("canvas");
            canvas.width = 22;
            canvas.height = 17;
            const g = canvas.getContext("2d");
            g.fillStyle = "#0abcef";
            g.fillRect(0, 0, 22, 17);
            const png = canvas.toDataURL("image/png");
            return [x, typeof createImageBitmap, png.slice(0, 22), png.length].join("-");
        }, "canvas");
    } finally {
        await page.close();
    }
    ctx.res = {
        name: [ctx.req.url, probe].join("-"),
        files: [{name:"hello.txt", size:11, req:{url}}]
    };
});
