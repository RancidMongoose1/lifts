const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const st=JSON.parse(require('fs').readFileSync('/home/user/lifts/tests/t120-state.json','utf8'));st.welcomed=true;st.notips=true;
for(const touch of [false,true]){
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(s=>{if(!sessionStorage.seeded){localStorage.setItem('lifts-offline-v1',s);sessionStorage.seeded=1}},JSON.stringify(st));
await p.goto('file:///home/user/lifts/index.html');await p.waitForTimeout(400);
const n0=JSON.parse(await p.evaluate(()=>localStorage.getItem('lifts-offline-v1'))).sessions.length;
await p.click('[data-a="start"]');await p.waitForTimeout(300);await p.click('[data-a="exOpen"]');await p.waitForTimeout(300);
for(let j=0;j<3;j++){await p.click(`[data-a="tick"][data-j="${j}"]`);await p.waitForTimeout(150)}
const S=JSON.parse(await p.evaluate(()=>localStorage.getItem('lifts-offline-v1')));console.log('touch',touch,'done sets',S.live.items[0].sets.map(x=>x.done+':'+x.w+'x'+x.r).join(' '));
await p.click('[data-a="finish"]');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/rc/finish.png'});
const btns=await p.$$eval('#sh [data-a]',e=>e.map(x=>x.dataset.a+':'+x.textContent.trim().slice(0,20)));console.log(btns.join(' | '));
const f=await p.$('#sh [data-a="finish"]');if(f){await f.click();await p.waitForTimeout(300)}
const S2=JSON.parse(await p.evaluate(()=>localStorage.getItem('lifts-offline-v1')));console.log('sessions',n0,'->',S2.sessions.length,'live',!!S2.live,'errors',errs);await ctx.close()}
await b.close()})();
