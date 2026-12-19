const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const th of ['light','dark']){
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{if(sessionStorage.p){localStorage.setItem('lifts-offline-v1',sessionStorage.p);delete sessionStorage.p}});
const get=async()=>JSON.parse(await p.evaluate(()=>localStorage.getItem('lifts-offline-v1')));
await p.goto('file:///home/user/lifts/index.html');await p.waitForTimeout(300);
// old settings: legacy look + legacy figure + undo off + fill weight only + metronome
await p.evaluate(th=>{sessionStorage.p=JSON.stringify({theme:th,uiv:"legacy",figv:"legacy",undo:{ex:false,set:false,sub:false},fill:{w:true,r:false},met:{on:true,lead:3,def:[3,0,1,0]},sessions:[],welcomed:true})},th);await p.reload();await p.waitForTimeout(300);
const go=async s=>{await p.click(s);await p.waitForTimeout(150)};
await go('[data-a="tab"][data-v="settings"]');await p.screenshot({path:`/tmp/t/s-menu-${th}.png`});
const menu=await p.$$eval('.li b',e=>e.map(x=>x.textContent));console.log(th,'menu',menu.join(' | '));
for(const k of ['you','wk','acc','data']){await go(`[data-a="sset"][data-v="${k}"]`);await p.screenshot({path:`/tmp/t/s-${k}-${th}.png`,fullPage:true});console.log(' ',k,(await p.$$eval('h2',e=>e.map(x=>x.textContent))).join(', '));await go('[data-a="sset"][data-v=""]')}
await go('[data-a="sset"][data-v="wk"]');await go('[data-a="fillset"][data-v="b"]');let S=await get();console.log(' fill after Start blank',JSON.stringify(S.fill),'undo',JSON.stringify(S.undo),'uiv',S.uiv,'figv',S.figv,'met' in S);
console.log(' html legacy class',await p.evaluate(()=>document.documentElement.classList.contains('uil')));
await go('[data-a="tab"][data-v="today"]');await go('[data-a="tab"][data-v="ranks"]');await p.screenshot({path:`/tmp/t/ranks-${th}.png`});
console.log(' errors',errs);await p.close()}
await b.close()})();
