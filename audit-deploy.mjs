import fs from 'node:fs/promises';
const root='https://miquelangelfuentes.github.io/avaluacio-en-temps-ia/';
const paths=['index.html','missatges.html','fonaments.html','reptes.html','control.html','redisseny.html','centre.html','connexions.html','practica.html','informe.html','fonts.html','style.css','app.js','infografia.js','favicon.svg'];
const expected=await Promise.all(paths.map(p=>fs.readFile(p)));
let results=[];
for(let attempt=1;attempt<=4;attempt++){
 results=await Promise.all(paths.map(async(file,i)=>{try{const r=await fetch(root+file+'?audit=66e1775',{signal:AbortSignal.timeout(10000),cache:'no-store'});return {file,status:r.status,exact:Buffer.from(await r.arrayBuffer()).equals(expected[i])}}catch(e){return {file,error:String(e).slice(0,200)}}}));
 console.log('DEPLOY '+JSON.stringify({attempt,results}));
 if(results.every(r=>r.status===200&&r.exact))break;
 if(attempt<4)await new Promise(r=>setTimeout(r,5000));
}
console.log('SUMMARY '+JSON.stringify({files:results.length,exact:results.filter(x=>x.exact&&x.status===200).length,results}));