// Offline by default. A device wrapper is only written on explicit request, never submitted.
// node tools/parser_diagnostics.cjs resource-parser.js cases.json [--baseline old.js] [--mcp-script new-file.js]
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');

// Shared with the optional device wrapper. Keep every value printed here independent of source text.
function compare(cases, parsers, decode) {
    const same = (a, b) => a.status === b.status && a.output === b.output &&
        a.retry === b.retry && a.error === b.error && a.status !== 'exception' && a.status !== 'invalid';
    const run = (parse, resource) => {
        let count = 0, result, notices = 0;
        try {
            parse(resource, r => { count++; result = r; return r; }, () => { notices++; });
        } catch (_) { return {status:'exception', output:'', notices}; }
        const status = count !== 1 || !result ? 'invalid' : result.error ? 'error' : result.retry ? 'retry' : 'done';
        const output = result?.content || '';
        return {status, output, notices, info:JSON.stringify(result?.info), retry:result?.retry?.user_agent, error:result?.error};
    };
    let first;
    return cases.map((resource, index) => {
        if (resource.failed) return {index, status:'download failed'};
        const current = run(parsers[0], resource);
        const text = resource.type === 'server' && !/[#&]relay=/.test(resource.link) ? decode(current.output) : current.output;
        const lines = text.split(/\r?\n/).filter(Boolean);
        const off = lines.filter(row => resource.type === 'filter'
            ? /^(?:\{#.*?#\}\s*)?-[a-z][\w-]*\s*,/i.test(row)
            : /^(?:\{#.*?#\}\s*)?\S+\s+-url\s/i.test(row)).length;
        const result = {index, status:current.status, notices:current.notices, inputChars:resource.content.length,
            outputLines:lines.length, disabled:off};
        if (first) {
            result.sameInput = first.source === resource.content;
            result.sameOutput = same(current, first.current);
        } else first = {source:resource.content, current};
        if (resource.type === 'rewrite') {
            const cached = run(parsers[0], {...resource, url:undefined, headers:undefined, info:'', user_agent:''});
            result.cacheSameOutput = same(current, cached);
        }
        if (parsers[1]) {
            const old = run(parsers[1], resource);
            result.baselineSameOutput = same(current, old);
            result.baselineSameInfo = old.info === current.info;
            result.baselineSameRetry = old.retry === current.retry;
            result.baselineSameError = old.error === current.error;
            result.noticeDelta = current.notices - old.notices;
        }
        return result;
    });
}

function offline(sources, cases, build) {
    const env = {version:'1.10.0-build' + build};
    const limits = {timeout:4000, contextCodeGeneration:{strings:false, wasm:false}};
    const parsers = sources.map(source => {
        const script = new vm.Script(source);
        return (resource, done, notify) => {
            const ctx = {$resource:structuredClone(resource), $parser:{}, $environment:env, $done:done, $notify:notify,
                console:{log(){}, warn(){}, error(){}}};
            script.runInNewContext(ctx, limits);
            return ctx.$parser;
        };
    });
    // Native extracts the three panel functions with an empty body, then runs them alone.
    // Only return fixed counters and flags. Keep the full UI and hash inside this process.
    const compiled = parsers.map(parse => {
        const api = parse({type:'rewrite',link:'',content:''}, x=>x, ()=>{});
        return new vm.Script(['hashSchema','hashToUI','uiToHash'].map(k=>'$parser.'+k+'='+api[k].toString()+';').join('\n') +
            '\nconst schema=$parser.hashSchema(), state=$parser.hashToUI(hash), values={__unknown:state.unknown};' +
            'for(const group of state.sections) for(const item of group.items) if(item.key) values[item.key]=item.value;' +
            'saved=$parser.uiToHash(values); snapshot=JSON.stringify([schema,state]);');
    });
    const report = compare(cases, parsers, s=>Buffer.from(s,'base64').toString('latin1'));
    for (const entry of report) {
        const r = cases[entry.index], pos = r.link.indexOf('#');
        const hash=pos < 0 ? '' : r.link.slice(pos+1);
        const rewrite=r.type==='rewrite';
        const bytes=Buffer.byteLength(r.content,'utf8');
        const source=build<(rewrite?991:993) ? 'unsupported' :
            r.panelSource==='missing' || !bytes ? 'missing' :
            !rewrite && bytes>1048576 ? 'over-limit' : 'available';
        const views=compiled.map(script=>{
            const ctx={$parser:{},$environment:{...env},hash,$resource:{type:r.type,link:r.link,
                tag:r.tag || '',info:'',content:source==='available'?r.content:''}};
            script.runInNewContext(ctx,limits);
            return {saved:ctx.saved,snapshot:ctx.snapshot};
        });
        const {saved,snapshot}=views[0];
        const [schema,state]=JSON.parse(snapshot);
        const items=state.sections.flatMap(s=>s.items), info=items.filter(i=>i.type==='info');
        const count=label=>{
            const match=/^(?:已识别 )?(\d+) 条$/.exec(info.find(i=>i.label===label)?.value || '');
            return match ? Number(match[1]) : null;
        };
        const server=r.type==='server';
        const estimated=rewrite ? null : count(server?'预计保留':'预计启用');
        const enabled=entry.outputLines-entry.disabled;
        entry.panel={
            source,bytes,groups:state.sections.length,infoRows:info.length,
            availableControls:schema.sections.reduce((n,g)=>n+g.items.filter(i=>i.key).length,0),
            overview:!rewrite && state.sections.some(g=>g.title===(server?'📦 订阅概览':'📦 规则集概览')),
            noSourceHint:info.some(i=>i.label==='暂无订阅原文'||i.label==='暂无分流原文'),
            localEchoHint:info.some(i=>String(i.description||'').includes('本地响应文件')),
            original:rewrite ? null : count(server?'原始节点':'原始规则'), estimated,
            previewMatches:estimated===null || entry.status!=='done' ? null : estimated===enabled,
            sameAsBaseline:views.length>1 ? snapshot===views[1].snapshot : null
        };
        entry.hashUnchanged = saved === hash;
        const link = r.link.split('#')[0] + (saved ? '#'+saved : '');
        entry.saveSameOutput = entry.hashUnchanged ? entry.status !== 'invalid' && entry.status !== 'exception'
            : compare([r, {...r,link}], [parsers[0]], x=>x)[1].sameOutput;
    }
    return report;

}

// No HTTP parser download, arbitrary resource code or forwarding to MCP. Only locally selected parser bytes.
async function device(sources, requests, compare) {
    try {
        const runners = sources.map(source => {
            const run = new Function('$resource','$environment','$done','$notify','console','$task','$prefs','atob','btoa',source);
            const quiet = {log(){},warn(){},error(){}};
            return (r,done,notify) => run({...r},$environment,done,notify,quiet);
        });
        const responses = new Map(), cases = [];
        for (const spec of requests) {
            const url = spec.link.split('#')[0], ua = spec.user_agent || '';
            const key = JSON.stringify([url,ua]);
            if (!responses.has(key)) {
                let response;
                try { response = await $task.fetch({url, headers:ua ? {'User-Agent':ua} : {}}); } catch (_) {}
                responses.set(key, response);
            }
            const res = responses.get(key);
            if (!res || !(res.statusCode >= 200 && res.statusCode < 300)) { cases.push({failed:true}); continue; }
            const headers = Object.create(null);
            for (const name of Object.keys(res.headers || {})) headers[name.toLowerCase()] = res.headers[name];
            cases.push({...spec, url, content:res.body || '', headers, info:headers['subscription-userinfo'] || ''});
        }
        console.log(JSON.stringify(compare(cases,runners,s=>atob(s))));
    } catch (_) { console.log('Parser diagnostic failed'); }
    finally { $done(); }
}

function main([script, input, ...options]) {
    if (!script || !input) throw Error();
    const sources = [fs.readFileSync(script,'utf8')];
    const {build=993, cases} = JSON.parse(fs.readFileSync(input,'utf8'));
    let output;
    while (options.length) {
        const key = options.shift(), value = options.shift();
        if (!value) throw Error();
        if (key === '--baseline' && sources.length === 1) sources.push(fs.readFileSync(value,'utf8'));
        else if (key === '--mcp-script' && !output) output = value;
        else throw Error();
    }
    if (!Array.isArray(cases) || !cases.length || cases.length > 32 || !Number.isSafeInteger(build)) throw Error();
    for (const r of cases) {
        if (typeof r.link !== 'string' || !['rewrite','server','filter'].includes(r.type) ||
            /[#&]\s*(sfilter|srename)\s*=/i.test(r.link) || /[\x00-\x1f\x7f]/.test(r.link + (r.user_agent || ''))) throw Error();
        if (!output && typeof r.content !== 'string') throw Error();
    }
    if (!output) return offline(sources,cases,build);
    const requests = cases.map(({link,type,user_agent=''}) => {
        const url = new URL(link);
        if (!/^https:\/\//i.test(link) || url.protocol !== 'https:' || url.username || url.password ||
            typeof user_agent !== 'string') throw Error();
        return {link,type,user_agent};
    });
    const wrapper = '(' + device + ')(' + JSON.stringify(sources) + ',' + JSON.stringify(requests) + ',' + compare + ');';
    const bytes = Buffer.byteLength(wrapper);
    if (bytes > 4194304) throw Error();
    new vm.Script(wrapper);
    fs.writeFileSync(output,wrapper,{mode:0o600,flag:'wx'});
    return {bytes,cases:requests.length,submitted:false};
}
if (require.main === module) {
    try { console.log(JSON.stringify(main(process.argv.slice(2)),null,2)); }
    catch (_) { console.error('Check parser path, case JSON, options and unused output path. No details logged.'); process.exitCode=1; }
}
module.exports = {main};
