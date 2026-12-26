// Build tools are development-only. The output is a single offline-loadable script.
import {bundleClient} from "./sdk.mjs";
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {Script} from "node:vm";
const root = new URL("../", import.meta.url);
const read = name => readFileSync(new URL(name, root), "utf8").trim().replace(/\r\n/g, "\n");
const files = ["image", "parser", "network", "demo", "main"];
const hosts = JSON.parse(read("src/web-hosts.json"));
const manifest = JSON.parse(read("src/manifest.template.json"));
const pkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));
if (!manifest.author || manifest.author === "local" || manifest.name !== pkg.name ||
    [pkg.version,lock.version,lock.packages[""].version].some(v => v !== manifest.version))
    throw Error("Extension identity or version mismatch");
const repo = manifest.repository;
if (!/^https:\/\/github\.com\/[a-z0-9-]+\/[a-z0-9._-]+$/i.test(repo.url) ||
    repo.directory !== "extension") throw Error("Invalid repository metadata");
const installURL = repo.url + "#" + repo.directory;
for (const host of hosts) {
    if (!/^[a-z0-9.-]+\.[a-z]+$/.test(host)) throw Error("Invalid host in manifest");
    for (const prefix of ["", "www.", "m."]) {
        for (const scheme of ["https", "http"]) {
            for (const path of ["album", "photo", "albums", "photos"]) {
                // The Gopeed matcher checks URL.Path separately from the query
                // and treats a trailing slash as optional. Keep unrelated paths free.
                manifest.scripts[0].match.urls.push(scheme + "://" + prefix + host + "/" + path + "/*");
            }
        }
    }
}
const header = "// Built from src/ by tools/build.mjs. Do not edit this generated file.\n" +
    "/* blueimp JavaScript-MD5 v2.19.0 — https://github.com/blueimp/JavaScript-MD5\n" +
    read("vendor/blueimp-LICENSE.txt") + "\n*/\n";
const code = header + read("vendor/md5.min.js") + "\n\n" + await bundleClient() + "\n" +
    "const webDomains = " + JSON.stringify(hosts) + ";\n" +
    files.map(name => "// src/" + name + ".js\n" + read("src/" + name + ".js")).join("\n\n") + "\n";
new Script(code);
const dest = process.env.JM_BUILD_DIR || "extension";
if (!["extension", "candidate"].includes(dest)) throw Error("Unexpected build directory");
if (!process.argv.includes("--check")) mkdirSync(new URL(dest+"/",root), {recursive:true});
const output = {"index.js":code, "manifest.json":JSON.stringify(manifest,null,2)+"\n",
    "icon.png":readFileSync(new URL("src/icon.png",root)),
    "README.md":read("src/INSTALL.md").replaceAll("{{VERSION}}",manifest.version)
        .replaceAll("{{INSTALL_URL}}",installURL)+"\n",
    "LICENSE":read("LICENSE")+"\n",
    "THIRD_PARTY_NOTICES.md":read("THIRD_PARTY_NOTICES.md")+"\n"};
if (!read("README.md").includes(installURL)) throw Error("The public installation URL is stale");
for (const [name,contents] of Object.entries(output)) {
    const target = new URL(dest+"/"+name,root);
    if (process.argv.includes("--check")) {
        if (!readFileSync(target).equals(Buffer.from(contents))) throw Error("Outdated "+name);
    } else writeFileSync(target,contents);
    console.log(fileURLToPath(target),Buffer.byteLength(contents),"bytes");
}
