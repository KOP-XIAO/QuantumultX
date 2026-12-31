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
       digest(path.join(base,'tools','parser_diagnostics.cjs'))!=='1332c95a6e94b8476f3c3e4c4afa5b2b7e363faa45d531cfceba11d692863031')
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
    assert.equal(off.sources.candidate,'bundled-5bf6185');
    assert.equal(requests,0);
    const local=await run({candidate:ref,baseline:ref,out:path.join(tmp,'local')},unavailable);
    assert.equal(local.sources.candidate,'explicit');
    assert.equal(requests,0);
    const fallback=await run({out:path.join(tmp,'fallback')},unavailable);
    assert.ok(fallback.sources.warning && fallback.sameVersion && requests===1);
    const remote=await run({candidate:ref,out:path.join(tmp,'remote')},fake);
    assert.equal(remote.sources.baseline,'github-master');
    assert.equal(remote.sources.gitBlob,obj.sha);
    await assert.rejects(run({out:path.join(tmp,'bad')},async()=>Buffer.from('{}')));
    assert.ok(!fs.existsSync(path.join(tmp,'bad')));
    console.log('PASS 12/12 · 离线参考、设备任务生成、版本选择、异常回退和内容校验通过 · 未联网');
}
check().catch(()=>{
    console.error('自检失败。请核对 Node.js 18.3+、完整解压的目录和临时目录写权限。');
    process.exitCode=1;
}).finally(()=>{
    fs.rmSync(tmp,{recursive:true,force:true});
});
