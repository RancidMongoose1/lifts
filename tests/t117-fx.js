const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const scheme of ['light','dark']){const p=await b.newPage({viewport:{width:390,height:844},colorScheme:scheme});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/lifts/index.html');await p.waitForTimeout(300);
await p.evaluate(()=>{S=load();sampleData();save();render()});await p.reload();await p.waitForTimeout(300);
for(const tb of ['today','routine','workouts','stats','ranks']){await p.click(`[data-a="tab"][data-v="${tb}"]`);await p.waitForTimeout(2500);
 console.log(scheme,tb,'fx',await p.evaluate(()=>document.documentElement.classList.contains('fx')));await p.screenshot({path:`/tmp/t/${scheme}-${tb}.png`})}
// stats subpage
await p.click('[data-a="tab"][data-v="stats"]');await p.waitForTimeout(200);
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.a='pex';b.dataset.v=JSON.parse(localStorage.getItem('lifts-offline-v1')).sessions[0].items[0].ex;document.getElementById('app').append(b);b.click()});await p.waitForTimeout(300);
console.log(scheme,'stats-ex fx',await p.evaluate(()=>document.documentElement.classList.contains('fx')),await p.evaluate(()=>document.querySelector('#app h1')?.textContent));
await p.click('[data-a="tab"][data-v="today"]');await p.click('[data-a="tab"][data-v="settings"]');await p.waitForTimeout(200);console.log(scheme,'settings fx',await p.evaluate(()=>document.documentElement.classList.contains('fx')));
await p.click('[data-a="tab"][data-v="today"]');await p.click('[data-a="tab"][data-v="workouts"]');await p.click('[data-a="newWk"]');await p.waitForTimeout(300);console.log(scheme,'planner fx',await p.evaluate(()=>document.documentElement.classList.contains('fx')),await p.evaluate(()=>!!document.querySelector('#sh .ov.full')));
// frame cost
await p.keyboard.press('Escape');await p.waitForTimeout(200);await p.click('[data-a="tab"][data-v="today"]');await p.waitForTimeout(500);
const ms=await p.evaluate(()=>new Promise(r=>{const o=CanvasRenderingContext2D.prototype.stroke;let tot=0,c=0;const t0=performance.now();let f=0;const l=()=>{f++;if(performance.now()-t0<3000)requestAnimationFrame(l);else r(f)};requestAnimationFrame(l)}));
console.log(scheme,'rAF frames in 3s',ms,'errors',errs);await p.close()}
await b.close()})();
