const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(sessionStorage.p){localStorage.setItem('lifts-offline-v1',sessionStorage.p);delete sessionStorage.p}});
const key='lifts-offline-v1',get=async()=>JSON.parse(await p.evaluate(k=>localStorage.getItem(k),key));
await p.goto('file:///home/user/lifts/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>{sessionStorage.p=JSON.stringify({sessions:[{id:"x",date:"2026-12-01",name:"Real",start:0,end:1,items:[{ex:"bench",sets:[{w:60,r:5}]}]}]})});await p.reload();await p.waitForTimeout(300);
const go=async s=>{await p.click(s);await p.waitForTimeout(120)};
const openData=async()=>{await go('[data-a="tab"][data-v="today"]');await go('[data-a="tab"][data-v="settings"]');await go('[data-a="sset"][data-v="data"]')};
await openData();console.log('real sessions',(await get()).sessions.length);
await go('[data-a="rsample"]');console.log('1st tap label:',await p.textContent('[data-a="rsample"]'),'sessions',(await get()).sessions.length);
await go('[data-a="rsample"]');console.log('2nd tap smp',(await get()).smp);
await p.screenshot({path:'/tmp/t/data.png'});
const seen=new Set(),streaks=[];
for(let i=0;i<30;i++){if(i){await openData();await go('[data-a="rsample"]')}
 const S=await get();seen.add(S.workouts.map(w=>w.name).join('/'));
 if(i<5)console.log((await p.$$eval('p.cap',e=>e.map(x=>x.textContent).find(x=>x.startsWith('Made')))));
 for(const tb of ['today','routine','workouts','stats','ranks']){const el=await p.$(`[data-a="tab"][data-v="${tb}"]`);if(el){await el.click();await p.waitForTimeout(60)}}
 streaks.push((await p.evaluate(()=>streakInfo())).cur);
 // open a stats movement page
 await go('[data-a="tab"][data-v="stats"]');const m=await p.$('.box [data-a]:not([data-a="tab"])');}
console.log('distinct splits',seen.size,'streaks',streaks.join(','));
await go('[data-a="tab"][data-v="today"]');await p.screenshot({path:'/tmp/t/today.png'});
await go('[data-a="tab"][data-v="stats"]');await p.screenshot({path:'/tmp/t/stats.png',fullPage:true});
await go('[data-a="tab"][data-v="ranks"]');await p.screenshot({path:'/tmp/t/ranks.png'});
// a real finish clears smp
console.log('errors',errs);await b.close()})();
