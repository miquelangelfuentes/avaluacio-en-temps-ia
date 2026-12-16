"use strict";
const $=id=>document.getElementById(id);
const theme=$("theme");function setTheme(dark,save=false){const value=dark?"dark":"light";document.documentElement.dataset.theme=value;theme.setAttribute("aria-pressed",String(dark));if(save)try{localStorage.setItem("avaluacio-theme",value)}catch(e){}}setTheme(document.documentElement.dataset.theme==="dark");theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme!=="dark",true));
const input=$("ref-filter"),entries=Array.from(document.querySelectorAll(".bibliography li")),norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function filter(){if(!input)return;let n=0;const q=norm(input.value.trim());entries.forEach(e=>{const show=!q||norm(e.textContent).includes(q);e.hidden=!show;if(show)n++});$("ref-status").textContent=n+(n===1?" referència":" referències");}
if(input)input.addEventListener("input",filter);
const readingDetails=Array.from(document.querySelectorAll("details.reading-detail")),briefButton=$("read-brief"),fullButton=$("read-full");
function syncMode(){if(!briefButton)return;briefButton.setAttribute("aria-pressed",String(readingDetails.every(d=>!d.open)));fullButton.setAttribute("aria-pressed",String(readingDetails.every(d=>d.open)));}
function setMode(full){readingDetails.forEach(d=>d.open=full);syncMode();if($("reading-status"))$("reading-status").textContent=full?"Text complet activat.":"Vista resumida activada.";try{localStorage.setItem("avaluacio-reading",full?"full":"brief")}catch(e){}}
if(briefButton){$("reading-toolbar").hidden=false;let pref="brief";try{pref=localStorage.getItem("avaluacio-reading")||"brief"}catch(e){};readingDetails.forEach(d=>{d.open=pref==="full";d.addEventListener("toggle",syncMode)});briefButton.addEventListener("click",()=>setMode(false));fullButton.addEventListener("click",()=>setMode(true));syncMode();}
const oldLinks={"inici":"index.html","missatges":"missatges.html","introduccio":"fonaments.html","conceptes-lectura":"fonaments.html","reptes":"reptes.html","producte":"reptes.html","formativa":"reptes.html","integritat":"reptes.html","frau":"reptes.html","deteccio":"reptes.html","moduls":"reptes.html","control":"control.html","principis":"redisseny.html","objectius":"redisseny.html","formats":"redisseny.html","coordinacio":"redisseny.html","seleccio":"redisseny.html","responsable":"redisseny.html","normes":"redisseny.html","responsabilitat":"redisseny.html","centre":"centre.html","verificacio":"centre.html","suport":"centre.html","flexibilitat":"centre.html","participacio":"centre.html","sanmarti":"connexions.html","conn-finalitats":"connexions.html","conn-autonomia":"connexions.html","conn-criteris":"connexions.html","conn-evidencies":"connexions.html","conn-retroaccio":"connexions.html","conn-inclusio":"connexions.html","conn-equip":"connexions.html","fonts-complementaries":"connexions.html","informe":"informe.html","credits":"informe.html","fonts":"fonts.html","ref-filter":"fonts.html","ref-status":"fonts.html","ref-21":"fonts.html","ref-3":"fonts.html","ref-2":"fonts.html","ref-39":"fonts.html","ref-38":"fonts.html","ref-17":"fonts.html","ref-14":"fonts.html","ref-33":"fonts.html","ref-46":"fonts.html","ref-12":"fonts.html","ref-5":"fonts.html","ref-28":"fonts.html","ref-44":"fonts.html","ref-35":"fonts.html","ref-48":"fonts.html","ref-23":"fonts.html","ref-11":"fonts.html","ref-10":"fonts.html","ref-37":"fonts.html","ref-20":"fonts.html","ref-15":"fonts.html","ref-32":"fonts.html","ref-9":"fonts.html","ref-30":"fonts.html","ref-13":"fonts.html","ref-22":"fonts.html","ref-19":"fonts.html","ref-8":"fonts.html","ref-42":"fonts.html","ref-49":"fonts.html","ref-50":"fonts.html","ref-25":"fonts.html","ref-41":"fonts.html","ref-6":"fonts.html","ref-1":"fonts.html","ref-24":"fonts.html","ref-45":"fonts.html","ref-43":"fonts.html","ref-4":"fonts.html","ref-26":"fonts.html","ref-31":"fonts.html","ref-47":"fonts.html","ref-7":"fonts.html","ref-36":"fonts.html","ref-16":"fonts.html","ref-18":"fonts.html","ref-34":"fonts.html","ref-40":"fonts.html","ref-29":"fonts.html","ref-27":"fonts.html","control-autonomia":"control.html","control-accessibilitat":"control.html","control-deteccio":"control.html","control-recursos":"control.html","conn-practica":"connexions.html","conn-tr":"connexions.html","font-reforc":"connexions.html","font-tr":"connexions.html","reflexio":"practica.html","miratges":"practica.html","enfocaments":"practica.html","infografia":"practica.html","enfocament-1":"practica.html","enfocament-2":"practica.html","enfocament-3":"practica.html","enfocament-4":"practica.html","enfocament-5":"practica.html","enfocament-6":"practica.html","enfocament-7":"practica.html","lectura-critica":"practica.html","decisions":"practica.html","metacognicio":"practica.html","exemples":"practica.html","limitacions":"practica.html","equip":"practica.html","fonts-practica":"practica.html","font-austin":"practica.html","font-austin-opinio":"practica.html","font-ocde":"practica.html","font-vies":"practica.html","font-aias":"practica.html","font-corbin":"practica.html","font-judici":"practica.html","font-unblooms":"practica.html","font-proces":"practica.html","font-validesa":"practica.html","font-teqsa":"practica.html","font-vies-2024":"practica.html","font-curtis":"practica.html","font-twins":"practica.html","font-tai":"practica.html","font-protocol":"practica.html","font-bloom":"practica.html","font-fan":"practica.html","font-gonsalves":"practica.html","font-dawson-2026":"practica.html"};
function revealTarget(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch(e){return}if(!id)return;const el=$(id);if(!el){const target=oldLinks[id];if(target&&document.body.dataset.page==="index.html"&&target!=="index.html")location.replace(target+"#"+encodeURIComponent(id));return;}if(el.hidden&&input){input.value="";filter()}let p=el.parentElement;while(p){if(p.tagName==="DETAILS")p.open=true;p=p.parentElement;}syncMode();}
window.addEventListener("hashchange",revealTarget);document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(a){const el=$(a.hash.slice(1));if(el){if(el.hidden&&input){input.value="";filter()}let p=el.parentElement;while(p){if(p.tagName==="DETAILS")p.open=true;p=p.parentElement;}}}});revealTarget();
let printState=[];window.addEventListener("beforeprint",()=>{printState=readingDetails.map(d=>d.open);readingDetails.forEach(d=>d.open=true)});window.addEventListener("afterprint",()=>{readingDetails.forEach((d,i)=>d.open=printState[i]);syncMode()});
// Manté visible l’apartat actiu quan el menú necessita desplaçament horitzontal.
const moduleNav=document.querySelector(".module-nav"),activeModule=moduleNav?.querySelector('[aria-current="page"]');
function keepActiveModuleVisible(){if(!moduleNav||!activeModule)return;const navRect=moduleNav.getBoundingClientRect(),itemRect=activeModule.getBoundingClientRect();if(itemRect.right>navRect.right-8)moduleNav.scrollLeft+=itemRect.right-navRect.right+16;else if(itemRect.left<navRect.left+8)moduleNav.scrollLeft-=navRect.left-itemRect.left+16;}keepActiveModuleVisible();window.addEventListener("resize",keepActiveModuleVisible);

/* Índex local: plegat inicial en pantalles estretes i seguiment de la secció visible. */
const pageToc=document.querySelector(".page-toc");
if(pageToc){
 const tocLinks=Array.from(pageToc.querySelectorAll('a[href^="#"]'));
 const targets=tocLinks.map(a=>$(a.hash.slice(1)));
 const compact=window.matchMedia("(max-width:56rem)");
 function syncTocLayout(){pageToc.open=!compact.matches;}
 syncTocLayout();compact.addEventListener("change",syncTocLayout);
 let scheduled=false;
 function highlightToc(){
  let current=0;const threshold=Math.min(180,window.innerHeight*.28);
  targets.forEach((el,i)=>{if(el&&el.getBoundingClientRect().top<=threshold)current=i});
  if(window.scrollY>0&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current=tocLinks.length-1;
  tocLinks.forEach((a,i)=>{if(i===current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
  scheduled=false;
 }
 function queueToc(){if(!scheduled){scheduled=true;requestAnimationFrame(highlightToc)}}
 window.addEventListener("scroll",queueToc,{passive:true});window.addEventListener("resize",queueToc);window.addEventListener("hashchange",queueToc);
 pageToc.addEventListener("click",e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!compact.matches||!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  const target=$(link.hash.slice(1));if(!target)return;
  e.preventDefault();pageToc.open=false;
  if(!target.hasAttribute("tabindex"))target.setAttribute("tabindex","-1");
  location.hash=link.hash;
  target.focus({preventScroll:true});target.scrollIntoView({block:"start"});queueToc();
 });
 highlightToc();
}
