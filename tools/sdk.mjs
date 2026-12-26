import {build} from "esbuild";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";

export async function bundleClient() {
    const root = new URL("../",import.meta.url);
    const output = await build({
        absWorkingDir:fileURLToPath(root),
        stdin:{contents:'export { createUpstreamClient } from "jmcomic-sdk-pwa/upstream";',
            resolveDir:fileURLToPath(root), sourcefile:"client-entry.js"},
        bundle:true, write:false, metafile:true, format:"iife", globalName:"JmSdk",
        inject:["src/sdk-url.mjs"],
        minify:true, platform:"browser", target:"es2017", charset:"ascii",
        legalComments:"inline"
    });
    // Audit the actual module graph, not every optional dependency in the lockfile.
    const bundled = new Set();
    for (const path of Object.keys(output.metafile.inputs)) {
        const pkg = path.replaceAll("\\","/").split("node_modules/");
        if (pkg.length > 1) bundled.add(pkg.at(-1).split("/")[0]);
    }
    const declared = ["jmcomic-sdk-pwa","crypto-js"];
    if (bundled.size !== declared.length || !declared.every(name=>bundled.has(name)))
        throw Error("Review bundled dependency notices: "+[...bundled].join(", "));
    const licenses = declared.map(name => {
        const path = new URL("node_modules/" + name + "/",root);
        const pkg = JSON.parse(readFileSync(new URL("package.json",path),"utf8"));
        return name + " " + pkg.version + "\n" + readFileSync(new URL("LICENSE",path),"utf8");
    });
    return "/*\n" + licenses.join("\n").replace(/\*\//g,"* /") + "\n*/\n" + output.outputFiles[0].text;
}
