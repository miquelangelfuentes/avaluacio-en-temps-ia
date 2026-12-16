import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const axePath=require.resolve('axe-core/axe.min.js');
const pages=['index','missatges','fonaments','reptes','control','redisseny','centre','connexions','practica','informe','fonts'];
const root='http://127.0.0.1:8000/';
const browser=await chromium.launch();
const scans=[], checks=[];
await fs.mkdir('access-results',{recursive:true});
async function context(width,height,theme,reading='full'){
 const ctx=await browser.newContext({viewport:{width,height},colorScheme:theme,acceptDownloads:true});
 await ctx.addInitScript(({theme,reading})=>{if(!localStorage.getItem('avaluacio-theme'))localStorage.setItem('avaluacio-theme',theme);if(!localStorage.getItem('avaluacio-reading'))localStorage.setItem('avaluacio-reading',reading)},{theme,reading});
 return ctx;
}
for(const [width,height] of [[390,844],[1440,900]])for(const theme of ['light','dark']){
 const ctx=await context(width,height,theme),p=await ctx.newPage();
 for(const name of pages){
 await p.goto(root+name+'.html');await p.evaluate(()=>document.fonts.ready);
 if(name==='practica')await p.waitForFunction(()=>document.querySelector('#download-infografia').href.startsWith('blob:'));
 await p.addScriptTag({path:axePath});
 const a=await p.evaluate(async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}));
 const row={name,width,theme,passes:a.passes.length,violations:a.violations.map(v=>({id:v.id,impact:v.impact,tags:v.tags,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html.slice(0,250)}))})),incomplete:a.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html.slice(0,250),any:n.any.map(c=>({id:c.id,message:c.message,data:c.data}))}))}))};
 scans.push(row);console.log('AXE '+JSON.stringify(row));
 }
 await ctx.close();
}
async function check(name,fn){try{const detail=await fn();checks.push({name,ok:true,detail});}catch(e){checks.push({name,ok:false,detail:String(e).slice(0,1200)});}console.log('CHECK '+JSON.stringify(checks.at(-1)));}
const assert=(v,m)=>{if(!v)throw Error(m)};
for(const [width,height] of [[390,844],[1440,900]]){
 const ctx=await context(width,height,'light','brief'),p=await ctx.newPage();
 p.setDefaultTimeout(5000);
 const go=async name=>{await p.goto(root+name);};
 for(const name of pages){
 await check('skip-'+name+'-'+width,async()=>{
  await go(name+'.html');await p.keyboard.press('Tab');assert(await p.locator('.skip').evaluate(e=>e===document.activeElement),'skip not first focus');await p.keyboard.press('Enter');assert(await p.locator('#contingut').evaluate(e=>e===document.activeElement),'main not focused');return 'skip to main';
 });
 }
 await check('theme-'+width,async()=>{await go('index.html');await p.locator('#theme').focus();await p.keyboard.press('Space');assert(await p.locator('html').getAttribute('data-theme')==='dark','theme toggle');assert(await p.locator('#theme').getAttribute('aria-pressed')==='true','pressed');await go('fonts.html');assert(await p.locator('html').getAttribute('data-theme')==='dark','not persisted');await p.locator('#theme').focus();await p.keyboard.press('Enter');assert(await p.locator('html').getAttribute('data-theme')==='light','reset');return 'keyboard and persistence'});
 await check('filter-'+width,async()=>{await go('fonts.html');const input=p.locator('#ref-filter');await input.fill('Dawson');const n=await p.locator('.bibliography li:visible').count();assert(n>0&&n<50,'filter count');assert((await p.locator('#ref-status').innerText()).startsWith(String(n)),'status');await input.fill('zzzzzzzzzzz');assert(await p.locator('.bibliography li:visible').count()===0,'no results');await p.evaluate(()=>location.hash='ref-35');await p.waitForFunction(()=>!document.querySelector('#ref-35').hidden);assert(await input.inputValue()==='','filter not cleared');return {matches:n,reset:await p.locator('.bibliography li:visible').count()}});
 for(const name of ['reptes','control','redisseny','centre']){
 await check('reading-'+name+'-'+width,async()=>{await go(name+'.html');const ds=p.locator('details.reading-detail');const count=await ds.count();assert(count>0,'no details');await p.locator('#read-full').focus();await p.keyboard.press('Enter');assert(await p.locator('details.reading-detail[open]').count()===count,'not expanded');await p.locator('#read-brief').focus();await p.keyboard.press('Space');assert(await p.locator('details.reading-detail[open]').count()===0,'not collapsed');await ds.first().locator('summary').focus();await p.keyboard.press('Enter');assert(await ds.first().getAttribute('open')!==null,'summary not opened');return {count}});
 }
 await check('mobile-toc-'+width,async()=>{await go('practica.html');const toc=p.locator('.page-toc');if(width<896){assert(await toc.getAttribute('open')===null,'not closed initially');await toc.locator('summary').focus();await p.keyboard.press('Enter');assert(await toc.getAttribute('open')!==null,'cannot expand');}const a=toc.locator('a[href="#exemples"]');await a.focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#exemples');assert(await p.locator('#exemples').isVisible(),'target invisible');if(width<896){assert(await toc.getAttribute('open')===null,'not collapsed');const focus=await p.evaluate(()=>({tag:document.activeElement.tagName,id:document.activeElement.id,visible:document.activeElement.getClientRects().length}));assert(focus.visible>0&&focus.id==='exemples','focus lost after collapse: '+JSON.stringify(focus));}return 'local navigation'});
 await check('legacy-'+width,async()=>{await go('index.html#ref-35');await p.waitForURL('**/fonts.html#ref-35');assert(await p.locator('#ref-35').isVisible(),'missing target');return 'old hash redirect'});
 await check('print-'+width,async()=>{await go('redisseny.html');await p.locator('#read-brief').click();await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));assert(await p.locator('details.reading-detail:not([open])').count()===0,'not expanded for print');await p.emulateMedia({media:'print'});const css=await p.locator('.page-sidebar').evaluate(e=>getComputedStyle(e).display);assert(css==='none','sidebar printed');await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));assert(await p.locator('details.reading-detail[open]').count()===0,'mode not restored');return 'print state and styles'});
 await check('png-'+width,async()=>{await go('practica.html');await p.waitForFunction(()=>document.querySelector('#download-infografia').href.startsWith('blob:'));const a=p.locator('#download-infografia');await a.focus();const [d]=await Promise.all([p.waitForEvent('download'),p.keyboard.press('Enter')]);const path='access-results/infografia-'+width+'.png';await d.saveAs(path);const b=await fs.readFile(path);assert(b.subarray(0,8).toString('hex')==='89504e470d0a1a0a','not PNG');assert(b.readUInt32BE(16)===4800,'width');return {filename:d.suggestedFilename(),width:b.readUInt32BE(16),height:b.readUInt32BE(20),bytes:b.length}});
 await ctx.close();
}
await browser.close();
await fs.writeFile('access-results/results.json',JSON.stringify({scans,checks},null,2));
console.log('SUMMARY '+JSON.stringify({scans:scans.length,affected:scans.filter(x=>x.violations.length).length,violations:scans.reduce((n,x)=>n+x.violations.length,0),rules:[...new Set(scans.flatMap(x=>x.violations.map(v=>v.id)))],checks:checks.length,failed:checks.filter(x=>!x.ok)}));
