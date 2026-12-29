(function(){
const $=(s,r=document)=>r.querySelector(s);
const store={get(){try{return JSON.parse(localStorage.getItem('shelves')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('shelves',JSON.stringify(v))}catch(e){}}};
let state=store.get();

/* ---------- blueprint ---------- */
function blueprint(){
  const S=7,W=138,H=108,pad=34,t=1.45,uw=1.45;
  const X=x=>pad+x*S,Y=y=>pad+(H-y)*S;
  let s=`<svg class="bp" viewBox="0 0 ${W*S+pad*2} ${H*S+pad*2+10}" role="img" aria-label="Front elevation of the shelving">`;
  s+=`<rect x="${X(0)}" y="${Y(H)}" width="${W*S}" height="${H*S}" fill="var(--card)" stroke="var(--mute)"/>`;
  for(let x=16;x<=128;x+=16){s+=`<line x1="${X(x)}" x2="${X(x)}" y1="${Y(H)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="3 5" opacity=".45"/><text x="${X(x)}" y="${Y(0)+16}" text-anchor="middle" font-size="11" fill="var(--mute)">${x}</text>`}
  s+=`<text x="${X(W/2)}" y="${Y(0)+30}" text-anchor="middle" font-size="11" fill="var(--mute)">stud centers, in from left corner</text>`;
  for(let y=0;y<=108;y+=12){s+=`<line x1="${X(0)-5}" x2="${X(0)}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--mute)"/><text x="${X(0)-8}" y="${Y(y)+4}" text-anchor="end" font-size="10" fill="var(--mute)">${y}</text>`}
  const uprights=[[32,'A'],[64,'B'],[96,'B'],[128,'B']];
  uprights.forEach(([c,k])=>{const b=k==='A'?74:58;
    s+=`<rect class="part" data-tip="Upright ${k} at the ${c} in stud: bottom ${b} in, top 107.5 in, ${107.5-b} in long" x="${X(c-uw/2)}" y="${Y(107.5)}" width="${uw*S}" height="${(107.5-b)*S}" fill="#8a5724"/>`;
    s+=`<text x="${X(c)}" y="${Y(107.5)-5}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--oak-d)">${k}</text>`});
  const shelf=(x0,x1,top,name,tip)=>{
    s+=`<rect class="part" data-tip="${tip}" x="${X(x0)}" y="${Y(top)}" width="${(x1-x0)*S}" height="${t*S}" fill="#c58a4a" stroke="#6d4520"/>`;
    s+=`<text x="${X(x1)+6}" y="${Y(top)+8}" font-size="11" fill="var(--ink)">top ${top} in</text>`};
  shelf(14,134,94,'Upper 2','Upper shelf: 120 in long, from 14 to 134 in, top at 94 in');
  shelf(14,134,78,'Upper 1','Upper shelf: 120 in long, from 14 to 134 in, top at 78 in');
  shelf(62,132,62,'Lower','Lower shelf: 70 in long, from 62 to 132 in, top at 62 in');
  [94,78].forEach(top=>{ // seams: top layer at 110, bottom layer at 38
    s+=`<rect x="${X(110)-2}" y="${Y(top)-5}" width="4" height="${t*S/2+5}" fill="#d9902f"/>`;
    s+=`<rect x="${X(38)-2}" y="${Y(top)+t*S/2}" width="4" height="${t*S/2+5}" fill="#d9902f"/>`});
  s+=`<text x="${X(110)}" y="${Y(94)-12}" text-anchor="middle" font-size="11" font-weight="600" fill="#b8741a">top-layer seam 110</text><text x="${X(38)+6}" y="${Y(94)+t*S+20}" font-size="11" font-weight="600" fill="#b8741a">bottom-layer seam 38</text>`;
  // dimension 120
  s+=`<line x1="${X(14)}" x2="${X(134)}" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--mute)"/><text x="${X(74)}" y="${Y(100)-4}" text-anchor="middle" font-size="11" fill="var(--mute)">120 in</text>`;
  s+=`<line x1="${X(14)}" x2="${X(32)}" y1="${Y(104)}" y2="${Y(104)}" stroke="var(--mute)"/><text x="${X(23)}" y="${Y(104)-4}" text-anchor="middle" font-size="11" fill="var(--mute)">18 in overhang</text>`;
  s+=`<line x1="${X(62)}" x2="${X(132)}" y1="${Y(56)}" y2="${Y(56)}" stroke="var(--mute)"/><text x="${X(97)}" y="${Y(56)+14}" text-anchor="middle" font-size="11" fill="var(--mute)">70 in</text>`;
  s+=`</svg>`;
  return s;
}
function cutDiagram(){
  const S=8,pad=10,SW=96,SH=48;
  const strip=(x,y,w,h,label,fill)=>`<rect x="${pad+x*S}" y="${pad+y*S}" width="${w*S}" height="${h*S}" fill="${fill}" stroke="#6d4520"/><text x="${pad+x*S+4}" y="${pad+y*S+h*S/2+4}" font-size="11" fill="#2a2420">${label}</text>`;
  let a=`<g>`,b=`<g>`;
  let y=0;
  const A=[["A1 · 96 in shelf layer",[96]],["A2 · 96 in shelf layer",[96]],["A3 · 96 in shelf layer",[96]],["A4 · 96 in shelf layer",[96]],["A5 · 24 + 70",[24,70]],["A6 · 24 + 70",[24,70]]];
  A.forEach(([n,p])=>{let x=0;p.forEach(w=>{a+=strip(x,y,w,7.25,w===96?n:w+'',w===70?'#e3b887':'#f0cd9f');x+=w});y+=7.25});
  y=0;b+=strip(0,y,48,7.25,'S7 · two 24 in short layers','#f0cd9f');y+=7.25;
  for(let i=1;i<=6;i++){let x=0;[33.5,49.5].forEach((w,j)=>{if(i>2&&j===0)return;b+=strip(i>2?0:x,y,w,3.5,`U${i} · ${w}`,j?'#e3b887':'#f0cd9f');x+=w});y+=3.5}
  b+=`<rect x="${pad}" y="${pad+y*S}" width="${SW*S}" height="${(SH-y)*S}" fill="none" stroke="var(--mute)" stroke-dasharray="4 4"/><text x="${pad+8}" y="${pad+y*S+18}" font-size="11" fill="var(--mute)">spare, about ${(SH-y).toFixed(0)} in wide</text>`;
  a+=`<rect x="${pad}" y="${pad+y*S}" width="${SW*S}" height="${(SH-43.5)*S}" fill="none"/>`;
  const wrap=(n,g,title)=>`<h3>${title}</h3><svg viewBox="0 0 ${SW*S+pad*2} ${SH*S+pad*2}" role="img" aria-label="${title}"><rect x="${pad}" y="${pad}" width="${SW*S}" height="${SH*S}" fill="var(--card)" stroke="var(--mute)"/>${g}</g></svg>`;
  return wrap('A',a,'Sheet A (4×8 ft): shelf layers')+wrap('B',b,'Sheet B (4×8 ft): short shelf layers and uprights');
}

/* ---------- helpers ---------- */
const table=(head,rows)=>`<div class="scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const kv=r=>r.map(([a,b])=>`<div class="kv"><span>${a}</span><span>${b}</span></div>`).join('');
const prog=id=>`<div class="ptext" id="pt-${id}"></div><div class="progress"><i id="pb-${id}"></i></div>`;
const steps=(id,list)=>`${prog(id)}<div class="card">${list.map((t,i)=>`<label class="step" data-k="${id}-${i}"><input type="checkbox" data-k="${id}-${i}"><span class="num">${i+1}</span><span class="t">${t}</span></label>${(VIS[id]&&VIS[id][i])?`<div class="vis">${VIS[id][i]}</div>`:''}`).join('')}</div>`;
const checks=(id,list)=>`${prog(id)}<div class="card">${list.map((t,i)=>`<label class="step" data-k="${id}-${i}"><input type="checkbox" data-k="${id}-${i}"><span class="t">${t}</span></label>`).join('')}</div>`;

const TABS=[
 ['overview','Overview',()=>`<h2>Overview</h2><p class="sub">Three shelves 16 in apart, held by four uprights screwed into studs. The 70 in lower shelf runs from the stud at 64 in to the stud at 128 in.</p><div class="card">${kv(DATA.dims)}</div>
   <div class="callout"><b>Install order:</b> mount the four uprights first, then slide each shelf in from the front, lowest to highest. The shelves are not assembled flat and hung.</div>
   <h3>Before you start</h3>${checks('chk',DATA.checks)}<h3>Safety and loads</h3><div class="card"><ul>${DATA.safety.map(x=>`<li>${x}</li>`).join('')}</ul></div>`],
 ['shop','Shopping list',()=>`<h2>Shopping list</h2><p class="sub">Two sheets of plywood and about 47 ft of edge banding make every wooden part; the rest is hardware, finish, LED parts and shop supplies. Check items off as you buy them.</p>${prog('shop')}`+DATA.shopping.map(([g,items],gi)=>`<div class="card group"><h3 style="margin-top:0">${g}</h3>${items.map((r,i)=>`<label class="item" data-k="shop-${gi}-${i}"><input type="checkbox" data-k="shop-${gi}-${i}"><span class="t"><span class="n">${r[0]}</span><br><span class="s">${r[1]} · ${r[3]}</span></span><span class="q">${r[2]}</span></label>`).join('')}</div>`).join('')+`<div class="callout">Pick plywood by eye: both faces clean and flat, no patches, no bowed or damaged edges. Buy a third roll of banding if you want room for mistakes. Check sheet prices at your store.</div>`],
 ['blueprint','Blueprint',()=>`<h2>Blueprint</h2><p class="sub">Front elevation, to scale. Tap a part for its size.</p><div class="card">${blueprint()}<div id="tip">&nbsp;</div><div class="legend"><span><i style="background:#8a5724"></i>Upright</span><span><i style="background:#c58a4a"></i>Shelf</span><span><i style="background:#d9902f"></i>Layer seam</span></div></div>
   <p>Each upper shelf has two glued layers; the top layer is joined at 110 in and the bottom layer at 38 in, so no seam sits on top of another and each is at least 6 in from the center of the nearest notch.</p>
   <h3>Joint detail</h3><div class="card"><p>Each upright takes a 1/4 in deep dado on both sides at every shelf height. The shelf is notched about 1 in wide by 3-9/16 in deep, open at the back, and slides on from the front. Cut each notch before gluing the two layers together.</p></div>
   <h3>Cut diagram</h3><div class="card">${cutDiagram()}</div>
   <h3>Cut list</h3><div class="card">${table(['Piece','Size','Qty','Cut from'],DATA.cuts)}</div>
   <h3>Marks to make after gluing</h3><p class="sub">t is the measured glued shelf thickness, about 1.45 in. Every dado is 1/4 in deep and t + 1/32 in tall.</p><div class="card">${table(['Glued part','Finished size','Positions to mark'],DATA.marks)}</div>`],
 ['r3d','3D view',()=>`<h2>3D view</h2><p class="sub">Drag to orbit, scroll or use the sliders to zoom. Desk, rig and monitors are approximate, placed from your measurements. Needs WebGL.</p><div class="card"><div id="r3host" class="r3host"><p class="sub" id="r3load">Loading 3D view…</p></div></div>`],
 ['build','Build the parts',()=>`<h2>Build the parts</h2><p class="sub">Build and finish all seven glued parts (four uprights, three shelves) at the bench in this order: the notch width depends on upright thickness and the dado height depends on shelf thickness.</p><h3>Tools</h3><div class="card"><ul>${DATA.tools.map(x=>`<li>${x}</li>`).join('')}</ul></div><h3>Steps</h3>${steps('build',DATA.build)}`],
 ['install','Install',()=>`<h2>Install on the wall</h2><p class="sub">Mount the four uprights first, then slide each shelf in from the front, lowest to highest; a shelf's bottom sits at its top height minus t (about 1.45 in).</p>${steps('install',DATA.install)}`],
 ['led','LED lighting',()=>`<h2>LED lighting</h2><p class="sub">About 25 ft of 24 V strip in aluminum channels, fed from one 150 W driver, lights the underside of all three shelves.</p><div class="card">${kv(DATA.ledFacts)}</div>${steps('led',DATA.led)}<div class="callout">Use a UL-listed driver and keep all mains-voltage wiring outside the wall. If you want the wires hidden in the wall, hire an electrician.</div>`]
];

/* ---------- render ---------- */
const tabs=$('#tabs'),main=$('#main');
TABS.forEach(([id,label],i)=>{
  const b=document.createElement('button');b.textContent=label;b.setAttribute('role','tab');b.dataset.id=id;tabs.appendChild(b);
  const p=document.createElement('section');p.className='pane';p.id='p-'+id;p.hidden=true;p.innerHTML=TABS[i][2]();main.appendChild(p);
});
function show(id){
  if(!TABS.some(t=>t[0]===id))id='overview';
  tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===id));
  main.querySelectorAll('.pane').forEach(p=>p.hidden=p.id!=='p-'+id);
  if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);
  if(id==='r3d')load3d();
  window.scrollTo({top:0});
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.id)});
let r3done=false;
function load3d(){if(r3done)return;r3done=true;import('./dist/render3d.min.js').then(m=>{const h=$('#r3host');h.innerHTML='';m.init(h)}).catch(()=>{$('#r3load').textContent='3D view could not start in this browser (WebGL is required).'})}
show(location.hash.slice(1));

/* ---------- progress ---------- */
const GROUPS=['chk','shop','build','install','led'];
function refresh(){
  GROUPS.forEach(g=>{
    const boxes=[...document.querySelectorAll(`input[data-k^="${g}-"]`)];
    if(!boxes.length)return;
    const n=boxes.filter(b=>b.checked).length;
    const pb=$('#pb-'+g),pt=$('#pt-'+g);
    if(pb)pb.style.width=(100*n/boxes.length)+'%';
    if(pt)pt.textContent=`${n} of ${boxes.length} done`;
  });
  document.querySelectorAll('input[data-k]').forEach(b=>b.closest('label').classList.toggle('done',b.checked));
  const sum=g=>[...document.querySelectorAll(`input[data-k^="${g}-"]`)];
  const done=['shop','build','install'].map(g=>sum(g).filter(b=>b.checked).length+'/'+sum(g).length);
  $('#stats').innerHTML=[['2','sheets of 3/4 in birch plywood'],['4','uprights on studs'],['3','shelves, 120 / 120 / 70 in'],[done[0],'items bought'],[done[1],'build steps'],[done[2],'install steps']].map(([a,b])=>`<div class="stat"><b>${a}</b><span>${b}</span></div>`).join('');
}
document.querySelectorAll('input[data-k]').forEach(b=>{b.checked=!!state[b.dataset.k]});
main.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;state[k]=e.target.checked;store.set(state);refresh()});
$('#reset').onclick=()=>{if(confirm('Clear all checkboxes?')){state={};store.set(state);document.querySelectorAll('input[data-k]').forEach(b=>b.checked=false);refresh()}};
refresh();

/* ---------- blueprint tooltips ---------- */
main.addEventListener('click',e=>{const p=e.target.closest('.part');if(p)$('#tip').textContent=p.dataset.tip});
})();
