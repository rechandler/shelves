import * as THREE from 'three';

export function init(host){
  const W=138,H=108;
  const renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x14110e);
  const cam=new THREE.PerspectiveCamera(40,1,1,800);

  /* textures */
  function woodTex(base){
    const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');
    g.fillStyle=base;g.fillRect(0,0,512,128);
    for(let i=0;i<220;i++){g.fillStyle=`rgba(${Math.random()<.5?'60,30,10':'255,225,180'},${Math.random()*.10})`;g.fillRect(0,Math.random()*128,512,Math.random()*2+.5)}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
  }
  const FIN={oak:'#c9965a',walnut:'#6a4126'};
  const woodMat=new THREE.MeshStandardMaterial({map:woodTex(FIN.walnut),roughness:.55});
  const endMat=new THREE.MeshStandardMaterial({color:0x9b6b3a,roughness:.7});
  const darkMat=new THREE.MeshStandardMaterial({color:0x1d1d20,roughness:.6,metalness:.3});
  const deskMat=new THREE.MeshStandardMaterial({color:0xd8d2c8,roughness:.6});
  const wallMat=new THREE.MeshStandardMaterial({color:0x5f8366,roughness:.95});

  const box=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);scene.add(o);return o};
  /* room: single-sided planes so walls vanish when viewed from outside */
  const plane=(w,h,pos,rot,m)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(...pos);o.rotation.set(...rot);scene.add(o)};
  const Z=200,zc=95;
  plane(W,Z,[W/2,0,zc],[-Math.PI/2,0,0],new THREE.MeshStandardMaterial({color:0x8d7a68,roughness:.9}));      // floor
  plane(W,Z,[W/2,H,zc],[Math.PI/2,0,0],new THREE.MeshStandardMaterial({color:0xe9e5dd,roughness:1}));        // ceiling
  plane(W,H,[W/2,H/2,0],[0,0,0],wallMat);                                                                    // back wall
  plane(Z,H,[0,H/2,zc],[0,Math.PI/2,0],wallMat);                                                             // left wall
  plane(Z,H,[W,H/2,zc],[0,-Math.PI/2,0],wallMat);                                                            // right wall
  // window on left wall
  const win=box(.3,50,34,.3,62,22,new THREE.MeshStandardMaterial({color:0xcfe6ff,emissive:0xaed0ff,emissiveIntensity:.5}));
  box(W,3,.6,W/2,1.5,.2,new THREE.MeshStandardMaterial({color:0xe8e4dc})); // baseboard

  /* shelving */
  const t=1.45;
  const uprights=[[16,74],[32,74],[64,58],[96,58],[128,58]];
  uprights.forEach(([c,b])=>{box(t,107.5-b,3.5,c,(107.5+b)/2,1.75,woodMat)});
  const shelves=[[14,134,94],[14,134,78],[62,132,62]];
  const leds=[];
  shelves.forEach(([a,b,top])=>{
    box(b-a,t,7.25,(a+b)/2,top-t/2,3.625,woodMat);
    box(b-a,t,.02,(a+b)/2,top-t/2,7.26,endMat);
    const len=b-a-4;
    const strip=box(len,.25,.6,(a+b)/2,top-t-.15,5.6,new THREE.MeshBasicMaterial({color:0xffd9a0}));
    leds.push(strip);
    for(let i=0;i<5;i++){const L=new THREE.PointLight(0xffd9a0,0,70,1.6);L.position.set(a+2+len*(i+.5)/5,top-t-2,5);scene.add(L);leds.push(L)}
  });

  /* desk (left) */
  const desk=new THREE.Group();scene.add(desk);
  const dTop=new THREE.Mesh(new THREE.BoxGeometry(58,1.2,30),deskMat);dTop.position.set(37,0,17);desk.add(dTop);
  const legs=[];[10,64].forEach(x=>{const l=new THREE.Mesh(new THREE.BoxGeometry(2,1,24),darkMat);l.position.set(x,0,17);desk.add(l);legs.push(l)});
  const mon=new THREE.Group();desk.add(mon);
  const screen=new THREE.Mesh(new THREE.BoxGeometry(44,18,1.2),new THREE.MeshStandardMaterial({color:0x0b0b0d,emissive:0x16324d,emissiveIntensity:.6}));screen.position.set(37,11,8);mon.add(screen);
  const stand=new THREE.Mesh(new THREE.BoxGeometry(2,4,2),darkMat);stand.position.set(37,2.6,8);mon.add(stand);
  function setDesk(h){dTop.position.y=h;legs.forEach(l=>{l.scale.y=h;l.position.y=h/2});mon.position.y=h}
  setDesk(29);

  /* sim rig (right, 35 in from desk, monitor 6 in from wall) */
  const rig=new THREE.Group();scene.add(rig);
  const g9=new THREE.Mesh(new THREE.BoxGeometry(47,14,2),new THREE.MeshStandardMaterial({color:0x0b0b0d,emissive:0x2a1a45,emissiveIntensity:.7}));g9.position.set(114,40,7);rig.add(g9);
  const g9s=new THREE.Mesh(new THREE.BoxGeometry(2,26,2),darkMat);g9s.position.set(114,20,7);rig.add(g9s);
  const rb=(w,h,d,x,y,z,m=darkMat)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);rig.add(o)};
  rb(24,2,60,114,2,40);               // base
  rb(18,4,18,114,10,52,new THREE.MeshStandardMaterial({color:0x7a1c1c,roughness:.8})); // seat bottom
  rb(18,22,4,114,18,62,new THREE.MeshStandardMaterial({color:0x7a1c1c,roughness:.8})); // seat back
  rb(8,10,8,114,12,26);               // wheel base
  const wheel=new THREE.Mesh(new THREE.TorusGeometry(5,.6,10,28),darkMat);wheel.position.set(114,24,22);wheel.rotation.x=.9;rig.add(wheel);
  rb(14,3,6,114,2,12);                // pedals

  /* lights */
  const amb=new THREE.HemisphereLight(0xffffff,0x443322,.9);scene.add(amb);
  const dir=new THREE.DirectionalLight(0xffffff,.7);dir.position.set(40,90,160);scene.add(dir);

  /* state + ui */
  const st={led:true,color:'#ffd9a0',bright:1,finish:'walnut',az:0,r:190,sit:true};
  function applyLed(){
    const c=new THREE.Color(st.color);
    leds.forEach(o=>{if(o.isLight){o.color=c;o.intensity=st.led?st.bright*130:0}else{o.material.color=c.clone().multiplyScalar(st.led?1:.15)}});
  }
  function applyAll(){
    applyLed();
    woodMat.map=woodTex(FIN[st.finish]);woodMat.needsUpdate=true;
    amb.intensity=st.led?.9:1.4;
    setDesk(st.sit?29:46);
  }
  const ui=document.createElement('div');ui.className='r3-ui';
  ui.innerHTML=`<label>View <input type="range" id="r3az" min="-60" max="60" value="0"></label>
  <label>Zoom <input type="range" id="r3z" min="90" max="320" value="190"></label>
  <button data-a="led" class="on">LEDs on</button>
  <button data-a="color" data-v="#ffd9a0" class="on">Warm</button><button data-a="color" data-v="#ffffff">Neutral</button><button data-a="color" data-v="#bcd8ff">Cool</button>
  <button data-a="finish" data-v="walnut" class="on">Walnut stain</button><button data-a="finish" data-v="oak">Natural oak</button>
  <button data-a="desk" data-v="sit" class="on">Desk sitting</button><button data-a="desk" data-v="stand">Desk standing</button>`;
  host.appendChild(ui);
  ui.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const a=b.dataset.a,v=b.dataset.v;
    if(a==='led'){st.led=!st.led;b.classList.toggle('on',st.led);b.textContent=st.led?'LEDs on':'LEDs off'}
    else{ui.querySelectorAll(`button[data-a="${a}"]`).forEach(x=>x.classList.toggle('on',x===b));
      if(a==='color')st.color=v;if(a==='finish')st.finish=v;if(a==='desk')st.sit=v==='sit'}
    applyAll();
  });
  ui.querySelector('#r3az').oninput=e=>st.az=+e.target.value;
  ui.querySelector('#r3z').oninput=e=>st.r=+e.target.value;
  applyAll();

  /* orbit by drag */
  let drag=null,pol=.08;
  const cv=renderer.domElement;
  cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointerup',()=>drag=null);
  cv.addEventListener('pointermove',e=>{if(!drag)return;
    st.az=Math.max(-70,Math.min(70,st.az+(e.clientX-drag[0])*.25));pol=Math.max(-.15,Math.min(.7,pol+(e.clientY-drag[1])*.004));
    drag=[e.clientX,e.clientY];ui.querySelector('#r3az').value=st.az});
  cv.addEventListener('wheel',e=>{e.preventDefault();st.r=Math.max(90,Math.min(320,st.r+e.deltaY*.2));ui.querySelector('#r3z').value=st.r},{passive:false});

  function size(){const w=host.clientWidth,h=Math.max(360,Math.round(w*.62));renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();cv.style.height=h+'px'}
  new ResizeObserver(size).observe(host);size();

  function frame(){
    const az=st.az*Math.PI/180,target=new THREE.Vector3(W/2,56,6);
    cam.position.set(target.x+Math.sin(az)*st.r,target.y+Math.sin(pol)*st.r*.9+8,target.z+Math.cos(az)*Math.cos(pol)*st.r);
    cam.lookAt(target);
    renderer.render(scene,cam);
  }
  let run=true;
  function loop(){if(run&&host.offsetParent!==null)frame();requestAnimationFrame(loop)}
  loop();
  return {frame};
}
