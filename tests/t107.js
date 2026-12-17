const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.addInitScript(()=>{if(sessionStorage.p){localStorage.setItem('lifts-offline-v1',sessionStorage.p);delete sessionStorage.p}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const url='file://'+path.resolve('/home/user/lifts/index.html');
const kf=d=>d.toISOString().slice(0,10);const ad=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()+n);return kf(d)};
async function run(mod){await p.goto(url);await p.evaluate(m=>{const S=JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>{try{return JSON.parse(localStorage.getItem(k)).workouts}catch(e){}}))||"null");},mod);}
// build state directly
async function st(fn){await p.goto(url);await p.waitForTimeout(300);const key="lifts-offline-v1";
 await p.evaluate(([key,fn,days])=>{const S=JSON.parse(localStorage.getItem(key)||"{}");eval(fn)(S,days);sessionStorage.p=JSON.stringify(S)},[key,fn.toString(),[...Array(15)].map((_,i)=>ad(i-14))]);
 await p.reload();await p.waitForTimeout(300);return p.evaluate(()=>streakInfo())}
const base=`(S,D)=>{S.workouts=[{id:"a",name:"Legs",ex:[],days:[]}];S.created=D[0];S.over={};
 const days={};[0,1,2,3,4,5,6].forEach(x=>days[x]="a");
 S.routines=[{id:"r",name:"R",days,len:7,mode:"week"}];S.activeRoutine="r";S.routineLog=[{from:"0000-00-00",days,len:7,mode:"week"}];
 S.sessions=D.slice(0,14).map((d,i)=>({id:"s"+i,date:d,name:"Legs",start:0,end:1,ex:[]}));`;
let r;
r=await st(eval(base+`}`));console.log('all done',r);
r=await st(eval(base+`S.sessions.splice(10,1)}`));console.log('missed routine day (expect break)',r);
r=await st(eval(base+`S.sessions.splice(10,1);S.routineLog[0].days={};S.routines[0].days={};S.over[D[10]]="a"}`));console.log('skipped one-off added workout (expect no break)',r);
r=await st(eval(base+`S.sessions.splice(10,1);S.routineLog.push({from:D[10],days:{...S.routineLog[0].days},len:7,mode:"week"})}`));console.log('routine changed that day (expect no break)',r);
r=await st(eval(base+`S.sessions.splice(3,1);S.routineLog=[{from:D[8],days:S.routineLog[0].days,len:7,mode:"week"}]}`));console.log('miss before first routine (expect no break)',r);
console.log('errors',errs);await b.close()})();
