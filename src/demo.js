// Offline capability check. Generate the input in a blank WebView and use the
// same renderer as the page downloader. The odd height tests remainder handling.
function drawSample() {
    const width = 540, height = 807;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext("2d");
    const colors = ["#0b2841","#103454","#164568","#1a5475","#1b6580",
                    "#1b7785","#11878a","#10958c","#17a589","#26b386"];
    let y = 0;
    for (let i = 0; i < 10; i++) {
        const height = i ? 80 : 87;
        g.fillStyle = colors[i];
        g.fillRect(0,y,width,height);
        g.fillStyle = "#f5fffa";
        g.font = "bold 34px Segoe UI, sans-serif";
        g.fillText(String(i+1).padStart(2,"0"),30,y+height/2+12);
        g.font = "bold 14px Segoe UI, sans-serif";
        g.fillText("JM   /   GOPEED",108,y+height/2+5);
        g.fillStyle = "#ecfae6";
        g.fillRect(286,y+height/2-2,16*(i+1),4);
        y += height;
    }
    g.strokeStyle = "#fed690";
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(500,0);
    g.bezierCurveTo(346,241,548,489,452,807);
    g.stroke();
    const stored = document.createElement("canvas");
    stored.width = width;
    stored.height = height;
    const context = stored.getContext("2d");
    for (let i = 0; i < 9; i++)
        context.drawImage(canvas, 0, 727 - 80*i, width, 80, 0, i*80, width, 80);
    context.drawImage(canvas, 0, 0, width, 87, 0, 720, width, 87);
    return stored.toDataURL("image/png").slice(22);
}
async function demoResource() {
    const page = await gopeed.runtime.webview.open({headless:true});
    try {
        const input = pngBytes(await page.execute(drawSample));
        const output = pngBytes(await page.execute(renderRows,input,10));
        const files = [];
        for (const pair of [["01-input.png",input],["02-restored.png",output]]) {
            const blob = new Blob([pair[1].buffer],{type:"image/png"});
            const url = await gopeed.runtime.blob.createObjectURL(blob);
            files.push({name:pair[0],size:pair[1].length,req:{url:url}});
        }
        return {name:"JM - Gopeed 自测",files:files};
    } finally {
        await page.close();
    }
}
