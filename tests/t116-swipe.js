const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+(process.argv[3]||'/home/user/lifts/index.html'));await p.waitForTimeout(300);
await p.evaluate(()=>{if(typeof obEnd==='function'&&document.getElementById('ob')&&document.getElementById('ob').innerHTML)obEnd();sampleData();save();});await p.waitForTimeout(300);
const cdp=await p.context().newCDPSession(p);
for(const t of ['stats','ranks']){
await p.click('nav.tabs button[data-v="'+t+'"]');await p.waitForTimeout(400);
const c=await p.$('.lcar');await c.scrollIntoViewIfNeeded();
const bb=await c.boundingBox();const y=bb.y+100;
await p.evaluate(()=>{window._h=[];const c=document.querySelector('.lcar');const f=()=>{_h.push([c.offsetHeight,Math.round(c.scrollLeft)]);if(_h.length<90)requestAnimationFrame(f)};requestAnimationFrame(f)});
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:300,y}]});
for(let i=1;i<=6;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:300-i*25,y}]});await p.waitForTimeout(16)}
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
await p.waitForTimeout(1500);
const h=await p.evaluate(()=>_h);console.log(t,JSON.stringify(h.filter((x,i)=>i%4==0)));
console.log('final',await p.evaluate(()=>{const c=document.querySelector('.lcar');return [c.offsetHeight,[...c.children].map(x=>x.offsetHeight),c.scrollLeft]}));
await p.screenshot({path:'/tmp/t/sw-'+t+'.png'});
}
console.log(errs);await b.close()})();
