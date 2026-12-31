#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const https = require('node:https');
const vm = require('node:vm');
const {execFileSync,spawnSync} = require('node:child_process');
const {parseArgs} = require('node:util');
const root = path.join(__dirname, '..');
const version = require('../package.json').version;
const reference = path.join(root, 'assets', 'release-5bf6185.js');
const pinned = '81d7b5544b8e4a79ea842a87a3310a2a3054da277a5288eecb54a6e029d5a3aa';
const bundled = path.join(root,'assets','release-3d913fe.js');
const bundledHash = '9fd430e182a5db03f6f7ee1b0d9e3f741a7794f2814fc92c81adec99564292f9';
const api = 'https://api.github.com/repos/KOP-XIAO/QuantumultX/contents/Scripts/resource-parser.js?ref=master';
const digest = b => crypto.createHash('sha256').update(b).digest('hex');
const options = {offline:'boolean',doctor:'boolean',prepare:'boolean',https:'boolean',help:'boolean',
    candidate:'string',baseline:'string',cases:'string',build:'string',out:'string'};
const fail = msg => { throw Object.assign(new Error(msg), {diagnostic:true}); };
function environment() {
    const home = os.homedir();
    const python = ['python3','python'].find(p => {
        const r = spawnSync(p,['-I','-B','-c','import sys;sys.exit(sys.version_info<(3,8))'],
            {stdio:'ignore',timeout:3000,windowsHide:true});
        return r.status===0;
    });
    const helper = process.env.QX_HEADERS_HELPER || path.join(home,'.codex','private-quantumult-x','read-headers');
    const helperPresent = path.isAbsolute(helper) && fs.existsSync(helper);
    const app=process.platform==='darwin' && ['/Applications',path.join(home,'Applications')]
        .map(folder=>path.join(folder,'Quantumult X.app','Contents','Info.plist')).find(file=>fs.existsSync(file));
    const build=app && spawnSync('/usr/bin/plutil',['-extract','CFBundleVersion','raw','-o','-',app],
        {timeout:3000,encoding:'utf8'}).stdout?.trim();
    const [major,minor]=process.versions.node.split('.').map(Number);
    return {skillVersion:version,platform:process.platform,arch:process.arch,node:process.versions.node,
        offlineReady:(major>18 || major===18 && minor>=3) && fs.existsSync(path.join(root,'tools','parser_diagnostics.cjs'))
            && fs.existsSync(reference) && digest(fs.readFileSync(reference))===pinned
            && fs.existsSync(bundled) && digest(fs.readFileSync(bundled))===bundledHash,
        python:python || null,headerHelperPresent:helperPresent,
        macAppFound:!!app,macBuild:build && /^\d+$/.test(build)?Number(build):null,
        mcp:'not probed'};
}
function fetchRelease() {
    return new Promise((resolve,reject)=>{
        const req=https.get(api,{headers:{'User-Agent':'quantumultx-parser-diagnostics/'+version,
            Accept:'application/vnd.github+json'}},res=>{
            if(res.statusCode!==200) {
                res.destroy();
                reject(new Error('HTTP '+res.statusCode));
                return;
            }
            const pieces=[];
            let size=0;
            res.on('error',reject);
            res.on('data',chunk=>{
                if((size+=chunk.length)>2*1024*1024) res.destroy(new Error('response too large'));
                else pieces.push(chunk);
            });
            res.on('end',()=>resolve(Buffer.concat(pieces)));
        });
        const deadline=setTimeout(()=>req.destroy(new Error('timeout')),15000);
        req.once('close',()=>clearTimeout(deadline));
        req.once('error',reject);
    });
}
function verifyRelease(buffer) {
    let item;
    try { item=JSON.parse(buffer); } catch { fail('GitHub response is not JSON.'); }
    if(item?.path!=='Scripts/resource-parser.js'||item.type!=='file'||item.encoding!=='base64'||
       typeof item.content!=='string'||!Number.isSafeInteger(item.size)||item.size<=0||item.size>1048576)
        fail('Unexpected GitHub file response.');
    const data=Buffer.from(item.content,'base64');
    const blob=crypto.createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');
    if(data.length!==item.size||blob!==item.sha) fail('Git blob mismatch.');
    const source=data.toString('utf8');
    if(!/⟦\d{4}-\d\d-\d\d \d\d:\d\d⟧/.test(source.split('\n',2)[1]||'') ||
       !['hashSchema','hashToUI','uiToHash'].every(key=>source.includes('$parser.'+key)))
        fail('Missing parser version or panel methods.');
    try { new vm.Script(source); } catch { fail('Invalid JavaScript from GitHub.'); }
    return {data,blob};
}
async function run(opts, fetcher=fetchRelease) {
    if(opts.https&&!opts.prepare) fail('--https only applies to --prepare.');
    if(opts.build!==undefined && !/^[1-9]\d{1,4}$/.test(opts.build)) fail('Invalid build.');
    for(const name of ['candidate','baseline','cases','out']){
        if(opts[name]!==undefined&&!opts[name].trim()) fail('Empty path argument.');
    }
    if(!opts.candidate||!opts.baseline){
        if(digest(fs.readFileSync(reference))!==pinned || digest(fs.readFileSync(bundled))!==bundledHash) fail('Invalid offline reference.');
    }
    const input=JSON.parse(fs.readFileSync(opts.cases==='-'?0:opts.cases || path.join(root,'references','smoke.json'),'utf8'));
    if(opts.build) input.build=Number(opts.build);
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qxdiag-input-'));
    const write=(p,data)=>fs.writeFileSync(p,data,{mode:0o600,flag:'wx'});
    try {
        let a=opts.candidate,b=opts.baseline;
        const sources={candidate:'explicit',baseline:'explicit'};
        if(!a||!b){
            let file=bundled,source='bundled-3d913fe';
            if(!opts.offline){
                let bytes;
                try { bytes=await fetcher(); }
                catch { sources.warning='GitHub unavailable. Using bundled 3d913fe. Current release not confirmed.'; }
                if(bytes!==undefined){
                    const release=verifyRelease(bytes);
                    file=path.join(tmp,'master.js');
                    write(file,release.data);
                    source='github-master';
                    sources.gitBlob=release.blob;
                }
            }
            if(!a){
                a=file;
                sources.candidate=source;
                if(!b){ b=reference; sources.baseline='bundled-5bf6185'; }
            }else{
                b=file; sources.baseline=source;
            }
        }
        const cases=path.join(tmp,'cases.json');
        write(cases,JSON.stringify(input));
        const output=opts.out?path.resolve(opts.out):path.join(fs.mkdtempSync(path.join(os.tmpdir(),'qxdiag-')),'result');
        const args=[path.join(__dirname,'diagnose.cjs'),opts.prepare?'prepare':'offline',root,
            path.resolve(a),path.resolve(b),cases,output];
        if(opts.https) args.push('--https');
        const result=JSON.parse(execFileSync(process.execPath,args,{timeout:300000,maxBuffer:1024*1024,
            stdio:['ignore','pipe','pipe'],windowsHide:true}));
        const record={skillVersion:version,sources,sameVersion:result.candidate.sha256===result.baseline.sha256,
            jobId:result.jobId,candidate:result.candidate,baseline:result.baseline};
        write(path.join(output,'sources.json'),JSON.stringify(record,null,2)+'\n');
        return {...record,output,build:result.build,review:result.review,caseCount:input.cases.length,
            submitted:result.submitted,payloadSha256:result.payloadSha256,requestCount:result.requestCount,
            fixtureCount:result.fixtureCount,bytes:result.bytes};
    } finally {
        fs.rmSync(tmp,{recursive:true,force:true});
    }
}
async function main(){
    const args=parseArgs({options:Object.fromEntries(Object.entries(options).map(([k,type])=>[k,{type}]))}).values;
    if(args.help) return console.log('node scripts/run.cjs [--doctor | --offline] [--candidate FILE] [--baseline FILE] [--cases JSON|-] [--out NEW_DIR] [--build N] [--prepare [--https]]');
    console.log(JSON.stringify(args.doctor?environment():await run(args),null,2));
}
module.exports={verifyRelease,run};
if(require.main===module) main().catch(e=>{
    console.error(e.diagnostic ? e.message : 'Check Node.js, trusted input scripts, options and a fresh output directory. See --help.');
    process.exitCode=1;
});
