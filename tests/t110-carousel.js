const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+(process.argv[2]||'/home/user/lifts/index.html'));await p.waitForTimeout(300);
await p.evaluate(()=>{sampleData();if(typeof obEnd==="function")obEnd();save();});
for(const t of ['stats','ranks']){
await p.click('nav.tabs button[data-v="'+t+'"]');await p.waitForTimeout(300);
const info=await p.evaluate(()=>[...document.querySelectorAll('.car.lcar')].map(c=>({h:c.offsetHeight,cards:[...c.children].map(x=>x.offsetHeight),btn:[...c.querySelectorAll('.lmore')].map(x=>x.textContent)})));
await p.screenshot({path:'/tmp/t/pre-'+t+'.png'});console.log(t,JSON.stringify(info));
const btn=await p.$('.lcar .lmore');
if(btn){await p.evaluate(()=>{const c=document.querySelector('.lcar');c.scrollLeft=c.children[1].offsetLeft-20});await p.waitForTimeout(400);
 await btn.scrollIntoViewIfNeeded();await btn.tap().catch(e=>console.log('tap err',e.message.slice(0,200)));await p.waitForTimeout(400);
 console.log('after',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.car.lcar')].map(c=>({h:c.offsetHeight,cards:[...c.children].map(x=>x.offsetHeight),btn:[...c.querySelectorAll('.lmore')].map(x=>x.textContent)})))));
 await p.screenshot({path:`/tmp/t/${t}.png`,fullPage:true});}
}
console.log('errs',errs);await b.close()})();
