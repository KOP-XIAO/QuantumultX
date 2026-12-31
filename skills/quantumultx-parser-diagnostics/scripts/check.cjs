#!/usr/bin/env node
'use strict';
const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const {execFileSync}=require('node:child_process');
const base=path.resolve(__dirname,'..');
const ref=path.join(base,'assets','release-5bf6185.js');
const {run,verifyRelease}=require('./run.cjs');
const assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qxdiag-check-'));
const digest=file=>require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex');
async function check(){
    if(Number(process.versions.node.split('.')[0])<18) throw Error('Node.js 18.3+ required');
    if(digest(ref)!=='81d7b5544b8e4a79ea842a87a3310a2a3054da277a5288eecb54a6e029d5a3aa' ||
       digest(path.join(base,'tools','parser_diagnostics.cjs'))!=='5871944642f191a0e84fa4d222474ea37f580bb611da97db160c5fa7311bb1bb')
        throw Error('unexpected files');
    const legacy=mode=>JSON.parse(execFileSync(process.execPath,[
        path.join(__dirname,'diagnose.cjs'),mode,base,ref,ref,
        path.join(base,'references','smoke.json'),path.join(tmp,mode)
    ],{timeout:30000,stdio:['ignore','pipe','pipe']}));
    const result=legacy('offline');
    const expected=['done/1','done/1','done/0','done/0','done/1','error/0','done/1',
        'done/2','done/1','done/1','done/2','retry/0'];
    if(result.caseCount!==expected.length || result.rows.some((r,i)=>
        r.status+'/'+r.outputLines!==expected[i] || !r.baselineSameOutput || r.noticeDelta!==0))
        throw Error('reference outputs differ');
    const task=legacy('prepare');
    if(task.submitted!==false || task.requestCount!==0 || task.fixtureCount!==7 ||
        digest(path.join(tmp,'prepare','run.js'))!==task.payloadSha256) throw Error('preparation failed');
    const file=fs.readFileSync(ref);
    const obj={path:'Scripts/resource-parser.js',type:'file',encoding:'base64',content:file.toString('base64'),
        sha:'11f20fff590f293a432b63600aa59326f0cc7dc6',size:file.length};
    const fake=async()=>Buffer.from(JSON.stringify(obj));
    assert.deepEqual(verifyRelease(await fake()).data,file);
    assert.throws(()=>verifyRelease(JSON.stringify({...obj,sha:'invalid'})));
    assert.throws(()=>verifyRelease(JSON.stringify({...obj,path:'other.js'})));
    let requests=0;
    const unavailable=async()=>{ requests++; throw Error('no network'); };
    const off=await run({offline:true,out:path.join(tmp,'off')},unavailable);
    assert.equal(off.sources.candidate,'bundled-3d913fe');
    assert.equal(requests,0);
    const local=await run({candidate:ref,baseline:ref,out:path.join(tmp,'local')},unavailable);
    assert.equal(local.sources.candidate,'explicit');
    assert.equal(requests,0);
    const fallback=await run({out:path.join(tmp,'fallback')},unavailable);
    assert.ok(fallback.sources.warning && !fallback.sameVersion && requests===1);
    const remote=await run({candidate:ref,out:path.join(tmp,'remote')},fake);
    assert.equal(remote.sources.baseline,'github-master');
    assert.equal(remote.sources.gitBlob,obj.sha);
    await assert.rejects(run({out:path.join(tmp,'bad')},async()=>Buffer.from('{}')));
    assert.ok(!fs.existsSync(path.join(tmp,'bad')));
    const cases=path.join(base,'references','panel-993.json');
    const probe=async(name,overrides={})=>{
        const out=path.join(tmp,name);
        await run({offline:true,cases,out,...overrides},unavailable);
        return JSON.parse(fs.readFileSync(path.join(out,'report.json'),'utf8'));
    };
    const {rows,review}=await probe('panels');
    assert.equal(rows.length,11);
    for(const r of rows.slice(0,3)){
        assert.equal(r.panel.overview,true);
        assert.equal(r.panel.original,2);
        assert.equal(r.panel.estimated,1);
        assert.equal(r.panel.previewMatches,true);
        assert.equal(r.panel.sameAsBaseline,false);
        assert.equal(r.saveSameOutput,true);
    }
    assert.equal(rows[2].disabled,1);
    assert.deepEqual(review.missingSource,[3,4]);
    assert.deepEqual(review.previewMismatch,[]);
    for(const i of [3,4]) {
        assert.ok(rows[i].panel.noSourceHint);
        assert.equal(rows[i].panel.estimated,null);
    }
    assert.equal(rows[5].panel.estimated,null);
    assert.equal(rows[6].panel.localEchoHint,false);
    assert.equal(rows[7].panel.localEchoHint,true);
    for(const i of [6,8]){
        assert.equal(rows[i].status,'done');
        assert.equal(rows[i].outputLines,1);
        assert.equal(rows[i].notices,0);
        assert.equal(rows[i].oldStatus,'error');
    }
    assert.equal(rows[9].status,'error');
    assert.ok(rows[10].panel.groups>0);
    const oldBuild=await probe('before993',{build:'992'});
    for(const r of oldBuild.rows.slice(0,6)){
        assert.equal(r.panel.source,'unsupported');
        assert.equal(r.panel.noSourceHint,false);
    }
    assert.equal(oldBuild.rows[6].panel.source,'available');
    const identical=await probe('same',{baseline:path.join(base,'assets','release-3d913fe.js')});
    assert.deepEqual(identical.review.panelChanged,[]);
    const limits=path.join(tmp,'sizes.json');
    const input='DOMAIN,demo.invalid,DIRECT\n# secret-fixture ';
    const full=input+'三'.repeat(Math.floor((1048576-Buffer.byteLength(input))/3));
    const one=full+'x'.repeat(1048576-Buffer.byteLength(full));
    const make=(content,type='filter')=>({link:'https://example.invalid/secret-fixture',type,content});
    fs.writeFileSync(limits,JSON.stringify({cases:[make(one),make(one+'a'),make(one+'a','rewrite')]}));
    const bounded=await probe('limits',{cases:limits});
    assert.deepEqual(bounded.rows.map(r=>r.panel.source),['available','over-limit','available']);
    assert.equal(bounded.rows[1].panel.noSourceHint,true);
    assert.deepEqual(bounded.review.overLimit,[1]);
    assert.doesNotMatch(JSON.stringify(bounded),/secret-fixture|example\.invalid/);
    assert.equal(requests,1);
    console.log('PASS 12 历史用例、11 组面板用例、UTF-8 边界、设备任务生成、版本及回退校验 · 离线完成');
}
check().catch((e)=>{
    if(process.env.QX_CHECK_TRACE) console.error(e.stack.split('\n').filter(l=>l.includes('check.cjs')).join('\n'));
    console.error('自检失败。请核对 Node.js 18.3+、完整解压的目录和临时目录写权限。');
    process.exitCode=1;
}).finally(()=>{
    fs.rmSync(tmp,{recursive:true,force:true});
});
