// Welcome + tour (lifts-v114). Run: node tests/t114.js [outdir]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const out=process.argv[2]||'/tmp';const b=await chromium.launch();
 for(const scheme of ['light','dark']){
 const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const url='file://'+path.resolve(__dirname,'../index.html');await p.goto(url);await p.waitForTimeout(400);
 const ok=(n,v)=>console.log((v?'PASS ':'FAIL ')+scheme+' '+n);const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:`${out}/${scheme}-${n}.png`})};
 ok('welcome shows on empty first open',await p.isVisible('#ob .obw'));await shot('1-hello');
 await p.click('[data-a="obstep"]');await p.fill('#obnick','George');await p.click('#ob [data-a="units"][data-v="lb"]');
 ok('nick kept after units change',await p.inputValue('#obnick')==='George');await shot('2-about');
 await p.click('#ob [data-a="obstep"][data-v="1"]');await p.fill('#obw','12');await p.click('[data-a="obbody"]');
 ok('bad weight rejected',(await p.textContent('#obbe')).includes('look right'));
 await p.fill('#obw','176');await p.fill('#obht','182');await shot('3-body');await p.click('[data-a="obbody"]');
 const S=await p.evaluate(()=>JSON.parse(localStorage.getItem('lifts-offline-v1')));
 ok('body saved',S.body.h==='182'&&Math.abs(S.body.w[0].kg-176/2.20462)<.01&&S.units==='lb'&&S.nick==='George');
 await shot('4-start');await p.click('[data-a="obtour"]');
 for(let i=0;i<7;i++){await shot('5-tour-'+(i+1));if(i<6)await p.click('#ob [data-a="obstep"][data-v="1"]')}
 await p.click('#ob [data-a="obclose"]');ok('tour closed',!(await p.isVisible('#ob .obw')));
 ok('welcomed stored',await p.evaluate(()=>JSON.parse(localStorage.getItem('lifts-offline-v1')).welcomed===true));
 await p.reload();await p.waitForTimeout(300);ok('welcome not shown again',!(await p.isVisible('#ob .obw')));
 ok('today hint',await p.isVisible('.thint'));await shot('6-today-hint');await p.click('.thint button');ok('hint dismissed',!(await p.isVisible('.thint')));
 await p.click('nav [data-v="workouts"]');ok('workouts hint',await p.isVisible('.thint'));
 await p.click('[data-a="tab"][data-v="today"]').catch(()=>{});await p.click('.gear');await p.click('[data-a="sset"][data-v="help"]');await shot('7-help');
 await p.click('[data-a="help"][data-v="w"]');await p.click('[data-a="obstep"]');await p.click('#ob [data-a="obstep"][data-v="1"]');await p.click('[data-a="obbody"]');
 ok('replay keeps body',await p.evaluate(()=>JSON.parse(localStorage.getItem('lifts-offline-v1')).body.w.length===1));
 await p.click('[data-a="obsample"]');const S2=await p.evaluate(()=>JSON.parse(localStorage.getItem('lifts-offline-v1')));
 ok('sample keeps profile',S2.nick==='George'&&S2.units==='lb'&&S2.body.h==='182'&&S2.workouts.length>0&&S2.body.w.some(x=>Math.abs(x.kg-176/2.20462)<.01));
 await p.reload();await p.waitForTimeout(300);ok('no welcome with data',!(await p.isVisible('#ob .obw')));
 // existing user with data never sees welcome
 ok('errors none',errs.length===0);if(errs.length)console.log(errs);await c.close()}
 await b.close()})();
