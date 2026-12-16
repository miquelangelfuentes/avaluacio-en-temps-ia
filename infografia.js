/* Exportació PNG de la graella d'Austin, a partir de la taula HTML. */
(() => {
  'use strict';
  const table = document.querySelector('.approach-table');
  const button = document.getElementById('download-infografia');
  const status = document.getElementById('infografia-status');
  if (!table || !button) return;
  const colors = { ink:'#172d32', deep:'#123f49', primary:'#126055', muted:'#465b60', paper:'#ffffff', bg:'#f4f8f7', soft:'#e1f1ed', line:'#b8ceca', control:'#657e79', mint:'#b6efda' };
  const clean = el => (el?.textContent || '').replace(/\s+/g,' ').trim();
  function readTable() {
    const headers = Array.from(table.tHead.rows[0].cells, clean);
    const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows)).map(row => {
      const [idea,question,framework,practice,limits] = Array.from(row.cells, cell => {
        const copy = cell.cloneNode(true);
        copy.querySelectorAll('.approach-mobile-label').forEach(el => el.remove());
        return copy;
      });
      const authors = Array.from(framework.querySelectorAll('p'), clean);
      framework.querySelectorAll('p').forEach(el => el.remove());
      return { title:clean(idea.querySelector('a')), category:clean(idea.querySelector('.approach-category')), question:clean(question), framework:clean(framework), authors, practice:clean(practice), limits:Array.from(limits.querySelectorAll('p'), clean) };
    });
    if (headers.length !== 5 || rows.length !== 7 || rows.some(r => !r.title || !r.framework || r.limits.length !== 2)) throw new Error('La graella no té els cinc camps i set enfocaments previstos.');
    return {headers,rows};
  }
  function render({headers,rows}) {
    const W=2400, M=48, TW=W-2*M, PAD=18, SCALE=2;
    const widths=[.17,.18,.18,.22,.25].map(p=>p*TW);
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    if (!ctx) throw new Error('No es pot crear el llenç.');
    const font=(size=21,weight=400,italic=false)=>(italic?'italic ':'')+weight+' '+size+'px system-ui, -apple-system, "Segoe UI", sans-serif';
    const specs={normal:{size:21,weight:400,color:colors.ink,leading:28},title:{size:22,weight:750,color:colors.deep,leading:28},category:{size:17,weight:650,color:colors.muted,leading:24},question:{size:21,weight:400,italic:true,color:colors.ink,leading:28},framework:{size:21,weight:700,color:colors.deep,leading:28},authors:{size:20,weight:400,color:colors.muted,leading:28},header:{size:21,weight:750,color:colors.paper,leading:27}};
    function wrap(text,max,style) {
      ctx.font=font(style.size,style.weight,style.italic); const lines=[]; let line='';
      for(const word of text.split(/\s+/).filter(Boolean)) {
        const next=line?line+' '+word:word;
        if(ctx.measureText(next).width<=max){line=next;continue;}
        if(line){lines.push(line);line='';}
        let chunk=''; for(const ch of word){if(chunk&&ctx.measureText(chunk+ch).width>max){lines.push(chunk);chunk='';}chunk+=ch;} line=chunk;
      }
      if(line)lines.push(line); return lines;
    }
    function layout(parts,width) {
      let y=0; const lines=[];
      for(const [text,type,gap=0] of parts) {
        if(!text)continue; const style=specs[type];y+=gap;
        for(const str of wrap(text,width-2*PAD,style)){lines.push({str,style,y});y+=style.leading;}
      }
      return {lines,height:y};
    }
    const head=headers.map((h,i)=>layout([[h,'header']],widths[i]));
    const hHead=Math.max(...head.map(c=>c.height))+2*PAD;
    const layouts=rows.map(r=>[
      [[r.title,'title'],[r.category,'category',9]],[[r.question,'question']],[[r.framework,'framework'],...r.authors.map(a=>[a,'authors',7])],[[r.practice,'normal']],r.limits.map((a,i)=>[a,'normal',i?10:0])
    ].map((parts,i)=>layout(parts,widths[i])));
    const heights=layouts.map(cells=>Math.max(...cells.map(c=>c.height))+2*PAD);
    const top=190, footer=90, H=Math.ceil(top+hHead+heights.reduce((a,b)=>a+b,0)+footer);
    canvas.width=W*SCALE;canvas.height=H*SCALE;ctx.scale(SCALE,SCALE);
    const rect=(x,y,w,h,fill)=>{ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);};
    function text(str,x,y,size,weight,color,italic=false){ctx.font=font(size,weight,italic);ctx.fillStyle=color;ctx.textBaseline='top';ctx.fillText(str,x,y);}
    function stroke(x1,y1,x2,y2,color=colors.line,width=1){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
    function drawCells(cells,y){let x=M;cells.forEach((c,i)=>{for(const l of c.lines)text(l.str,x+PAD,y+PAD+l.y,l.style.size,l.style.weight,l.style.color,l.style.italic);x+=widths[i];});}
    rect(0,0,W,H,colors.paper);rect(0,0,W,10,colors.deep);
    text('Avaluar en temps d’IA',M,30,19,700,colors.primary);
    text('Set enfocaments per redissenyar l’avaluació en temps d’IA',M,65,43,750,colors.deep);
    text('Comparació orientativa per al professorat: enfocaments organitzatius i estructurals (1–4) i cognitius i epistèmics (5–7).',M,125,23,400,colors.muted);
    let y=top;rect(M,y,TW,hHead,colors.deep);drawCells(head,y);y+=hHead;
    layouts.forEach((cells,i)=>{const h=heights[i];rect(M,y,TW,h,i%2?colors.bg:colors.paper);rect(M,y,widths[0],h,i<4?'#edf3f2':colors.soft);rect(M,y,5,h,i<4?colors.control:colors.primary);if(i===4)stroke(M,y,W-M,y,colors.primary,3);drawCells(cells,y);y+=h;stroke(M,y,W-M,y);});
    let x=M;for(let i=0;i<widths.length-1;i++){x+=widths[i];stroke(x,top+hHead,x,y);stroke(x,top,x,top+hHead,'#41646b');}stroke(M,top+hHead,M,y);stroke(W-M,top+hHead,W-M,y);
    text('Adaptació al català de la graella de Tina Austin (UCLA, 2026). La graella original es pot compartir amb atribució.',M,y+24,19,400,colors.muted);
    text('Font: tinaaustin.substack.com/p/why-just-redesign-your-assessments',M,y+52,18,400,colors.muted);
    return canvas;
  }
  let url;
  async function prepareDownload() {
    if(status) status.textContent='Preparant el fitxer PNG…';
    try {
      if(document.fonts?.ready) await document.fonts.ready;
      const canvas=render(readTable());
      const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('No s’ha pogut exportar el PNG.')),'image/png'));
      if(url) URL.revokeObjectURL(url);
      url=URL.createObjectURL(blob);
      button.href=url;
      button.removeAttribute('aria-disabled');
      if(status) status.textContent='PNG ('+canvas.width.toLocaleString('ca-ES')+' × '+canvas.height.toLocaleString('ca-ES')+' píxels)';
    } catch(error) {
      if(status) status.textContent='No s’ha pogut preparar el PNG. Torneu a prémer l’enllaç.';
      console.error(error);
    }
  }
  let pending;
  function prepareOnce(){if(!pending)pending=prepareDownload().finally(()=>{pending=null});return pending;}
  button.addEventListener('click',async event=>{
    if(url) return;
    event.preventDefault();
    await prepareOnce();
    if(url) button.click();
  });
  button.addEventListener('keydown',event=>{
    if(!url&&(event.key==='Enter'||event.key===' ')){event.preventDefault();button.click();}
  });
  prepareOnce();
})();
