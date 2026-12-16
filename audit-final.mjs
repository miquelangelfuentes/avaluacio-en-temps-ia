import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const names=['index','missatges','fonaments','reptes','control','redisseny','centre','connexions','practica','informe','fonts'];
const root='https://miquelangelfuentes.github.io/avaluacio-en-temps-ia/';
const local='http://127.0.0.1:8000/';
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
const p=await ctx.newPage();
const output={deployment:[],links:[],contrast:[],reflow:[],print:[]};
const hex=v=>{const a=v.match(/[\d.]+/g).map(Number);return a.slice(0,3)};
function luminance(a){const b=a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*b[0]+.7152*b[1]+.0722*b[2]}
function ratio(a,b){const x=luminance(hex(a)),y=luminance(hex(b));return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)}
await fs.mkdir('final-results',{recursive:true});
if(process.env.AUDIT_LOCAL_ONLY!=='1'){
for(const name of names){
 const file=name+'.html';let result={file};
 try{const response=await p.goto(root+file,{waitUntil:'domcontentloaded',timeout:15000});result.status=response.status();const remote=await response.text();const expected=await fs.readFile(file,'utf8');result.exact=remote===expected;result.title=await p.title();result.css=await p.locator('link[rel="stylesheet"]').first().getAttribute('href');}catch(e){result.error=String(e).slice(0,350)}
 output.deployment.push(result);console.log('DEPLOY '+JSON.stringify(result));
}
for(const file of ['style.css','app.js','infografia.js','favicon.svg']){
 let result={file};try{const r=await ctx.request.get(root+file,{timeout:15000});result.status=r.status();result.exact=(await r.body()).equals(await fs.readFile(file));}catch(e){result.error=String(e).slice(0,350)}output.deployment.push(result);console.log('DEPLOY '+JSON.stringify(result));
}
const urls=new Set();
for(const name of names){await p.goto(local+name+'.html');for(const u of await p.locator('a[href^="http"]').evaluateAll(es=>es.map(e=>e.getAttribute('href'))))urls.add(u)}
const unique=[...new Set([...urls].map(u=>u.split('#')[0]))];
async function link(url){let r={url};try{const res=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Mozilla/5.0 (compatible; EducationalLinkAudit/1.0)'}});r.status=res.status;r.final=res.url;r.type=res.headers.get('content-type');await res.body?.cancel()}catch(e){r.error=String(e.cause||e).slice(0,300)}return r}
for(let i=0;i<unique.length;i+=8){const rs=await Promise.all(unique.slice(i,i+8).map(link));output.links.push(...rs);for(const r of rs)console.log('LINK '+JSON.stringify(r))}
}
for(const theme of ['light','dark']){
 await p.setViewportSize({width:390,height:844});
 for(const name of names){
 await p.goto(local+name+'.html');await p.evaluate(t=>{document.documentElement.dataset.theme=t},theme);
 const r=await p.evaluate(()=>{
 const els=[...document.querySelectorAll('.module-nav a,.module-arrow,.evidence-box table caption,.evidence-box table td,.evidence-box table td a')];
 function bg(e){for(let n=e;n;n=n.parentElement){const v=getComputedStyle(n).backgroundColor;if(v!=='rgba(0, 0, 0, 0)'&&v!=='transparent')return v}return 'rgb(255,255,255)'}
 return els.map(e=>({tag:e.tagName,text:e.textContent.trim().slice(0,60),fg:getComputedStyle(e).color,bg:bg(e),size:getComputedStyle(e).fontSize,weight:getComputedStyle(e).fontWeight,visible:e.getClientRects().length>0}));
 });
 const values=r.filter(x=>x.visible).map(x=>({...x,ratio:ratio(x.fg,x.bg)}));const failures=values.filter(x=>x.ratio<4.5);const row={name,theme,count:values.length,min:Math.min(...values.map(x=>x.ratio)),failures};output.contrast.push(row);console.log('CONTRAST '+JSON.stringify(row));
 }
}
for(const width of [320,640])for(const theme of ['light','dark']){
 await p.setViewportSize({width,height:800});
 for(const name of names){
 await p.goto(local+name+'.html');await p.evaluate(t=>{document.documentElement.dataset.theme=t;document.documentElement.style.fontSize='200%'},theme);
 const r=await p.evaluate(()=>({width:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main h1,main h2,main h3,main p,main .bridge-card,main .start-here,.bar')].filter(e=>e.getClientRects().length&&!e.closest('.table-wrap')&&e.getBoundingClientRect().right>document.documentElement.clientWidth+1).map(e=>({tag:e.tagName,text:e.textContent.trim().slice(0,50)})).slice(0,12)}));if(r.scrollWidth>r.width+1){r.diagnostics=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length&&!e.closest('.module-nav,.table-wrap,.sr-only')&&e.getBoundingClientRect().right>document.documentElement.clientWidth+1).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',id:e.id,right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width),text:e.textContent.trim().slice(0,40)})).slice(0,25))};const row={name,width,theme,...r};output.reflow.push(row);console.log('REFLOW '+JSON.stringify(row));
 }
}
await p.setViewportSize({width:1440,height:900});
for(const name of ['redisseny','practica']){
 await p.goto(local+name+'.html');await p.evaluate(()=>{document.documentElement.dataset.theme='dark'});await p.emulateMedia({media:'print'});
 const pdf=await p.pdf({format:'A4',printBackground:true});await fs.writeFile('final-results/'+name+'.pdf',pdf);const row={name,bytes:pdf.length,signature:pdf.subarray(0,5).toString()};output.print.push(row);console.log('PRINT '+JSON.stringify(row));await p.emulateMedia({media:'screen'});
}
await browser.close();await fs.writeFile('final-results/results.json',JSON.stringify(output,null,2));
console.log('FINAL '+JSON.stringify({deployment:output.deployment.length,exact:output.deployment.filter(r=>r.exact).length,links:output.links.length,statuses:output.links.reduce((a,r)=>(a[r.status||'error']=(a[r.status||'error']||0)+1,a),{}),contrast:output.contrast.length,contrastFailures:output.contrast.flatMap(r=>r.failures).length,reflow:output.reflow.length,reflowFailures:output.reflow.filter(r=>r.scrollWidth>r.width+1||r.overflow.length).length,print:output.print}));
