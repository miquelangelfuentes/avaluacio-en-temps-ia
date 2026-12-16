import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const pages=['index','missatges','fonaments','reptes','control','redisseny','centre','connexions','practica','informe','fonts'];
const sizes=[[320,700],[390,844],[768,1024],[1024,768],[1440,900],[1723,1000]];
const browser=await chromium.launch({headless:true});
const results=[];
await fs.mkdir('browser-results',{recursive:true});
for(const [width,height] of sizes){
 for(const theme of ['light','dark']){
  const context=await browser.newContext({viewport:{width,height},colorScheme:theme,deviceScaleFactor:1});
  await context.addInitScript(({theme})=>{localStorage.setItem('avaluacio-theme',theme);localStorage.setItem('avaluacio-reading','full')},{theme});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1:8000'))errors.push(r.status()+' '+r.url())});
  for(const name of pages){
   errors.length=0;
   await page.goto('http://127.0.0.1:8000/'+name+'.html',{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   const report=await page.evaluate(()=>{
    const rect=e=>e.getBoundingClientRect();
    const w=document.documentElement.clientWidth;
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
    const overflow=[...document.querySelectorAll('main h1,main h2,main h3,main p,main .card,main .start-here,main .table-wrap,main .compare,main .hero-graphic,main .flow,main .bibliography,main .bridge-card,.bar,.page-sidebar,.module-grid')].filter(e=>visible(e)&&!e.closest('.table-wrap table')&&(rect(e).right>w+1||rect(e).left< -1)).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.trim().slice(0,55),left:Math.round(rect(e).left),right:Math.round(rect(e).right)}));
    const nav=document.querySelector('.module-nav'),active=nav?.querySelector('[aria-current="page"]'),toc=document.querySelector('.page-toc'),side=document.querySelector('.page-sidebar'),table=document.querySelector('.approach-table'),wrap=document.querySelector('.approach-table-wrap');
    const t=table?{display:getComputedStyle(table).display,width:Math.round(rect(wrap).width),rows:table.tBodies[0].rows.length+[...table.tBodies].slice(1).reduce((n,b)=>n+b.rows.length,0),labels:[...table.querySelectorAll('.approach-mobile-label')].filter(e=>getComputedStyle(e).display!=='none').length}:null;
    const textWidth=Math.round(rect(document.querySelector('main .bodycopy')||document.querySelector('main .wrap')).width);
    return {theme:document.documentElement.dataset.theme,viewport:w,scrollWidth:document.documentElement.scrollWidth,overflow,activeVisible:!!active&&rect(active).left>=rect(nav).left-1&&rect(active).right<=rect(nav).right+1,toc:toc?{open:toc.open,position:getComputedStyle(side).position}:null,table:t,textWidth,bodyColor:getComputedStyle(document.body).color,bodyBg:getComputedStyle(document.body).backgroundColor};
   });
   const issues=[...errors];
   if(report.scrollWidth>report.viewport+1)issues.push('document-overflow');
   if(report.overflow.length)issues.push('element-overflow');
   if(!report.activeVisible)issues.push('active-nav-clipped');
   if(report.theme!==theme)issues.push('theme-mismatch');
   if(report.toc&&(report.toc.open!==(width>896)||report.toc.position!==(width>896?'sticky':'static')))issues.push('toc-layout');
   if(report.table&&(report.table.rows!==7||report.table.display!==(report.table.width<=864?'block':'table')))issues.push('table-layout');
   const row={page:name,width,height,theme,...report,issues};
   results.push(row);
   console.log('VIEW '+JSON.stringify(row));
   if([390,1440].includes(width))await page.screenshot({path:'browser-results/'+name+'-'+width+'-'+theme+'.png'});
  }
  await context.close();
 }
}
await browser.close();
await fs.writeFile('browser-results/results.json',JSON.stringify(results,null,2));
console.log('SUMMARY '+JSON.stringify({views:results.length,issues:results.filter(x=>x.issues.length).length,byIssue:results.flatMap(x=>x.issues).reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{})}));
