import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {sample,tick,forecast,apply,cost} from './model.mjs';
import {prepare,assist} from './bridge.mjs';
import {build} from './server.mjs';

const day='2026-12-23';
test('rising observations create one review and flat observations have no projection',()=>{
  const s=sample(day),a=s.assets[1];
  assert.equal(forecast(a),'2026-12-25');
  tick(s,day);tick(s,day);
  assert.equal(s.jobs.filter(j=>j.kind==='Trend').length,1);
  a.readings[2].value=5;
  assert.equal(forecast(a),null);
  a.readings[2].value=10;
  assert.equal(forecast(a),day);
});
test('issuing, closing and repeating PM',()=>{
  const s=sample(day),j=s.jobs[0];
  const change=p=>apply(s,{job:j.id,...p},'tech',day);
  const issue={action:'issue',part:'BR-6205',qty:2};
  change(issue);assert.throws(()=>change(issue));assert.equal(s.parts[0].qty,1);
  change({action:'update',status:'Complete',note:'Recorded inspection',minutes:35,labor:3000,tech:'Pat',ref:''});
  assert.equal(cost(j),6700);
  assert.equal(s.assets[0].next,'2027-01-22');
  assert.throws(()=>change({...issue,qty:1}));
  tick(s,'2027-01-16');
  assert.equal(s.jobs.filter(x=>x.asset===j.asset && !x.done).length,1);
});
test('inventory limits and low stock draft',()=>{
  const s=sample(day),p={part:'BR-6205',app:'purchasing'};
  prepare(s,p,'Pat');
  assert.throws(()=>prepare(s,p,'Pat'));
  apply(s,{...p,action:'receive',ref:'RC-1040',qty:5},'Pat',day);
  assert.throws(()=>apply(s,{...p,action:'receive',ref:'rc-1040',qty:5},'Pat',day));
  assert.equal(s.parts[0].qty,8);
  assert.throws(()=>prepare(s,p,'Pat'));
  assert.throws(()=>apply(s,{action:'receive',part:p.part,qty:-1,ref:'x'},'Pat',day));
});
test('local model request stays on loopback and uses only selected asset',async t=>{
  t.mock.method(globalThis,'fetch',async(url,opts)=>{
    assert.equal(url,'http://127.0.0.1:11434/api/generate');
    assert.equal(opts.redirect,'error');
    assert.ok(!opts.body.includes('Air compressor'));
    return Response.json({response:'Review history'});
  });
  assert.equal(await assist('qwen3:8b',sample(day),{asset:'HP-01',symptoms:'Noise'}),'Review history');
});
async function start(server) {
  server.listen(0,'127.0.0.1');await once(server,'listening');
  return 'http://127.0.0.1:'+server.address().port;
}
const close=server=>new Promise(resolve=>server.close(resolve));
test('login, origin, stale changes, persistence, QR, site binding',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'maint-db-'));
  const password=randomUUID(),env={CMMS_HOME:dir,CMMS_USERS:JSON.stringify({pat:password}),WF_SITE:'one',WF_LOGIN:'desk'};
  let server=build(env),base=await start(server),cookie='';
  t.after(async()=>{await close(server);rmSync(dir,{recursive:true,force:true});});
  const api=(path,p,origin=base)=>fetch(base+'/'+path,{method:p?'POST':'GET',
    headers:{cookie,origin,'content-type':'application/json'},body:JSON.stringify(p)});
  const login=async()=>{
    const r=await api('login',{user:'pat',password});
    assert.equal(r.status,200);cookie=r.headers.get('set-cookie').split(';')[0];
  };
  assert.equal((await api('state')).status,401);
  await login();
  const {rev}=await (await api('state')).json();
  const p={action:'asset',rev,id:'AX1',name:'Pump',zone:'West',x:10,y:15,limit:5,interval:20,next:day,plan:'Inspect'};
  assert.equal((await api('change',p,'https://other.invalid')).status,403);
  assert.equal((await api('change',p)).status,200);
  assert.equal((await api('change',p)).status,400);
  assert.match(await (await api('qr/AX1')).text(),/<svg.*<path/);
  await close(server);
  server=build(env);base=await start(server);
  await login();
  assert.equal((await (await api('state')).json()).assets[0].name,'Pump');
  await api('logout',{});
  assert.equal((await api('state')).status,401);
  assert.throws(()=>build({...env,WF_SITE:'two'}),/Restore/);
});
test('demo routes render with escaped work titles and no outbound task sending',async t=>{
  const server=build({},true),base=await start(server);
  t.after(()=>close(server));
  const state=await (await fetch(base+'/state')).json();
  state.jobs[0].title='<input>';
  const js=await (await fetch(base+'/app.js')).text();
  const nodes={};
  const context={window:{scrollTo(){}},document:{querySelector:k=>nodes[k]??={}},location:{hash:''},
    fetch:async()=>Response.json(state)};
  runInNewContext(js,context);await new Promise(resolve=>setImmediate(resolve));
  assert.match(nodes.main.innerHTML,/&lt;input&gt;/);
  for(const hash of ['#orders','#asset/HP-01','#assets','#job/WO-0001','#parts','#history','#suite']) {
    context.location.hash=hash;context.window.onhashchange();
    assert.match(nodes.main.innerHTML,/<h1>/);
  }
  assert.doesNotMatch(nodes.main.innerHTML,/Send to Workflow/);
});
