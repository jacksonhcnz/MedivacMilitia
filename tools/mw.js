// ---------------- Story missions: each one is its own place built around a rail lane ----------------
// Lane space: the rail runs along -z from the mission origin at x=0 (the safe edge of the street). Enemies and their
// cover sit to the right (x 1.2..17). Nothing solid is ever on the rail line except the player's own cover, which the
// rail side-steps around after each fight.
const MTHEME=['motel','skyway','market','roof','plaza'],MSTOP=[14,44,74],MBOSS=104,MEND=150;
const MW={};let curMW=null;
const MY={skyway:12,roof:0};
function roofY(s){const R=[[-30,30,22],[36,62,24],[68,96,23],[102,180,26]];for(let i=0;i<R.length;i++){const [a,b,y]=R[i];if(s<=b)return s>=a?y:R[i-1][2]+(y-R[i-1][2])*(s-R[i-1][1])/(a-R[i-1][1])}return 26}
const laneY=(M,s)=>M.theme==='roof'?roofY(s):(MY[M.theme]||0);
function laneOff(M,s){const K=M.knots;if(K){if(s<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){const [b,xb]=K[i];if(s<=b){const [a,xa]=K[i-1],u=(s-a)/(b-a);return xa+(xb-xa)*u*u*(3-2*u)}}return K[K.length-1][1]}for(const s0 of M.stopS){const t=s-s0;if(t<0||t>5.2)continue;const sm=u=>u*u*(3-2*u);return t<1.1?-1.9*sm(t/1.1):t<2.5?-1.9:-1.9*(1-sm((t-2.5)/2.7))}return 0}
const MT=new THREE.Vector3(0,0,-1),MR=new THREE.Vector3(1,0,0);
function missionFrame(M,d){const s=d,P=new THREE.Vector3(M.ox+laneOff(M,s),laneY(M,s),-s);return{P,T:MT.clone(),R:MR.clone()}}
// lane transform for the shared encounter layouts: push everything right of the rail with clearance
const HW={car2:1.1,stall:1.35,hut:1.1,hvac:1.35,vent:.75,truck:1.35,works:.9,van:1.1,vend:.55,crate:.7,car:2.85,pillar:.45,stack:1.3,barrier:1.5,perch:1.6,sofa:.8,fridge:.4,cart:.55};
function laneLayout(cv,slots,theme){const moved=[];const cars=cv.filter(c=>c[0]==='car');const roof=theme==='roof',RM=roof?{pillar:'hut',stack:'hvac',crate:'vent',car:'hvac',barrier:'vent'}:theme==='market'?{pillar:'stall',stack:'stall',barrier:'stall'}:{pillar:'van',stack:'truck',crate:'car2',barrier:'car2'};const out=cv.map(([t,x,z,h])=>{t=RM[t]||t;let nx=6.5+x*.85;const hw=HW[t]||1;if(nx-hw<1.3)nx=1.3+hw;moved.push([x,z,nx-x]);return[t,nx,z,h]});
  const mv=(x,z)=>{let best=null,bd=2.6;for(const [cx,cz,dx] of moved){const d=Math.hypot(cx-x,cz-z);if(d<bd){bd=d;best=dx}}return best===null?6.5+x*.85-x:best};
  return{cv:out,slots:slots.map(p=>{const q=[...p];q[0]=Math.max(1.2,p[0]+mv(p[0],p[1]));const c=roof?null:cars.find(c=>Math.abs(c[1]-p[0])<3&&p[1]>c[2]&&p[1]-c[2]<1.6);if(c){const k=cv.indexOf(c),cx=out[k][1],sd=p[0]<c[1]?-1:1;q[0]=Math.max(1.3,cx+sd*3.15);q[1]=p[1]+.3;q[2]=sd<0?'left':'right'}
    const pl=cv.find(c=>c[0]==='pillar'&&Math.hypot(c[1]-p[0],c[2]-p[1])<1.6);if(pl&&p[2]!=='up'){const k=cv.indexOf(pl);q[0]=out[k][1]+Math.sign(p[0]-pl[1]||1)*1.45}
    const st_=cv.find(c=>c[0]==='stack'&&Math.hypot(c[1]-p[0],c[2]-p[1])<1.6);if(st_)q[3]=3.05;return q})}}
function setupMissionLanes(){MISSIONS.forEach((M,i)=>{if(M.tower)return;M.theme=MTHEME[i];M.ox=6000*(i+1);M.start=-8;M.endD=MEND;M.stopS=[...MSTOP,MBOSS];
  const P2=PERCH.map(p=>[M.theme==='roof'?23.6:Math.max(3,6.5+p[0]*.85),p[1],p[2]]);M.perch=P2;
  M.stopObjs.forEach((st,j)=>{st.d=M.stopS[j]-.01;
    if(st.boss){const lb=laneLayout(st.boss.cv,st.boss.slots,M.theme);st.boss.cv=lb.cv;st.boss.slots=lb.slots;st.cv=lb.cv;st.boss.d=st.d;
      if(st.boss.b==='perch'){st.cv=st.cv.filter(c=>c[0]!=='perch').concat(P2.map(p=>['perch',p[0],p[1],p[2]]));st.boss.cv=st.cv}}
    if(st.boss&&!st.boss.pos&&st.boss.b!=='perch')st.boss.pos=st.boss.b==='flyer'?[7,16,'fly',6]:[7,16.5,'up'];
    else if(!st.boss){const lay=LAYOUTS[st.lay],lb=laneLayout(lay.cv,lay.slots,M.theme);const map=new Map(lay.slots.map((s,k)=>[s.join(),lb.slots[k]]));
      st.cv=lb.cv.concat(st.cv.filter(c=>c[0]==='perch').map((c,k)=>['perch',P2[k%P2.length][0],c[2],c[3]]));
      for(const s of st.sp){const p=s.pos;if(p[2]==='fly'){s.pos=[6.5+p[0]*.85,p[1],'fly',p[3]];continue}
        const m=map.get(p.join());if(m){s.pos=m;continue}const pi=PERCH.findIndex(q=>Math.abs(q[0]-p[0])<.01&&Math.abs(q[1]+.25-p[1])<.01);if(pi>=0){s.pos=[P2[pi][0],p[1],p[2],p[3]];continue}
        s.pos=[Math.max(1.3,6.5+p[0]*.85),p[1],p[2],p[3]]}}
    if(M.theme==='roof'){const dy=z=>roofY(st.d+z)-roofY(st.d);for(const s of st.sp||[])if(!((s.pos[3]||0)>=5))s.pos=[s.pos[0],s.pos[1],s.pos[2],(s.pos[3]||0)+dy(s.pos[1])];if(st.boss){st.boss.slots=st.boss.slots.map(q=>[q[0],q[1],q[2],(q[3]||0)+dy(q[1])])}}})})}
// ---- shared prop builders (static-batched) ----
const L0=(M,x,s,y=0,ry=0)=>mtx(null,M.ox+x,y,-s,ry);
function sbCar(M,x,s,y,ry,col,wreck){const b=L0(M,x,s,y,ry).multiply(new THREE.Matrix4().makeScale(1.25,1.25,1.25)),cm=mat(col),dk=mat(0x151618);
  sbox(b,4.5,.62,1.9,cm,0,.68,0);sbox(b,1.9,.48,1.7,cm,wreck?.3:0,1.22,0);sbox(b,1.94,.36,1.72,mat(wreck?0x111111:0x1e2a30),wreck?.3:0,1.22,0);
  for(const [wx,wz] of [[1.45,.92],[-1.45,.92],[1.45,-.92],[-1.45,-.92]])SB.add(GC.wheel||(GC.wheel=new THREE.CylinderGeometry(.36,.36,.28,12)),dk,mtx(b,wx,.36,wz,0,Math.PI/2));
  sbox(b,.08,.16,1.5,glow('#ff2a2a'),2.26,.8,0);sbox(b,.08,.12,1.4,glow('#fff4d8'),-2.26,.78,0)}
let VEND=null,STRIPE=null,MEDTEX=null;
function mwTextures(){if(VEND)return;
  VEND=['#d8342e','#2a7fd4','#e8b020','#2fae7a'].map((c,i)=>canvasTex(128,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle='#101418';x.fillRect(10,26,w-20,150);
    for(let r=0;r<4;r++)for(let k=0;k<4;k++){x.fillStyle=['#ff5a4a','#ffd24a','#4ac8ff','#7aff8a','#ffffff'][(r*4+k+i)%5];x.fillRect(16+k*25,34+r*36,16,26)}
    x.fillStyle='#fff';x.font='900 20px Orbitron,sans-serif';x.textAlign='center';x.fillText(['FIZZ-KO','AQUA 9','RAMEN GO','KOMBU'][i],w/2,20);x.fillStyle='#202428';x.fillRect(84,190,30,40);x.fillStyle='#000';x.fillRect(20,200,50,12)}));
  STRIPE=[['#d8342e','#f4ead8'],['#2a8a7a','#f4ead8'],['#e8a020','#3a2a20'],['#3a5ac8','#f4ead8']].map(([a,b])=>{const t=canvasTex(128,32,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*16,0,16,h)}x.fillStyle=a;for(let i=0;i<8;i++){x.beginPath();x.arc(i*16+8,h-2,8,0,Math.PI);x.fill()}});return t});
  MEDTEX=shieldTex}
const texMat=new Map();const tmat=t=>texMat.get(t)||(texMat.set(t,new THREE.MeshLambertMaterial({map:t})),texMat.get(t));
const tglow=t=>texMat.get('g'+t.uuid)||(texMat.set('g'+t.uuid,new THREE.MeshBasicMaterial({map:t,toneMapped:false})),texMat.get('g'+t.uuid));
// road-only props: box trucks, buses, roadworks
function sbTruck(M,x,s,y,ry){const b=L0(M,x,s,y,ry),bx=mat(pick([0xe8e4da,0xd8a020,0x2a5ab8,0xc8402a])),dk=mat(0x1a1c1e);sbox(b,2.5,2.4,5.2,bx,0,1.95,-.6);sbox(b,2.4,1.9,1.8,mat(0x3a3e44),0,1.35,2.6);sbox(b,2.42,.6,1.2,mat(0x1e2a30),0,1.95,2.9);
  for(const z of [-2.4,-1.2,2.6])for(const sx of [-1,1])SB.add(GC.wheel2||(GC.wheel2=new THREE.CylinderGeometry(.55,.55,.4,12)),dk,mtx(b,sx*1.15,.5,z,0,0,Math.PI/2));sbox(b,2.3,.15,.15,glow('#ff2a2a'),0,.9,-3.22)}
function sbBus(M,x,s,y,ry){const b=L0(M,x,s,y,ry),bm=mat(pick([0xd8402a,0x2b8a92,0xe8b020])),dk=mat(0x1a1c1e);sbox(b,2.6,2.7,11,bm,0,1.75,0);sbox(b,2.62,.9,10,mat(0x1e2a30),0,2.25,.3);sbox(b,2.64,.2,11.02,mat(0xe8e4da),0,1.4,0);
  for(const z of [-3.8,3.8])for(const sx of [-1,1])SB.add(GC.wheel2||(GC.wheel2=new THREE.CylinderGeometry(.55,.55,.4,12)),dk,mtx(b,sx*1.2,.5,z,0,0,Math.PI/2))}
function sbWorks(M,x,s,y){const b=L0(M,x,s,y,rnd(-.3,.3));for(let i=-1;i<=1;i++)sbox(b,1.2,.9,.5,mat(i?0xff6a1a:0xf4f0e8),i*1.25,.45,0);
  for(let i=0;i<5;i++)SB.add(GC.cone||(GC.cone=new THREE.ConeGeometry(.2,.7,10)),mat(0xff6a1a),mtx(b,rnd(-2,2),.35,rnd(-1.6,-.6)));sbox(b,.1,1.4,.1,mat(0x3a3a3a),2,.7,.6);sbox(b,.9,.7,.05,mat(0xffc21a),2,1.5,.62)}
function sbVend(M,x,s,y,ry){const b=L0(M,x,s,y,ry),t=fpick(VEND);sbox(b,1,1.95,.8,mat(0x2a2c30),0,.975,0);SB.add(new THREE.PlaneGeometry(.92,1.84),tglow(t),mtx(b,0,.98,.41))}
function sbStall(M,x,s,y,ry,food){const b=L0(M,x,s,y,ry),wood=mat(fpick([0x6a4a2a,0x8a5a32,0x5a5a5a])),aw=tmat(fpick(STRIPE));
  sbox(b,2.6,1,1,wood,0,.5,0);sbox(b,2.7,.08,1.1,mat(0xd8d2c4),0,1.02,0);for(const px of [-1.25,1.25])for(const pz of [-.45,.45])sbox(b,.08,2.5,.08,mat(0x3a3a3a),px,1.25,pz);
  SB.add(new THREE.BoxGeometry(2.9,.06,1.6),aw,mtx(b,0,2.55,.25,0,-.25));SB.add(new THREE.PlaneGeometry(2.9,.32),aw,mtx(b,0,2.32,1.05));
  for(let i=0;i<5;i++)sbox(b,rnd(.2,.4),rnd(.12,.3),rnd(.2,.35),mat(pick(food?[0xd8a040,0xc8402a,0xf0e0b0,0x6a3a1a,0x8ac040]:[0x3a6a8a,0xd8d2c4,0x8a3a6a,0xe0c040])),rnd(-1.1,1.1),1.12,rnd(-.3,.3));
  if(food){SB.add(new THREE.CylinderGeometry(.28,.28,.3,10),mat(0x3a3a3a),mtx(b,-.8,1.2,-.2));sbox(b,.8,.5,.5,mat(0x8a8a8a),.6,1.3,-.2)}
  sbox(b,.4,.5,.4,glow(fpick(['#ff3b3b','#ffb020','#ff6ad5'])),0,2.15,.6)}
function sbUmb(M,x,s,y,ry){const b=L0(M,x,s,y,ry),yc=fpick([0xf2c21a,0xf2c21a,0xf2c21a,0xe8a018,0xf0d040]),wd=mat(fpick([0x6a4a2a,0x8a5a32,0x5a5a5a,0xd8d2c4]));
  sbox(b,1,.9,2.4,wd,0,.45,0);sbox(b,1.1,.06,2.5,mat(0xe8e0d0),0,.93,0);for(let i=0;i<6;i++)sbox(b,rnd(.15,.3),rnd(.1,.25),rnd(.2,.4),mat(pick([0xd8a040,0xc8402a,0xf0e0b0,0x6a3a1a,0x8ac040,0xff8a6a,0x3a6a8a])),rnd(-.35,.35),1.03,rnd(-1.05,1.05));
  sbox(b,.08,2.6,.08,mat(0x3a3a3a),0,1.3,0);for(const pz of [-1.4,1.4])for(const px of [-1.4,1.4])sbox(b,.05,2.25,.05,mat(0x6a6a6a),px,1.12,pz);
  SB.add(GC.umb||(GC.umb=new THREE.ConeGeometry(2.15,.75,4,1)),mat(yc),mtx(b,0,2.62,0,Math.PI/4));SB.add(GC.umbE||(GC.umbE=new THREE.BoxGeometry(3,.22,3)),mat(yc),mtx(b,0,2.2,0));
  sbox(b,2.2,.05,.05,glow('#fff2c8'),0,2.05,0);sbox(b,.05,.05,2.2,glow('#fff2c8'),0,2.05,0);for(let i=0;i<3;i++)sbox(b,.14,.14,.14,glow('#ffe7a0'),0,1.98,-.8+i*.8);
  const w=curMW;for(const [hw,hh,hd,hy] of [[1,.95,2.4,.47],[3,.9,3,2.5]]){const h=new THREE.Mesh(bg(hw,hh,hd),hitboxMat);h.position.set(M.ox+x,y+hy,-s);h.rotation.y=ry;w.G.add(h);w.solids.push(h)}}
function sbBlock(M,x0,x1,s0,s1,hmin,hmax,y=0){const facs=MW.facs;let s=s0;while(s<s1){const len=rnd(9,16),H=rnd(hmin,hmax),w=x1-x0,b=L0(M,(x0+x1)/2,s+len/2,y);
    SB.add(boxG(w,H,len,6,6,rand(),0),pick(facs),mtx(b,0,H/2,0));if(rand()<.6)sbox(b,w+1,rnd(2,4),len+1,pick(MW.acc),0,H+1,0);
    if(rand()<.5){const r=pick(VS);SB.add(planeA(1.6,6.4,r),atlasMat,mtx(b,x0<0?w/2+.1:-w/2-.1,rnd(5,Math.max(6,H-6)),0,x0<0?Math.PI/2:-Math.PI/2))}
    if(rand()<.35&&H>20){const r=pick(AD),bw=r.wide?9:6,bh=r.wide?6:9;SB.add(planeA(bw,bh,r),atlasMat,mtx(b,x0<0?w/2+.2:-w/2-.2,rnd(8,H-bh),0,x0<0?Math.PI/2:-Math.PI/2))}
    s+=len+rnd(.5,2.5)}}
// medevac squad: carriers, medics, casualties (static, decorative)
function sbCarrier(M,x,s,y,ry){const b=L0(M,x,s,y,ry),wh=mat(0xe8e4da),tl=mat(0x2b8a92),dk=mat(0x1a1c1e);
  sbox(b,2.7,1.9,7,wh,0,1.6,0);sbox(b,2.5,.9,2.2,wh,0,2.9,2.2);sbox(b,2.52,.5,1.2,mat(0x1e2a30),0,2.95,3.35);sbox(b,2.74,.35,7.02,tl,0,1.1,0);sbox(b,2.74,.08,7.02,mat(0xff6a2b),0,1.32,0);
  for(const z of [-2.4,0,2.4])for(const sx of [-1,1])SB.add(GC.wheel2||(GC.wheel2=new THREE.CylinderGeometry(.55,.55,.4,12)),dk,mtx(b,sx*1.3,.55,z,0,0,Math.PI/2));
  sbox(b,1.2,.12,.3,glow('#4ab4ff'),-.5,3.4,2.4);sbox(b,1.2,.12,.3,glow('#ff6a2b'),.5,3.4,2.4);SB.add(new THREE.BoxGeometry(2.3,.1,2.6),mat(0x6a6e72),mtx(b,0,.5,-4.4,0,-.38));
  for(const sx of [-1,1])SB.add(new THREE.PlaneGeometry(1.3,1.9),new THREE.MeshBasicMaterial({map:MEDTEX,transparent:true,toneMapped:false}),mtx(b,sx*1.36,1.9,-.8,sx*Math.PI/2))}
function sbMedic(M,x,s,y,ry,pose){const b=L0(M,x,s,y,ry),wh=mat(0xe8e4da),tl=mat(0x2b8a92),sk=mat(0xc08a6a),dk=mat(0x24282c);const kn=pose==='kneel';
  if(kn){sbox(b,.32,.18,.5,dk,0,.09,.05);sbox(b,.32,.45,.2,dk,0,.32,-.15)}else{sbox(b,.15,.82,.18,dk,-.1,.41,0);sbox(b,.15,.82,.18,dk,.1,.41,0)}
  const by=kn?.55:.82;sbox(b,.46,.6,.28,wh,0,by+.3,0);sbox(b,.48,.22,.3,tl,0,by+.42,0);sbox(b,.3,.18,.04,glow('#ff6a2b'),0,by+.4,-.16);sbox(b,.12,.55,.14,wh,-.3,by+.25,kn?.2:0);sbox(b,.12,.55,.14,wh,.3,by+.25,kn?.2:0);
  sbox(b,.24,.26,.24,sk,0,by+.75,0);sbox(b,.3,.16,.3,tl,0,by+.9,0);sbox(b,.26,.06,.04,glow('#35f0e0'),0,by+.78,.13)}
function sbCasualty(M,x,s,y,ry){const b=L0(M,x,s,y,ry);sbox(b,.6,.1,2,mat(0xd8402a),0,.3,0);for(const sx of [-.3,.3])for(const sz of [-.9,.9])sbox(b,.05,.28,.05,mat(0x3a3a3a),sx,.14,sz);
  sbox(b,.45,.25,1.2,mat(pick(S.civ)[0]),0,.48,-.1);sbox(b,.22,.2,.22,mat(0xc08a6a),0,.48,.65);sbox(b,.5,.08,.5,mat(0xe8e4da),0,.62,-.1)}
function squadScene(M,s,side){const x=side;sbCarrier(M,x+5,s,laneY(M,s),0);sbMedic(M,x+2.6,s-3,laneY(M,s),Math.PI/2,'stand');sbCasualty(M,x+2.2,s+1.5,laneY(M,s),0);sbMedic(M,x+3.1,s+1.5,laneY(M,s),-Math.PI/2,'kneel');sbMedic(M,x+7.6,s+.5,laneY(M,s),-Math.PI/2,'stand')}
// the player's own cover at each stop: built into the scene, never pops in
function playerCover(M,s,px=0){const y=laneY(M,s),b=L0(M,px,s+1.3,y),t=M.theme,list=curMW.solids;const box=(w,h,d,m,px,py,pz)=>{const me=new THREE.Mesh(bg(w,h,d),m);me.position.set(px,py,pz);me.castShadow=me.receiveShadow=true;g.add(me);list.push(me)};
  const g=new THREE.Group();g.position.set(M.ox+px,y,-(s+1.3));curMW.G.add(g);
  if(t==='skyway'){const cm=mat(pick([0xc8402a,0x2a5ab8,0xe8e4da]));box(1.8,.72,.8,cm,0,.5,-.15);box(1.82,.18,.2,mat(0x1a1c1e),0,.26,.28);box(1.4,.2,.6,cm,0,.95,-.3);for(const x of [-.62,.62])box(.32,.12,.04,glow('#fff4d8'),x,.66,.26)}
  else if(t==='plaza'){const cm=mat(pick([0x1c1e22,0xe8e4da,0x2a5ab8]));box(1.8,.72,.8,cm,0,.5,-.15);box(1.82,.18,.2,mat(0x1a1c1e),0,.26,.28);box(1.4,.2,.6,cm,0,.95,-.3);for(const x of [-.62,.62])box(.32,.12,.04,glow('#fff4d8'),x,.66,.26)}
  else if(t==='roof'){box(1.6,1.0,.9,mat(0x9a9a92),0,.5,0);box(1.4,.06,.7,mat(0x3a3a3a),0,1.03,0)}
  else if(t==='market'){box(1.6,1.0,.6,mat(0x6a4a2a),0,.5,0);box(1.7,.08,.7,mat(0xd8d2c4),0,1.02,0)}
  else{box(1.6,.95,.6,mat(0x9a7a4a),0,.48,0);box(1.62,.08,.62,mat(0x2a2c2e),0,.2,0)}}
// sniper spots: real elevated walkways across the street (skybridge, sign gantry, billboard catwalk), never bare towers
function walkway(M,s0,z0,z1,h){const t=M.theme,base=laneY(M,s0),y=base+h,zc=(z0+z1)/2+.25,dep=z1-z0+2.8,list=curMW.solids,g=new THREE.Group();g.position.set(M.ox,0,-(s0+zc));curMW.G.add(g);
  const box=(w,hh,d,m,x,yy,z,solid)=>{const me=new THREE.Mesh(bg(w,hh,d),m);me.position.set(x,yy,z);me.castShadow=me.receiveShadow=true;g.add(me);if(solid)list.push(me);return me};
  if(t==='roof'){const Hb=y+rnd(5,12),bm=new THREE.Mesh(boxG(7,Hb,dep+8,6,6,rand(),0),pick(MW.facs));bm.position.set(28,Hb/2,0);bm.castShadow=bm.receiveShadow=true;g.add(bm);
    box(1.7,.3,dep,mat(0x8a867c),23.7,y-.15,0,true);box(.08,1.05,dep,mat(0x6a8a9a),22.9,y+.52,0,true).material=new THREE.MeshLambertMaterial({color:0x8ab8d0,transparent:true,opacity:.45});box(.1,.08,dep+.1,mat(0x3a3e44),22.9,y+1.08,0);
    for(const z of [-dep/2,dep/2])box(1.7,1.05,.08,mat(0x3a3e44),23.7,y+.52,z,true);box(1.9,.12,dep+.4,mat(0x3a3e44),23.6,y+2.9,0);
    for(let z=-dep/2+1.2;z<dep/2-.6;z+=2.6){box(.06,2.1,1,mat(0x1e2226),24.47,y+1.05,z);box(.05,.9,1.1,glow('#ffd9a0'),24.47,y+3.9,z)}return}
  const x0=-3.6,x1=t==='skyway'?17.6:t==='roof'?22:19.5,w=x1-x0,xc=(x0+x1)/2,gnd=t==='roof'?laneY(M,s0+zc):t==='skyway'?base:0;
  const deckM=mat(t==='skyway'?0x5a5e62:t==='motel'?0x6a6e72:0xb8b2a8),railM=mat(t==='skyway'||t==='motel'?0x3a3e44:0xc8c2b4);
  box(w,.35,dep,deckM,xc,y-.18,0,true);box(w,1.05,.2,railM,xc,y+.52,dep/2-.1,true);box(w,.1,.24,mat(0xffc21a),xc,y+1.08,dep/2-.1);box(w,1.05,.12,railM,xc,y+.52,-dep/2+.06);
  for(const x of [x0+.3,x1-.3])for(const z of [-dep/2+.3,dep/2-.3])box(.35,y-gnd,.35,mat(0x4a4e52),x,gnd+(y-gnd)/2,z);
  if(t==='skyway'){const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,1.8),tglow(MW.gant));sg.position.set(4,y+2.2,dep/2+.02);g.add(sg);box(6.2,2,.15,mat(0x3a3e44),4,y+2.2,dep/2-.08);box(.2,2.4,.2,mat(0x4a4e52),1.2,y+1.2,dep/2-.2);box(.2,2.4,.2,mat(0x4a4e52),6.8,y+1.2,dep/2-.2)}
  else if(t==='motel'){const r=AD[0],bw=r.wide?10:7,bh=r.wide?6.6:9.5,pl=new THREE.Mesh(planeA(bw,bh,r),atlasMat);pl.position.set(8,y+bh/2+.3,-dep/2+.22);g.add(pl);box(bw+.4,bh+.4,.3,mat(0x2a2c2e),8,y+bh/2+.3,-dep/2+.05)}
  else{box(w,.25,dep,mat(0x8a867c),xc,y+3.2,0);for(const x of [x0+.3,xc,x1-.3])box(.2,3,.2,railM,x,y+1.7,dep/2-.1);box(w,.6,.1,glow('#35d6c8'),xc,y+3.0,dep/2)}}
function buildMissionWorld(M){mwTextures();const G=new THREE.Group();G.visible=false;scene.add(G);const W={G,solids:[],boxes:[]};MW[M.theme]=W;curMW=W;const saveS=solids;solids=W.solids;SB.add=function(g,m,mx){if(!g.boundingBox)g.computeBoundingBox();W.boxes.push(g.boundingBox.clone().applyMatrix4(mx));return Batch.prototype.add.call(this,g,m,mx)};
  if(!MW.facs){MW.facs=Object.keys(FAC).map(k=>new THREE.MeshLambertMaterial({map:facadeTex(k)}));MW.acc=[mat(0xc8432e),mat(0x2f8f8a),mat(0xd8d2c4),mat(0xe07a2a),mat(0x3a3e44)];MW.shop=new THREE.MeshLambertMaterial({map:shopTex()});MW.closed=canvasTex(256,68,(x,w,h)=>{x.fillStyle='#d8342e';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(5,5,w-10,h-10);x.fillStyle='#d8342e';x.font='900 30px Orbitron,sans-serif';x.textAlign='center';x.fillText('ROAD CLOSED',w/2,34);x.font='700 18px Rajdhani,sans-serif';x.fillText('NIGHT MARKET · NO VEHICLES',w/2,58)});MW.gant=canvasTex(384,112,(x,w,h)=>{x.fillStyle='#1e6a3a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(6,6,w-12,h-12);x.fillStyle='#fff';x.font='900 34px Orbitron,sans-serif';x.textAlign='center';x.fillText('ARC CENTRAL',w/2,48);x.font='700 28px Rajdhani,sans-serif';x.fillText('SKYWAY 9  ·  EXIT 4 km',w/2,88)})}
  seed=31+M.ox/1000;const sky=new THREE.Mesh(new THREE.SphereGeometry(900,32,16),skyMat);sky.position.set(M.ox,0,-60);sky.renderOrder=-10;G.add(sky);
  const t=M.theme,Y=laneY(M,0),cars=S.car.concat([0xc8402a,0x2a5ab8,0xe8e4da]);
  const ground=(y,col)=>{const g=new THREE.Mesh(new THREE.PlaneGeometry(900,900),mat(col));g.rotation.x=-Math.PI/2;g.position.set(M.ox,y,-60);g.receiveShadow=true;G.add(g)};
  const road=(x0,x1,y)=>{const m=new THREE.MeshLambertMaterial({map:asphaltTex(false)});m.map.wrapT=THREE.RepeatWrapping;m.map.repeat.set(1,12);const g=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,220),m);g.rotation.x=-Math.PI/2;g.position.set(M.ox+(x0+x1)/2,y+.02,-70);g.receiveShadow=true;G.add(g)};
  const walk=(x0,x1,y,col=0xb0a898)=>{sbox(null,x1-x0,.16,230,mat(col),M.ox+(x0+x1)/2,y+.08,-70)};
  const stops=M.stopS;const nearStop=s=>stops.some(s0=>s>s0-3&&s<s0+6),zone=s=>(s>-7&&s<10)||stops.some(s0=>s>s0-3&&s<s0+19);
  if(t==='motel'){ground(-.03,0xc8a878);road(1,10,0);walk(-2.6,1,0,0xa89878);
    for(let s=-20;s<160;s+=rnd(6,12))if(!nearStop(s)){const p=[-6-rnd(0,6),s];SB.add(new THREE.IcosahedronGeometry(1,0),mat(pick([0x8a8a4a,0x9a8a5a])),L0(M,p[0],p[1],.2,rand()*3))}
    for(let s=-10;s<150;s+=4)sbox(null,.1,1.2,.1,mat(0x6a5a4a),M.ox-3.4,.6,-s);sbox(null,.05,.05,160,mat(0x6a5a4a),M.ox-3.4,1.05,-70);
    // two-storey motel on the far side with an upper walkway at the encounter height
    {const mt=new THREE.MeshLambertMaterial({map:motelTex()});SB.add(boxG(9,6.2,70,4,3.1,0,0),mt,L0(M,19.5,30,3.1,0));sbox(L0(M,15,30),.25,.25,70,mat(0x6a6e72),0,3.0,0);
      sbox(L0(M,14.6,30),1.8,.2,70,mat(0x2b8a92),0,2.95,0);for(let s=-3;s<66;s+=4)sbox(L0(M,13.8,s),.2,3,.2,mat(0x6a6e72),0,1.5,0);sbox(L0(M,13.8,30),.08,1,70,mat(0x6a6e72),0,3.55,0);
      SB.add(planeA(9,2.2,MOTEL),atlasMat,L0(M,13.5,8,8.2,-Math.PI/2));for(let s=0;s<62;s+=7){if(zone(s+2))continue;sbVend(M,14.2,s+2,0,-Math.PI/2);sbCar(M,11.6,s+4.5,0,0,pick(cars))}}
    for(let s=70;s<150;s+=rnd(10,16))sbBlock(M,18,26,s,s+10,4,9);
    for(let s=-5;s<150;s+=rnd(6,10))if(!zone(s))sbCar(M,rnd(3.6,8),s,0,rand()<.5?Math.PI/2:-Math.PI/2,pick(cars),rand()<.3);
    {const st=[64,95,124];for(const s of st){sbStall(M,rnd(12,15),s,0,-Math.PI/2,true);sbVend(M,16,s+3,0,-Math.PI/2)}}
    squadScene(M,2,3);squadScene(M,38,9)}
  else if(t==='skyway'){ground(-.03,0x6a6a6a);const dy=Y;
    sbox(null,21,1.6,240,mat(0x9a968c),M.ox+7,dy-.8,-70);road(-3,17,dy);walk(-3,-1.2,dy,0x8a8a82);
    for(const x of [-3.15,17.15]){sbox(null,.4,1.1,240,mat(0xb8b2a8),M.ox+x,dy+.55,-70);sbox(null,.42,.1,240,mat(0x6a6e72),M.ox+x,dy+1.12,-70)}
    for(let s=-40;s<190;s+=24){sbox(L0(M,7,s),3,dy-1.6,3,mat(0x8a867c),0,(dy-1.6)/2,0);sbox(L0(M,7,s),20,1,3,mat(0x7a766c),0,dy-2,0)}
    for(let s=-10;s<170;s+=18){for(const x of [-3.2,17.2]){const b=L0(M,x,s,dy);sbox(b,.2,7,.2,mat(0x3a3a3a),0,3.5,0);sbox(b,.6,.15,.35,glow('#fff6d8'),x<0?.4:-.4,6.9,0)}}
    for(let s=-12;s<160;s+=rnd(5,8)){for(let k=0;k<3;k++){const x=[3.4,8,12.8][k]+rnd(-.6,.6);if(zone(s))continue;if(rand()<.75)sbCar(M,x,s+rnd(-1,1),dy,Math.PI/2+rnd(-.35,.35),pick(cars),rand()<.25)}}
    sbBlock(M,-30,-12,-30,170,3,26);sbBlock(M,26,44,-30,170,3,24);for(let s=10;s<170;s+=45){const b=L0(M,7,s,dy);for(const x of [-9.8,10.4])sbox(b,.35,6.6,.35,mat(0x5a5e62),x,3.3,0);sbox(b,20.6,.4,.4,mat(0x5a5e62),.3,6.4,0);SB.add(new THREE.PlaneGeometry(6,1.8),tglow(MW.gant),mtx(b,-4,5.5,.25))}sbBlock(M,-60,-40,-30,170,25,110);sbBlock(M,54,74,-30,170,25,120);for(let s=-30;s<170;s+=rnd(12,20)){sbVend(M,-6,s,0,Math.PI/2);sbStall(M,-9,s+5,0,Math.PI/2,true)}
    squadScene(M,2,3);squadScene(M,38,9)}
  else if(t==='market'){ground(-.03,0x7a7268);road(1,14,0);walk(-6,1,0,0xa8a090);walk(14,20,0,0xa8a090);
    for(let s=-16;s<160;s+=rnd(2.9,5.5)){if(rand()<.15)continue;if(!nearStop(s))sbStall(M,-4.2+rnd(-.4,.2),s,0,Math.PI/2+rnd(-.2,.2),rand()<.6);else sbVend(M,-4,s,0,Math.PI/2)}
    for(let s=-14;s<160;s+=rnd(2.9,5.5)){if(rand()<.15)continue;(rand()<.75?sbStall:sbVend)(M,16.2+rnd(-.2,.4),s,0,-Math.PI/2+rnd(-.2,.2),rand()<.6)}
    for(const s of [-13,153]){for(let x=1.4;x<14;x+=1.25){const b=L0(M,x,s,0);if(Math.round(x/1.25)%3===0){sbox(b,1,.7,1,mat(0x5a5650),0,.35,0);SB.add(GC.bush||(GC.bush=new THREE.IcosahedronGeometry(.5,0)),mat(0x3a6a3a),mtx(b,0,.95,0))}else{SB.add(GC.boll||(GC.boll=new THREE.CylinderGeometry(.12,.14,1,10)),mat(0x2a2c30),mtx(b,0,.5,0));sbox(b,.26,.06,.26,mat(0xd8d2c4),0,.82,0)}}
      const b=L0(M,7.5,s+(s<0?-.6:.6),0);sbox(b,.1,2.2,.1,mat(0x3a3a3a),-1.6,1.1,0);sbox(b,.1,2.2,.1,mat(0x3a3a3a),1.6,1.1,0);SB.add(new THREE.PlaneGeometry(3.4,.9),tglow(MW.closed),mtx(b,0,2.1,s<0?-.06:.06,s<0?Math.PI:0))}
    sbBlock(M,-16,-6.5,-30,170,10,40);sbBlock(M,19.5,30,-30,170,10,45);
    // night market: rows of canopy stalls down the closed road, parked cars along the far kerb; encounter spots stay open
    {const keep=[[3,2,5],[9,38,5],[8,2,5],[14,38,5]];for(const st of M.stopObjs){for(const c of st.cv||[])keep.push([c[1],st.d+c[2],c[0]==='car'?3:1.8]);for(const sp of st.sp||[])keep.push([sp.pos[0],st.d+sp.pos[1],1.3]);if(st.boss)for(const q of st.boss.slots||[])keep.push([q[0],st.d+q[1],1.3])}
      const free=(x,s_,r)=>keep.every(([kx,ks,kr])=>Math.hypot(kx-x,ks-s_)>kr+r);
      for(const x of [5.4,8.9])for(let s=-11;s<150;s+=3.3+rnd(0,.5)){const xx=x+rnd(-.25,.25);if(free(xx,s,1.2))sbUmb(M,xx,s,0,rnd(-.06,.06))}
      for(let s=-10;s<150;s+=rnd(5.2,6.5)){if(rand()<.2||!free(12.6,s,2.2))continue;sbCar(M,12.6,s,0,Math.PI/2+rnd(-.05,.05),pick(cars),false)}}
    const lan=[],wire=[];for(let s=-10;s<160;s+=8){const a=new THREE.Vector3(M.ox-6,6.5,-s),b=new THREE.Vector3(M.ox+19.5,6.5,-s);let pv=a;for(let i=1;i<=10;i++){const p=a.clone().lerp(b,i/10);p.y-=Math.sin(i/10*Math.PI)*1.2;wire.push(pv,p);pv=p;if(i<10){lan.push(p.clone().setY(p.y-.35));wire.push(p,p.clone().setY(p.y-.2))}}sbox(null,.12,.12,.5,mat(0x2a2a2a),M.ox-6.2,6.5,-s);sbox(null,.12,.12,.5,mat(0x2a2a2a),M.ox+19.7,6.5,-s)}
    G.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wire),new THREE.LineBasicMaterial({color:0x1a1a1a})));
    const li=new THREE.InstancedMesh(new THREE.SphereGeometry(.28,10,8),new THREE.MeshLambertMaterial({color:0xd82a2a,emissive:0x701010}),lan.length);lan.forEach((p,i)=>li.setMatrixAt(i,mtx(null,p.x,p.y,p.z,0,0,0,1,1.3,1)));G.add(li);
    squadScene(M,2,3);squadScene(M,38,9)}
  else if(t==='roof'){ground(-.03,0x4a4a4a);road(-40,60,0);
    const R=[[-30,30,22],[36,62,24],[68,96,23],[102,180,26]];
    for(const [a,b,y] of R){const len=b-a,c=(a+b)/2;SB.add(boxG(26,y,len,6,6,rand(),0),pick(MW.facs),L0(M,8.5,c,y/2));sbox(L0(M,8.5,c,y),26.4,.3,len+.4,mat(0x6a6660),0,-.12,0);
      sbox(L0(M,-4.5,c,y),.4,1.05,len,mat(0x8a867c),0,.52,0);sbox(L0(M,21.6,c,y),.4,1.05,len,mat(0x8a867c),0,.52,0);
      for(let s=a+3;s<b-3;s+=rnd(3,6)){if(zone(s))continue;const x=rnd(3,19),k=rand();const B_=L0(M,x,s,y);
        if(k<.35){sbox(B_,1.6,1.1,1.2,mat(0xa8a8a0),0,.55,0);SB.add(new THREE.CylinderGeometry(.45,.45,.1,12),mat(0x3a3a3a),mtx(B_,0,1.12,0))}else if(k<.55){SB.add(new THREE.CylinderGeometry(1.4,1.4,2.6,14),mat(0x8a6a4a),mtx(B_,0,4.3,0));for(const lx of [-1,1])for(const lz of [-1,1])sbox(B_,.15,3,.15,mat(0x3a3a3a),lx,1.5,lz)}
        else if(k<.7){sbox(B_,2,.5,1.4,mat(0x9ab8c8),0,.25,0)}else if(k<.85){sbox(B_,.12,rnd(4,9),.12,mat(0x3a3a3a),0,3,0)}else sbVend(M,x,s,y,-Math.PI/2)}}
    for(let i=0;i<R.length-1;i++){const [,b,y0]=R[i],[a,,y1]=R[i+1];const len=a-b,c=(a+b)/2,ym=(y0+y1)/2;SB.add(new THREE.BoxGeometry(2.6,.15,len+1),mat(0x5a5e62),mtx(L0(M,0,c,ym-.08),0,0,0,0,Math.atan2(y1-y0,len)));
      for(const x of [-1.3,1.3])sbox(L0(M,x,c,ym),.06,.06,len+1,mat(0xffc21a),0,1,0)}
    sbBlock(M,-40,-8,-30,170,18,70);sbBlock(M,26,60,-30,170,30,95);
    for(let s=-30;s<170;s+=rnd(8,14))sbCar(M,rnd(-30,50),s,0,rand()*6,pick(cars));
    sbMedic(M,4.4,0,22,Math.PI/2,'stand');sbCasualty(M,4,4,22,0);sbMedic(M,4.9,4,22,-Math.PI/2,'kneel');sbMedic(M,6,6,22,-Math.PI/2,'stand')}
  else{ground(-.03,0x8a8478);walk(-8,40,0,0xb8b0a0);
    for(let s=-16;s<170;s+=6){sbox(L0(M,-4.2,s),.9,6,.9,mat(0xd8d2c4),0,3,0)}sbox(null,3,.5,190,mat(0xc8c2b4),M.ox-4.8,6.2,-77);
    for(let s=-10;s<160;s+=rnd(5,9)){if(zone(s))continue;const k=rand(),x=rnd(4.5,26);if(k<.4)sbCar(M,x,s,0,Math.PI/2+rnd(-.5,.5),pick([0x1c1e22,0xe8e4da,0x2a5ab8]),rand()<.4);else if(k<.6)sbTruck(M,x+1,s,0,rnd(-.3,.3));else if(k<.8)sbBus(M,x+2,s,0,rnd(-.2,.2));else sbCar(M,x,s,0,rnd(-.3,.3),pick([0x1c1e22,0xe8e4da,0x2a5ab8]),false)}
    for(let s=0;s<160;s+=20)sbVend(M,-3.2,s+3,0,Math.PI/2);
    sbBlock(M,-30,-9,-30,170,20,70);sbBlock(M,44,70,-30,170,30,100);
    {const b=L0(M,14,215);SB.add(boxG(50,40,50,6,6),MW.shop,mtx(b,0,20,0));SB.add(boxG(34,220,34,6,6),MW.facs[0],mtx(b,0,150,0));SB.add(boxG(52,10,52,6,6),MW.acc[0],mtx(b,0,105,0));SB.add(planeA(28,7,TOWER),atlasMat,mtx(b,0,48,25.2))}
    squadScene(M,2,4);squadScene(M,38,12);sbCarrier(M,24,-4,0,.3);sbCarrier(M,14,-20,0,-.2)}
  for(const s of stops)playerCover(M,s);
  // encounter cover from the layouts, already in the scene before you arrive
  for(const st of M.stopObjs){const F=missionFrame(M,st.d),F0={P:new THREE.Vector3(M.ox,laneY(M,st.d),-st.d),T:F.T,R:F.R};const pz=st.cv.filter(c=>c[0]==='perch').map(c=>c[2]);
    if(pz.length){const gs=[];for(const z of pz.sort((a,b)=>a-b)){const g=gs[gs.length-1];if(g&&z-g[1]<3.5)g[1]=z;else gs.push([z,z])}for(const [z0,z1] of gs)walkway(M,st.d,z0,z1,st.cv.find(c=>c[0]==='perch')[3]||7)}
    for(const [type,x,z,h] of st.cv){if(type==='perch')continue;const g=makeCover(type,h||3,t==='motel');g.position.copy(wpos(F0,x,z));
    if(t==='roof')g.position.y=laneY(M,st.d+z);g.rotation.y=yawT(F0);G.add(g)}}
  delete SB.add;G.updateMatrixWorld(true);for(const o of G.children)if(o.isGroup)o.traverse(m=>{if(m.isMesh&&m.material!==hitboxMat)W.boxes.push(new THREE.Box3().setFromObject(m))});weave(M,W);SB.flush(G);solids=saveS;return W}
function weave(M,W){const bx=W.boxes.filter(b=>b.min.x<M.ox+5.2&&b.max.x>M.ox-4.2),roof=M.theme==='roof',RS=[[-30,30],[36,62],[68,96],[102,180]];
  const hit=(s,x)=>{const y=laneY(M,s),px=M.ox+x,pz=-s;if(roof&&Math.abs(x)>.9&&!RS.some(([a,b])=>s>a+.6&&s<b-.6))return true;for(const b of bx)if(px>b.min.x-.5&&px<b.max.x+.5&&pz>b.min.z-.5&&pz<b.max.z+.5&&b.max.y>y+.3&&b.min.y<y+1.8)return true;return false};
  const clear=(sa,xa,sb,xb)=>{for(let s=sa;s<=sb;s+=.35){const u=(s-sa)/(sb-sa);if(hit(s,xa+(xb-xa)*u*u*(3-2*u)))return false}return true};
  const K=[[M.start-20,0],[M.start,0]],P=[],NS=M.stopS.length;
  for(let li=0;li<=NS;li++){const a=li?M.stopS[li-1]+2.5:M.start,b=li<NS?M.stopS[li]-2.6:M.endD,last=li===NS;let sa=a,xa=li?-1.9:0;if(li)K.push([a,-1.9]);
    const n=Math.max(0,Math.floor((b-a-4)/7.5));
    for(let k=0;k<n;k++){const sk=a+(b-a)*(k+1)/(n+1)+rnd(-1.2,1.2);const xs=[-2.2,-1.6,-1,-.4,.4,1,1.6,2.2,2.8].sort(()=>rand()-.5);
      for(const x of xs){if(Math.abs(x-xa)<.9||!clear(sa,xa,sk,x))continue;
        if(rand()<.8&&sk+3<b){const y0=laneY(M,sk),cb=new THREE.Box3(new THREE.Vector3(M.ox+x-.9,y0+.3,-(sk+1.65)),new THREE.Vector3(M.ox+x+.9,y0+1.1,-(sk+.95)));let done=false;
          if(!bx.some(b_=>b_.intersectsBox(cb)))for(const side of rand()<.5?[-1,1]:[1,-1]){const x2=x+side*1.9;if(x2>-2.4&&x2<3.2&&clear(sk,x,sk+1.1,x2)&&(last?clear(sk+1.1,x2,b,x2):clear(sk+1.1,x2,b,0))){K.push([sk,x],[sk+1.1,x2]);P.push(sk);playerCover(M,sk,x);bx.push(cb);W.boxes.push(cb);sa=sk+1.1;xa=x2;done=true;break}}
          if(done)break}
        if(last?!clear(sk,x,b,x):!clear(sk,x,b,0))continue;K.push([sk,x]);sa=sk;xa=x;break}}
    if(!last)K.push([b,0],[M.stopS[li],0],[M.stopS[li]+1.1,-1.9]);else K.push([b+6,xa])}
  const KK=[];for(const k of K)if(!KK.length||k[0]>KK[KK.length-1][0]+.05)KK.push(k);
  M.knots=KK;M.pz=P}
function missionMode(M){for(const k of MTHEME)if(MW[k])MW[k].G.visible=false;if(!M||M.tower||!M.theme){curMW=null;if(world){world.add(sun);world.add(sun.target);world.add(hemi);world.visible=!(M&&M.tower)}return}
  const W=MW[M.theme]||buildMissionWorld(M);curMW=W;W.G.visible=true;world.visible=false;scene.add(sun);scene.add(sun.target);scene.add(hemi);solids=W.solids}
