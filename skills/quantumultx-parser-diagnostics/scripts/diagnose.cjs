#!/usr/bin/env node
// Uses the maintained P3 harness. No MCP invocation, network client, configuration edits or publishing here.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const os = require('node:os');
const read = p => fs.readFileSync(p,'utf8');
const json = p => JSON.parse(read(p));
const hash = x => crypto.createHash('sha256').update(x).digest('hex');
const write = (p,x) => fs.writeFileSync(p,typeof x === 'string' ? x : JSON.stringify(x,null,2)+'\n',{flag:'wx',mode:0o600});
const expect = (ok,msg) => { if(!ok) throw new Error('check: '+msg); };
const version = p => ({stamp:read(p).split('\n')[1]?.match(/⟦(\d{4}-\d\d-\d\d \d\d:\d\d)⟧/)?.[1] ?? null,sha256:hash(fs.readFileSync(p))});
const identity = r => JSON.stringify([r.link.split('#')[0],r.user_agent || '']);
const validCount = n => Number.isSafeInteger(n) && n>=0;
const fields = ['sameInput','sameOutput','cacheSameOutput','baselineSameOutput','baselineSameInfo','baselineSameRetry','baselineSameError','saveSameOutput','hashUnchanged'];
function cleanRows(arr, types, offline=false) {
    expect(Array.isArray(arr) && arr.length===types.length,'row count');
    return arr.map((item,i)=>{
        const {index,status}=item;
        expect(index===i && ['invalid','exception','done','error','retry','download failed'].includes(status),'case index or status');
        const row={index,type:types[i],status};
        if(status==='download failed') return row;
        for(const key of ['inputChars','outputLines','disabled','notices']) {
            expect(validCount(item[key]),'counts'); row[key]=item[key];
        }
        for(const key of fields) {
            const required = key.startsWith('baseline') || (offline && ['saveSameOutput','hashUnchanged'].includes(key)) ||
                (key==='cacheSameOutput' && row.type==='rewrite');
            if (required || item[key]!==undefined) {
                expect(typeof item[key]==='boolean','comparison flags'); row[key]=item[key];
            }
        }
        if(offline) {
            const p=item.panel, view={source:p.source};
            expect(['unsupported','missing','over-limit','available'].includes(p.source),'panel state');
            for(const key of ['bytes','groups','infoRows','availableControls','original','estimated']){
                expect(validCount(p[key])||(['original','estimated'].includes(key)&&p[key]===null),'panel count');
                view[key]=p[key];
            }
            for(const key of ['overview','noSourceHint','localEchoHint','previewMatches','sameAsBaseline']){
                expect(typeof p[key]==='boolean'||(key==='previewMatches'&&p[key]===null),'panel flag');
                view[key]=p[key];
            }
            row.panel=view;
        }
        expect(Number.isSafeInteger(item.noticeDelta),'notification delta');
        row.noticeDelta=item.noticeDelta;
        return row;
    });
}
function report(m,mode,rows,extra={}) {
    const indices = f => rows.filter(f).map(r=>r.index);
    return {schema:'qx-parser-diagnostics/1',jobId:m.jobId,mode,candidate:m.candidate,baseline:m.baseline,
        harnessSha256:m.harnessSha256,caseCount:rows.length,...extra,
        review:{
            failed:indices(r=>!['done','retry'].includes(r.status)),retryRequested:indices(r=>r.status==='retry'),
            empty:indices(r=>r.status==='done'&&!r.outputLines),
            changed:indices(r=>fields.some(k=>k.startsWith('baseline') && r[k]===false)),
            moreNotices:indices(r=>r.noticeDelta>0),cacheDiff:indices(r=>r.cacheSameOutput===false),
            panelDiff:indices(r=>r.saveSameOutput===false),
            ...(mode==='offline'?{
                panelChanged:indices(r=>r.panel?.sameAsBaseline===false),
                previewMismatch:indices(r=>r.panel?.previewMatches===false),
                missingSource:indices(r=>r.panel?.source==='missing'),
                overLimit:indices(r=>r.panel?.source==='over-limit')
            }:{})
        },rows};
}
// Inject a private fixture transport around the original tool output. Data is never evaluated as JavaScript.
function boot(jobId,fixtures,remoteKeys,invoke,task,env,log,finish) {
    const responses = new Map(fixtures), allowed = new Set(remoteKeys);
    const stats={fixtures:0,requests:0,networkFailures:0};
    let end=false;
    const send=(state,rows)=>{
        if(end) return;
        end=true;
        const build=Number(String(env.version||'').split('build')[1])||0;
        try { log('QXDIAG1 '+jobId+' '+JSON.stringify({state,build,...stats,rows})); }
        finally { finish(); }
    };
    const wrapped={fetch: async o=>{
        const key=JSON.stringify([o.url,o.headers?.['User-Agent']||'']);
        if(responses.has(key)) { stats.fixtures++;return responses.get(key); }
        if(!allowed.has(key)) throw Error('unexpected request');
        stats.requests++;
        try { const r=await task.fetch(o); if(!(r.statusCode>=200 && r.statusCode<300)) stats.networkFailures++; return r; }
        catch(e) {stats.networkFailures++;throw e;}
    }};
    let rows;
    try {
        invoke(wrapped,{log(s){try{const x=JSON.parse(s);if(Array.isArray(x))rows=x;}catch(_){}}},
            ()=>send(rows?'completed':'wrapper failed',rows));
    } catch(_) { send('startup failed'); }
}
function prepare([root, candidate, baseline, input, dir, flag],device) {
    expect(root && candidate && baseline && input && dir && (!flag || flag==='--https' && device),'arguments');
    const harness=path.resolve(root,'tools/parser_diagnostics.cjs');
    const {cases,build=993}=json(input);
    expect(Array.isArray(cases) && cases.length && cases.length<=32 && validCount(build),'build and cases');
    const types=cases.map(r=>r.type), fixtures=new Map(),remote=new Set();
    const m={schema:'qx-parser-job/1',jobId:crypto.randomBytes(12).toString('hex'),candidate:version(candidate),
        baseline:version(baseline),harnessSha256:hash(fs.readFileSync(harness)),types,build};
    for(const r of cases) {
        expect(['server','filter','rewrite'].includes(r.type) && typeof r.link==='string' &&
            !/[#&]\s*(sfilter|srename)\s*=/i.test(r.link),'type, link or embedded script');
        if(!device) {
            expect(typeof r.content==='string' && [undefined,'missing','available'].includes(r.panelSource),'offline input');
            continue;
        }
        const u=new URL(r.link), key=identity(r);
        expect(/^https:\/\//i.test(r.link) && !u.username && !u.password &&
            (!r.user_agent || typeof r.user_agent==='string'),'device HTTPS only');
        expect(Object.keys(r).every(k=>['link','type','user_agent','content','headers'].includes(k)),'unsupported device fields');
        if(typeof r.content==='string') {
            expect(u.hostname.endsWith('.invalid'),'fixtures must use .invalid');
            const response={statusCode:200,body:r.content,headers:r.headers||{}};
            expect(!fixtures.has(key)||JSON.stringify(fixtures.get(key))===JSON.stringify(response),'one body per URL and UA');
            fixtures.set(key,response);
        } else {
            expect(flag==='--https' && !('content' in r) && !('headers' in r) && !u.hostname.endsWith('.invalid'),'remote case requires --https');
            remote.add(key);
        }
    }
    const run=require(harness).main;
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qx-prepare-'));
    try {
        const data=path.join(tmp,'cases.json'), generated=path.join(tmp,'original.js');
        write(data,{build,cases});
        const args=[candidate,data,'--baseline',baseline];
        const verify=()=>expect(m.candidate.sha256===version(candidate).sha256 && m.baseline.sha256===version(baseline).sha256 &&
            m.harnessSha256===hash(fs.readFileSync(harness)),'input changed');
        if(!device) {
            const rows=cleanRows(run(args),types,true);
            const old=run([baseline,data]);
            for(const row of rows) {
                const before=old[row.index];
                row.oldStatus=before.status;
                row.oldLines=before.outputLines;
                row.oldDisabled=before.disabled;
                expect(validCount(row.oldLines)&&validCount(row.oldDisabled),'baseline output');
            }
            const result=report(m,'offline',rows,{build});
            verify();fs.mkdirSync(dir,{mode:0o700});write(path.join(dir,'report.json'),result);return result;
        }
        run(args.concat('--mcp-script',generated));
        const wrapper='('+boot+')('+JSON.stringify(m.jobId)+','+JSON.stringify([...fixtures])+','+JSON.stringify([...remote])+
            ',function($task,console,$done){\n'+read(generated)+'\n},$task,$environment,s=>console.log(s),()=>$done());';
        new vm.Script(wrapper);
        m.bytes=Buffer.byteLength(wrapper);
        expect(m.bytes<=4194304,'over 4 MiB, split cases');
        m.payloadSha256=hash(wrapper);m.fixtureCount=fixtures.size;m.requestCount=remote.size;
        verify();fs.mkdirSync(dir,{mode:0o700});write(path.join(dir,'run.js'),wrapper);write(path.join(dir,'manifest.json'),m);
        return {...m,submitted:false};
    } finally {fs.rmSync(tmp,{recursive:true,force:true});}
}
function collect(dir,data) {
    const m=json(path.join(dir,'manifest.json'));
    expect(hash(fs.readFileSync(path.join(dir,'run.js')))===m.payloadSha256,'payload changed');
    expect(data.state==='completed','incomplete device run');
    expect(data.fixtures===m.fixtureCount && data.requests===m.requestCount &&
        validCount(data.networkFailures) && data.networkFailures<=data.requests && validCount(data.build),'request or build mismatch');
    const result=report(m,'device',cleanRows(data.rows,m.types),{build:data.build,fixtureCount:data.fixtures,
        requestCount:data.requests,networkFailures:data.networkFailures,payloadSha256:m.payloadSha256});
    write(path.join(dir,'report.json'),result);return result;
}
if(require.main===module) {
    try {
        const [mode,...args]=process.argv.slice(2);
        expect(['offline','prepare','collect'].includes(mode),'mode');
        const result=mode==='collect'?collect(args[0],json(0)):prepare(args,mode==='prepare');
        console.log(JSON.stringify(result));
    } catch(e) {
        console.error(e.message.startsWith('check: ')?e.message:'Check files, case format and unused job directory. No data logged.');
        process.exitCode=1;
    }
}
