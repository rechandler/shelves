const f=n=>+(+n).toFixed(1);
const T=(x,y,s,c='',a='start')=>`<text x="${f(x)}" y="${f(y)}" class="${c}" text-anchor="${a}">${s}</text>`;
const R=(x,y,w,h,c,rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" class="${c}" rx="${rx}"/>`;
const L=(x1,y1,x2,y2,c='ln')=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${c}"/>`;
const P=(d,c)=>`<path d="${d}" class="${c}"/>`;
const SV=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
const BX=(x,y,w,h,t1,t2,c='bx')=>R(x,y,w,h,c,8)+(t2?T(x+w/2,y+h/2-3,t1,'b','middle')+T(x+w/2,y+h/2+15,t2,'m','middle'):T(x+w/2,y+h/2+5,t1,'b','middle'));

/* top view of a shelf notch around an upright core; u = px per inch; dy slides the shelf away from the wall */
const joint=(cx,y0,u,dy=0)=>{
  const nh=.5*u,ch=.475*u,oh=.725*u,nd=3.5625*u,cd=3.5*u,sw=1.9*u,sd=4.3*u,yy=y0+dy;
  return P(`M${f(cx-sw)} ${f(yy)} H${f(cx-nh)} V${f(yy+nd)} H${f(cx+nh)} V${f(yy)} H${f(cx+sw)} V${f(yy+sd)} H${f(cx-sw)} Z`,'wood')
   +R(cx-ch,y0,2*ch,cd,'up')+R(cx-oh,y0,2*oh,cd,'dash')+L(cx-sw-20,y0,cx+sw+20,y0,'wall');
};

const arrowBox=(x,y,w,h,t1,t2,c)=>BX(x,y,w,h,t1,t2,c);

const VIS={build:{},install:{}};

/* build 5: measure the upright */
VIS.build[4]=SV(640,395,
  T(190,22,'Top view: shelf notch around an upright','h','middle')
 +L(120,38,260,38,'ar2')+T(190,33,'notch ≈ 1.0 in','m','middle')
 +joint(190,50,70)
 +T(190,170,'core','b','middle')+T(190,188,'0.95 in','m','middle')
 +T(70,318,'Shelf','b')+T(270,318,'Shelf','b')
 +T(190,372,'Dashed: upright before the dados (1.45 in)','m','middle')
 +BX(390,50,230,56,'1. Measure the upright','about 1.45 in thick')
 +L(505,108,505,128,'ar')+BX(390,130,230,56,'2. Subtract 1/2 in','two dados: core 0.95 in','bxe')
 +L(505,188,505,208,'ar')+BX(390,210,230,56,'3. Add 1/16 in','notch about 1.0 in','bxe')
 +L(505,268,505,288,'ar')+BX(390,290,230,56,'4. Notch 3-9/16 in deep','open at the back edge'),
 'Measure the glued upright, subtract 1/2 in for the dados to get the core, add 1/16 in to get the notch width');

/* build 6: mark and cut the notches */
(()=>{const s=5,x0=20;
  const bar=(y,len,ns)=>R(x0,y,len*s,40,'wood')+ns.map(c=>R(x0+c*s-2.5,y,5,18,'cut')+T(x0+c*s,y+58,c,'b','middle')).join('');
  VIS.build[5]=SV(640,320,
   T(x0,22,'Upper shelf, 120 in (distances from the left end)','h')+T(x0,50,'back edge, wall side','m')+T(x0+600,50,'depth not to scale','m','end')
   +bar(58,120,[18,50,82,114])
   +T(x0,150,'Lower shelf, 70 in','h')+bar(158,70,[2,34,66])
   +BX(20,250,190,50,'1. Mark each notch','1 in wide, 3-9/16 in deep')+L(212,275,226,275,'ar')
   +BX(228,250,190,50,'2. Jigsaw inside the line')+L(420,275,434,275,'ar')
   +BX(436,250,184,50,'3. Pare to the line','with a chisel'),
   'Notch positions on the upper and lower shelves, and the three steps to cut them');
})();

/* build 7: glue the shelves, seams */
(()=>{const s=5,x0=20,ns=[18,50,82,114];
  const notches=y=>ns.map(c=>R(x0+c*s-2.5,y,5,14,'cut')).join('');
  VIS.build[6]=SV(640,300,
   T(x0,22,'Upper shelf, two glued layers','h')
   +T(x0,52,'top layer','m')+R(x0,58,96*s,34,'wood')+R(x0+96*s,58,24*s,34,'wood')+notches(58)
   +T(x0+48*s,80,'96 in piece','','middle')+T(x0+108*s,80,'24 in piece','','middle')
   +R(x0+96*s-30,50,60,8,'scrap')+L(x0+96*s,52,x0+96*s,98,'seam')+T(x0+96*s,44,'seam at 110 in from the corner','b','middle')
   +T(x0,126,'bottom layer','m')+R(x0,132,24*s,34,'wood')+R(x0+24*s,132,96*s,34,'wood')+notches(132)
   +T(x0+12*s,154,'24 in','','middle')+T(x0+72*s,154,'96 in piece','','middle')
   +R(x0+24*s-30,124,60,8,'scrap')+L(x0+24*s,126,x0+24*s,172,'seam')+T(x0+24*s,190,'seam at 38 in','b','middle')
   +T(x0,226,'Scrap strip clamped across each seam keeps the two pieces flush.','m')
   +T(x0,246,'The full-length piece in the other layer spans every seam.','m')
   +T(x0,272,'Lower shelf: two 70 in layers, no seam. Notches lined up, glue over the whole face, clamp every 8 to 10 in.','m'),
   'Two glued layers with seams at 110 in and 38 in so no two seams line up');
})();

/* build 8: measure t, dado positions */
(()=>{const s=12,x0=23,t=1.45;
  const bands=[[2.55,'4 − t'],[18.55,'20 − t'],[34.55,'36 − t']];
  VIS.build[7]=SV(640,215,
   T(x0,22,'Upright B, side face (A is the first 33.5 in)','h')
   +R(x0,70,49.5*s,30,'up')
   +bands.map(([p,l])=>R(x0+p*s,70,1.48*s,30,'band')+T(x0+p*s+9,48,l,'b','middle')+T(x0+p*s+9,62,p+' in','m','middle')).join('')
   +L(x0+33.5*s,66,x0+33.5*s,118,'seam')+T(x0+33.5*s,134,'A ends here, 33.5 in','m','middle')
   +T(x0,112+14,'bottom end','m')+T(x0+49.5*s,126,'top end','m','end')
   +T(x0,172,'t = measured glued shelf thickness, about 1.45 in. Each dado is 1/4 in deep and t + 1/32 in tall.','m')
   +T(x0,192,'Upright A gets the first two dados; upright B gets all three. Mark dados on both side faces.','m'),
   'Dado positions measured up from the bottom of the upright');
})();

/* build 9: test, then rout the dados */
(()=>{const u=60;
  VIS.build[8]=SV(640,305,
   T(40,20,'Side face of an upright','h')
   +R(40,30,3.5*u,240,'up')+R(40,110,3.5*u,1.48*u,'band')
   +R(40,100,3.5*u,10,'tape')+R(40,110+1.48*u,3.5*u,10,'tape')
   +L(62,154,228,154,'ar2')+T(262,126,'Router, two light passes:','b')+T(262,146,'1/8 in deep, then 1/4 in','m')+T(262,170,'Tape both edges','m')+T(262,186,'to limit chipping','m')
   +T(420,20,'Section at a dado','h')
   +R(420,50,15,140,'cut')+R(435,50,57,140,'up')+R(492,50,15,140,'cut')
   +T(427,42,'1/4','m','middle')+T(500,42,'1/4','m','middle')+T(463.5,210,'core 0.95 in','b','middle')
   +T(420,238,'Both side faces, every dado','m')
   +T(40,296,'First: a notched shelf off-cut should slide into a scrap dado with no slop.','m'),
   'Router passes cut a quarter-inch dado into both side faces of each upright');
})();

/* build 10: dry fit */
VIS.build[9]=SV(640,385,
  T(170,22,'Top view, shelf pushed home','h','middle')+joint(170,40,70)
  +T(60,330,'Shelf','b')+T(240,330,'Shelf','b')
  +L(325,335,325,200,'ar')+T(325,358,'push back','m','middle')
  +BX(380,60,230,56,'Shelf touches the wall','tongues sit in the dados')
  +L(495,118,495,138,'ar')+BX(380,140,230,56,'Binds at an upright?','widen the notch a hair','bxe')
  +L(495,198,495,218,'ar')+BX(380,220,230,56,'Never cut the dado deeper','it holds the shelf up'),
  'Dry-fit one shelf end: if it binds, widen the notch, never the dado');

/* build 11: sanding */
VIS.build[10]=SV(640,250,
  T(40,22,'Plywood, end view (thickness exaggerated)','h')
  +R(40,40,260,12,'up')+R(40,52,260,34,'wood')+R(40,86,260,34,'wood')+R(40,120,260,34,'wood')+R(40,154,260,12,'up')
  +L(310,46,350,46,'ar')+T(358,50,'Face veneer: about 1/40 in','b')+T(358,68,'Sand through it and the core shows','m')
  +T(40,196,'Faces: hand block, 150 to 180 grit, with the grain','')+T(40,216,'Edges: flush the glued layers first (microplane or block) until you cannot feel a step','')
  +T(40,236,'Orbital sander: edges only, pad flat. Last pass by hand on a block.','m'),
  'Face veneer is very thin, so sand faces by hand; flush the edges before banding');

/* build 12: banding */
(()=>{const u=30,x=80,y=50,w=8*u,d=7.25*u;
  VIS.build[11]=SV(640,330,
   T(x,24,'Left end of the lower shelf, from above','h')
   +R(x,y,w,d,'wood')+R(x+1.5*u,y,u,3.5625*u,'cut')
   +R(x,y+d,w,6,'band')+R(x-6,y,6,d+6,'band')
   +T(x+w/2,y+d+26,'front edge: banded','b','middle')+T(x-6,y-10,'end: banded','b')
   +T(x+w-4,y+14,'back edge: bare','m','end')+T(x+1.5*u+u+8,y+44,'notch edges: bare','m')
   +BX(380,50,240,44,'1. Iron on, cotton setting')+L(500,96,500,110,'ar')
   +BX(380,112,240,44,'2. Press with a block until cool')+L(500,158,500,172,'ar')
   +BX(380,174,240,44,'3. Trim the overhang flush')+L(500,220,500,234,'ar')
   +BX(380,236,240,44,'4. Sand flush by hand'),
   'Banding goes on shelf fronts and ends and upright fronts; notch edges and dado faces stay bare');
})();

/* build 13: masking */
(()=>{const u=40;
  VIS.build[12]=SV(640,290,
   T(40,22,'Upright side face','h')+R(40,34,3.5*u,200,'up')+R(40,100,3.5*u,1.48*u,'band')+R(40,100,3.5*u,1.48*u,'tapehatch')
   +T(40+1.75*u,100+.74*u-2,'tape on the','b','middle')+T(40+1.75*u,100+.74*u+14,'dado floor','b','middle')
   +T(340,22,'Shelf notch, from above','h')
   +R(340,34,160,160,'wood')+R(380,34,40,142,'cut')
   +R(374,34,6,142,'tape')+R(420,34,6,142,'tape')+R(374,176,52,6,'tape')
   +T(440,120,'tape on the notch walls','b')
   +T(40,262,'Glue needs bare wood. Tape these faces before staining, then peel it before assembly.','m'),
   'Mask the dado floors and notch faces so they stay bare for glue');
})();

/* build 14: finish */
VIS.build[13]=SV(640,250,
  BX(20,20,190,60,'1. Test on scrap','with banding on it')+L(212,50,233,50,'ar')
  +BX(235,20,190,60,'2. Conditioner','5 to 15 min, wipe off')+L(427,50,448,50,'ar')
  +BX(450,20,170,60,'3. Gel stain','optional, dry 24 h','bxe')
  +P('M535 82 V104 H115 V126','ar')
  +BX(20,128,190,60,'4. Clear poly, coat 1','thin, water-based')+L(212,158,233,158,'ar')
  +BX(235,128,190,60,'5. Sand lightly','320 grit, dust off')+L(427,158,448,158,'ar')
  +BX(450,128,170,60,'6. Coats 2 and 3','then cure 1 day')
  +T(20,220,'No stain? Skip step 3 and use conditioner on the edges only.','m'),
  'Finishing sequence: test, condition, optional gel stain, clear polyurethane in thin coats with a light sand between');

/* install 3: screw hole positions */
(()=>{const s=12,x0=23;
  const row=(y,len,bands,holes,title)=>T(x0,y-22,title,'h')+R(x0,y,len*s,26,'up')
    +bands.map(p=>R(x0+p*s,y,1.48*s,26,'band')).join('')
    +holes.map(h=>`<circle cx="${f(x0+h*s)}" cy="${y+13}" r="5" class="hole"/>`+T(x0+h*s,y-6,h,'b','middle')).join('');
  VIS.install[2]=SV(640,235,
   row(52,33.5,[2.55,18.55],[8,14,27],'Upright A: holes in the front edge, from the bottom end')
   +row(140,49.5,[2.55,18.55,34.55],[7,14,27,42],'Upright B')
   +T(x0,196,'Amber = dados. Every hole sits at least 2-1/2 in clear of a dado.','m')
   +T(x0,214,'Drill 3/16 in clearance holes, then counterbore the front 1/2 in.','m'),
   'Screw hole positions along upright A and upright B, clear of the dado bands');
})();

/* install 4: screw section */
VIS.install[3]=SV(640,240,
  T(40,26,'Section through the wall (view from the side)','h')
  +R(40,60,140,100,'up')+R(180,60,20,100,'gyp')+R(200,60,140,100,'wood')
  +R(40,110,20,20,'cut')+L(52,120,300,120,'screw')+R(48,113,12,14,'head')
  +T(110,52,'upright 3.5 in','m','middle')+T(190,52,'drywall','m','middle')+T(270,52,'stud','m','middle')
  +L(60,182,180,182,'ar2')+T(120,202,'3 in of upright','b','middle')
  +L(182,182,198,182,'ar2')+T(190,222,'1/2 in','b','middle')
  +L(200,182,300,182,'ar2')+T(250,202,'2-1/2 in into stud','b','middle')
  +T(360,100,'6 in screw','b')+T(360,120,'The counterbore sinks the head 1/2 in.','m')+T(360,140,'A 4 in screw would reach only 1/2 in into the stud.','m'),
  'A 6 inch screw passes through the upright and drywall and reaches 2.5 inches into the stud');

/* install 6: dry-slide the shelf */
VIS.install[5]=SV(640,440,
  T(160,22,'Slide in from the front','h','middle')+joint(160,40,56,120)
  +L(300,380,300,240,'ar')
  +T(470,22,'Pushed back against the wall','h','middle')+joint(470,40,56,0)
  +T(470,300,'tongues sit in the dados','m','middle')+T(470,320,'binds? sand the notch, not the dado','m','middle'),
  'Slide each shelf in from the front so each notch passes over its upright until the shelf touches the wall');
