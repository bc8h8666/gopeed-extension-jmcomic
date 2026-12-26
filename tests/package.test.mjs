// Static checks for the files users install. No site requests or desktop engine.
import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync, readdirSync} from "node:fs";
import {dirname, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";
import {runInNewContext} from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path=>readFileSync(resolve(root,path),"utf8");
const spec = JSON.parse(read("extension/manifest.json"));
const hosts = JSON.parse(read("src/web-hosts.json"));
const {url,directory} = spec.repository;
const pkg = JSON.parse(read("package.json"));

test("only one store-discoverable manifest, with a working entry and a stable ID",()=>{
    const paths = readdirSync(root,{withFileTypes:true})
        .filter(d=>d.isDirectory() && !["candidate","dist","node_modules",".test-runs",".git"].includes(d.name))
        .map(d=>d.name+"/manifest.json").concat("manifest.json");
    assert.deepEqual(paths.filter(p=>existsSync(resolve(root,p))),["extension/manifest.json"]);
    assert.equal(directory,"extension");
    assert.equal(spec.name,pkg.name);
    assert.equal(spec.version,pkg.version);
    assert.match(spec.version,/^\d+\.\d+\.\d+$/);
    assert.ok(spec.author && spec.author!=="local");
    assert.equal(spec.homepage,url);
    assert.equal(spec.scripts.length,1);
    assert.equal(spec.scripts[0].entry,"index.js");
    assert.equal(spec.scripts[0].event,"onResolve");
    assert.equal(spec.icon,"icon.png");
    assert.ok(read("extension/README.md").includes(url+"#"+directory));
    assert.ok(!read("extension/README.md").includes("{{"));
    const icon=readFileSync(resolve(root,"extension",spec.icon));
    assert.equal(icon.toString("hex",0,8),"89504e470d0a1a0a");
    assert.equal(icon.readUInt32BE(16),icon.readUInt32BE(20));
});

test("the complete web host list is available, with no catch-all web patterns",()=>{
    const urls=spec.scripts[0].match.urls;
    const expected=["jm://*/*","jmcomic://*/*"];
    for (const host of hosts)
        for (const prefix of ["","www.","m."])
            for (const protocol of ["http","https"])
                for (const path of ["album","albums","photo","photos"])
                    expected.push(protocol+"://"+prefix+host+"/"+path+"/*");
    assert.deepEqual([...urls].sort(),expected.sort());
    assert.equal(new Set(urls).size,urls.length);
    assert.equal(spec.settings.find(s=>s.name==="webOnly").value,false);
});

test("IDs, deduplication, chapter links and the offline demo route",()=>{
    const parse=runInNewContext(read("src/parser.js")+"\ntargetsFromText",{webDomains:hosts});
    const id="900000000111";
    const other="900000000222";
    const sample=parse("jm:"+id+"，JM"+id+" "+other);
    assert.equal(sample.map(t=>t.id).join(","),[id,other].join(","));
    assert.equal(parse("jm://photo/"+other)[0].kind,"photo");
    assert.equal(parse("https://m."+hosts[0]+"/album/"+id+"/slug,7?x=3,4")[0].id,id);
    assert.equal(parse("jm:test")[0].kind,"test");
    assert.throws(()=>parse("https://example.invalid/album/"+id));
    assert.throws(()=>parse("jm:"+id+",0"));
    assert.throws(()=>parse("https://"+hosts[0]+"/album/"+id+"?id="+other));
});

test("release includes license texts, no local paths or fixture transport",()=>{
    const js=read("extension/index.js");
    const notices=read("THIRD_PARTY_NOTICES.md");
    for (const path of ["vendor/blueimp-LICENSE.txt","node_modules/crypto-js/LICENSE","node_modules/jmcomic-sdk-pwa/LICENSE"]) {
        const license=read(path).trim().replaceAll("\r\n","\n");
        assert.ok(js.includes(license),path);
        assert.ok(notices.includes(license),path);
    }
    for (const filename of ["LICENSE","THIRD_PARTY_NOTICES.md"])
        assert.equal(read(filename),read("extension/"+filename));
    assert.doesNotMatch(js,/fixture:offline|[A-Za-z]:[\\/]Users[\\/]|\.test-runs[\\/]|127\.0\.0\.1:\d+/i);
    for (const file of ["README.md","extension/README.md"])
        assert.doesNotMatch(read(file),/jm:(?:JM)?\d|\/(?:album|photo)\/\d/i);
});

test("relative links in the project and plugin documentation resolve locally",()=>{
    const documents=["README.md","SECURITY.md","CHANGELOG.md","THIRD_PARTY_NOTICES.md",
        "docs/DEVELOPMENT.md","extension/README.md","extension/THIRD_PARTY_NOTICES.md"];
    for (const file of documents) {
        const text=read(file);
        for (const m of text.matchAll(/(?:\]\(|src=")([^")\n]+)/g)) {
            const href=m[1];
            if (/^https?:\/\//i.test(href) || href.startsWith("#")) continue;
            const full=resolve(root,dirname(file),href.split("#")[0]);
            assert.ok(full.startsWith(resolve(root)+sep) && existsSync(full),file+" -> "+href);
        }
    }
});
