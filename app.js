"use strict";
const $=id=>document.getElementById(id);
const theme=$("theme");function setTheme(dark,save=false){const value=dark?"dark":"light";document.documentElement.dataset.theme=value;if(save)try{localStorage.setItem("avaluacio-theme",value)}catch(e){}}setTheme(document.documentElement.dataset.theme==="dark");theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme!=="dark",true));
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


// Cerca global
;(() => {
  const main = document.querySelector('main');
  if (!main) return;
  const host = document.createElement('div');
  const menu = document.querySelector('header .controls-group, header nav');
  if (!menu) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.className = 'search-toggle';
  // Lucide Search — https://lucide.dev/icons/search
  trigger.innerHTML = '<svg class="lucide lucide-search" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>Cercar';
  const actions = document.createElement('div');
  actions.className = 'menu-actions';
  theme.before(actions);
  actions.append(trigger,theme);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    @media print { :host {display:none!important} }
    dialog{margin:10vh auto auto;border:0;border-radius:1rem;padding:1rem;width:min(38rem,calc(100vw - 3.5rem));color:CanvasText;background:Canvas;color-scheme:light dark;box-shadow:0 12px 50px #0003}
    dialog::backdrop{background:#10203066}
    form{display:flex;align-items:center;border:1px solid currentColor;border-radius:.75rem;padding:0 .9rem;gap:.7rem}
    input,button{background:transparent;color:inherit;font:inherit;border:none;min-height:46px}
    input{flex:1;min-width:0;width:100%;font-size:1rem}
    input::placeholder{color:inherit;opacity:.8}
    button{cursor:pointer}form:focus-within{outline:2px solid currentColor;outline-offset:2px}
    input:focus{outline:none}
    section{max-height:50vh;overflow:auto}
    a,button.result{display:block;text-align:left;width:100%;box-sizing:border-box;color:inherit;text-decoration:none;padding:.75rem;border-bottom:1px solid #8886}
    :is(a,button):hover strong{text-decoration:underline}
    small{display:block;overflow-wrap:anywhere;line-height:1.5}
    output:not(:empty){display:block;padding:.6rem;font-size:.9rem}
  </style><dialog aria-label="Cercar"><form role="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
  <input type="search" aria-label="Cerca a tot el web" placeholder="Cerca a tot el web…" autocomplete="off" autofocus><button type="button" aria-label="Tanca" style="font-size:1.5rem">×</button></form>
  <output aria-live="polite"></output><section aria-label="Resultats"></section></dialog>`;
  document.body.append(host);
  const dialog = root.querySelector('dialog');
  trigger.onclick = () => { dialog.showModal(); input.focus(); input.select(); };
  root.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  const input = root.querySelector('input'), status = root.querySelector('output'), list = root.querySelector('section');
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/’/g,"'");
  const data = [];
  function add(title, body, target) {
    body = body.replace(/\s+/g,' ').trim();
    data.push({title,body,target,key:norm(title+' '+body)});
  }
  let pending = false, failed = false;
  const selector = 'h1,h2,h3,h4';
  main.querySelectorAll(selector).forEach((h,i) => {
    if (!h.id) h.id = 'cerca-'+i;
    if ('#'+h.id === location.hash) {
      for(let p=h.parentElement;p;p=p.parentElement) if(p.tagName==='DETAILS') p.open=true;
      requestAnimationFrame(()=>h.scrollIntoView({block:'center'}));
    }
  });
  let started = false;
  function prepare() {
    if (started) return;
    started = pending = true;
    Promise.all(["index.html","missatges.html","fonaments.html","reptes.html","control.html","redisseny.html","centre.html","connexions.html","practica.html","informe.html","fonts.html"].map(async path => {
      try {
        const response = await fetch(path);
        if (!response.ok) throw Error();
        const doc = new DOMParser().parseFromString(await response.text(),'text/html');
        const page = doc.querySelector('main');
        const name = doc.querySelector('h1')?.textContent.trim() || doc.title;
        let title = name, body = '', url = path, index = 0;
        function save() { if (body.trim() || url!==path) add(title,body,url); }
        for(const node of page.querySelectorAll(selector+',p,li,dt,dd,summary,td,th,blockquote,pre')) {
          if(node.matches(selector)) {
            save();
            const heading = node.textContent.trim();
            title = heading===name ? name : name+' · '+heading;
            url = path+'#'+(node.id || 'cerca-'+index);
            index++;
            body = '';
          } else if(!node.parentElement.closest('li,blockquote,td,dd')) body += ' '+node.textContent;
        }
        save();
      } catch { failed = true; }
    })).then(()=>{pending=false; search();});
  }
  function search() {
    list.replaceChildren();
    const q = norm(input.value.trim());
    if (!q) { status.textContent = ''; return; }
    prepare();
    const words = q.split(/\s+/);
    const hits = data.filter(x => words.every(w => x.key.includes(w)))
      .sort((a,b) => Number(norm(b.title).includes(q))-Number(norm(a.title).includes(q)));
    status.textContent = pending ? 'Cercant…' : (hits.length === 1 ? '1 resultat' : hits.length ? hits.length+' resultats' : 'Cap resultat. Proveu altres paraules.') + (failed ? ' No s’han pogut consultar totes les pàgines.' : '');
    for (const {title,body,target} of hits) {
      const link = document.createElement(typeof target === 'string' ? 'a' : 'button');
      if (typeof target === 'string') link.href = target;
      link.className = 'result';
      const label = document.createElement('strong'), snippet = document.createElement('small');
      label.textContent = title;
      const start = Math.max(0,norm(body).indexOf(words[0])-45);
      snippet.textContent = (start?'…':'')+body.slice(start,start+155)+(body.length>start+155?'…':'');
      link.append(label,snippet);
      link.onclick = e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        dialog.close();
        input.value = '';
        search();
        if (typeof target === 'function') target();
        else if (target === location.hash) navigate();
      };
      list.append(link);
    }
    list.scrollTop = 0;
  }
  input.oninput = search;
  root.querySelector('form').onsubmit = e => { e.preventDefault(); list.firstChild?.click(); };

})();

;(() => {
  const bar = document.querySelector('header .bar');
  const nav = document.querySelector('header nav');
  if (!bar || !nav) return;
  const guide = nav.classList.contains('module-nav');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-trigger';
  nav.id ||= 'main-menu';
  toggle.setAttribute('aria-controls', nav.id);
  toggle.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>' + (guide ? 'Apartats' : 'Menú');
  if (guide) bar.querySelector('.menu-actions').prepend(toggle);
  else nav.before(toggle);
  bar.classList.add('nav-ready');
  const mobile = matchMedia(guide ? '(max-width:74rem)' : '(max-width:60rem)');
  function expand(open) {
    nav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.onclick = () => expand(nav.hidden);
  nav.addEventListener('click', e => {
    if (mobile.matches && e.target.closest('a,button')) {
      if(e.target.closest('button')) toggle.focus();
      expand(false);
    }
  });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape' && mobile.matches && !nav.hidden) { expand(false); toggle.focus(); }
  });
  mobile.addEventListener('change', () => expand(!mobile.matches));
  expand(!mobile.matches);
})();