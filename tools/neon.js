// ---------------- Neon Street NPC look (merged per character for Quest) ----------------
const NE_=0xff2bd6,NC_=0x30f0ff,NO_=0xff6a2b,NY_=0xffd23a,NSK=[0xf0c8a8,0xc08a6a,0x8a5a3a,0x5a3a24,0xd8a880];
const NX={B:null,base:null};const NUB=new THREE.BoxGeometry(1,1,1),NUS=new THREE.SphereGeometry(1,12,9),NUC=new THREE.CylinderGeometry(.5,.5,1,8),NUH=new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI*.6),NUCone=new THREE.ConeGeometry(.5,1,6);
const NV=(x,y,z)=>new THREE.Vector3(x,y,z),NUP=new THREE.Vector3(0,1,0),NM4=new THREE.Matrix4(),NQ=new THREE.Quaternion();
function nAdd(geo,m,x,y,z,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){NX.B.add(geo,m,mtx(NX.base,x,y,z,ry,rx,rz,sx,sy,sz))}
function nb(w,h,d,m,x,y,z,rx=0,ry=0,rz=0){nAdd(NUB,m,x,y,z,ry,rx,rz,w,h,d)}
function ns(r,m,x,y,z,sx=1,sy=1,sz=1,geo=NUS){nAdd(geo,m,x,y,z,0,0,0,r*sx,r*sy,r*sz)}
function nseg(a,b,w,m,cyl){const d=b.clone().sub(a),len=d.length();NQ.setFromUnitVectors(NUP,d.normalize());const M=new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),NQ,NV(w,len,w));if(NX.base)M.premultiply(NX.base);NX.B.add(cyl?NUC:NUB,m,M)}
const NPOSE={
 rifle:[[.22,1.42,0],[.27,1.17,.12],[.1,1.24,.34],[-.22,1.42,0],[-.24,1.18,.28],[-.02,1.25,.56]],
 lmg:[[.24,1.42,0],[.32,1.12,.08],[.14,1.08,.3],[-.24,1.42,0],[-.28,1.08,.24],[-.04,1.1,.55]],
 up:[[.22,1.42,0],[.4,1.62,.02],[.33,1.92,.06],[-.22,1.42,0],[-.4,1.62,.02],[-.33,1.92,.06]],
 thr:[[.22,1.42,0],[.36,1.62,-.12],[.32,1.88,-.2],[-.22,1.42,0],[-.32,1.2,.16],[-.2,1.28,.36]],
 rush:[[.22,1.42,0],[.27,1.16,.1],[.28,.94,.2],[-.22,1.42,0],[-.3,1.18,.22],[-.18,1.26,.4]],
 medic:[[.22,1.42,0],[.29,1.15,0],[.3,.9,.04],[-.22,1.42,0],[-.27,1.17,.14],[-.1,1.24,.32]]};
// one arm; rel = shoulder offset to subtract when it lives in its own pivot group
function nArm(P,i,col,sk,cyber,gc,rel){const o=rel||NV(0,0,0),s=NV(...P[i*3]).sub(o),e=NV(...P[i*3+1]).sub(o),h=NV(...P[i*3+2]).sub(o);
  if(cyber){nseg(s,e,.1,mat(0x8a9098),1);nseg(e,h,.08,mat(0x8a9098),1);ns(.055,glow(gc),e.x,e.y,e.z);ns(.065,mat(0x6a7078),h.x,h.y,h.z)}
  else{nseg(s,e,.12,mat(col));nseg(e,h,.1,mat(col));nb(.125,.03,.125,glow(gc),e.x*.5+h.x*.5,e.y*.5+h.y*.5+.07,e.z*.5+h.z*.5);ns(.06,mat(sk),h.x,h.y,h.z)}}
function nLegs(pants,sole,dy=0,kneel=false){for(const s of[-1,1]){if(kneel){const kz=s>0?.32:-.05,ky=s>0?.5:.12;nseg(NV(s*.1,.92+dy,0),NV(s*.11,ky,kz),.14,mat(pants));nseg(NV(s*.11,ky,kz),NV(s*.11,.1,s>0?.3:-.42),.12,mat(pants));nb(.16,.12,.27,mat(0xe8e8e8),s*.11,.06,s>0?.36:-.5);nb(.17,.025,.28,glow(sole),s*.11,.012,s>0?.36:-.5)}
  else{nseg(NV(s*.1,.92,0),NV(s*.11,.5,.02),.14,mat(pants));nseg(NV(s*.11,.5,.02),NV(s*.11,.1,0),.13,mat(pants));nb(.16,.12,.28,mat(0xe8e8e8),s*.11,.06,.04);nb(.17,.025,.29,glow(sole),s*.11,.012,.04);nb(.14,.025,.02,glow(sole),s*.11,.5,.095)}}}
function nTorso(jk,gc,w=1,dy=0,long=false){nb(.44*w,.58,.26*w,mat(jk),0,1.18+dy,0);for(const sx of[-1,1])nb(.014,.58,.014,glow(gc),sx*.22*w,1.18+dy,.13*w);nb(.45*w,.03,.27*w,glow(gc),0,.9+dy,0);
  if(long){nb(.46*w,.5,.27*w,mat(jk),0,.82+dy,0);for(const sx of[-1,1])nb(.014,.5,.014,glow(gc),sx*.23*w,.82+dy,.135*w)}nb(.12,.1,.12,mat(0x6a5060),0,1.48+dy,0)}
// head decor, absolute y around 1.62 (+dy)
function nHead(o,dy=0){const y=1.62+dy;ns(.15,mat(o.sk),0,y,0,1,1.1,1);
  if(o.visor){nb(.3,.05,.06,mat(0x111111),0,y+.03,.12);nb(.28,.025,.02,glow(o.visor),0,y+.03,.152)}else for(const s of[-1,1])nb(.035,.025,.01,mat(0x111111),s*.05,y+.02,.14);
  const hc=o.hairC??o.jk;switch(o.hair){
  case 'hood':ns(.19,mat(hc),0,y+.02,-.03,1,1.05,1.1,NUH);nb(.2,.02,.02,glow(o.gc),0,y+.17,.12);break;
  case 'mohawk':for(let i=0;i<6;i++)nb(.03,.12+(i%2)*.04,.06,glow(o.gc),0,y+.17,-.13+i*.055);break;
  case 'crest':for(let i=0;i<5;i++)nb(.035,.1,.05,glow(NE_),0,y+.16+i*.01,-.1+i*.05,-.3);break;
  case 'bob':ns(.165,mat(hc),0,y+.04,-.02,1,1.05,1.05,NUH);nb(.26,.3,.06,mat(hc),0,y-.12,-.12);break;
  case 'spike':for(let i=0;i<7;i++)ns(.055,glow(o.gc),-.12+i*.04,y+.1+Math.sin(i)*.03,-.04,1,1.4,1);break;
  case 'bun':ns(.16,mat(hc),0,y+.04,-.02,1,1,1.05,NUH);ns(.07,mat(hc),0,y+.15,-.1);break;
  case 'helmet':ns(.175,mat(o.hairC),0,y+.04,-.01,1,.95,1.05,NUH);nb(.36,.03,.36,glow(o.gc),0,y+.04,-.01);break;
  case 'antenna':ns(.19,mat(hc),0,y+.02,-.03,1,1.05,1.1,NUH);nseg(NV(-.12,y+.14,-.08),NV(-.12,y+.48,-.08),.012,mat(0x8a9098),1);ns(.016,glow(o.gc),-.12,y+.49,-.08);break;
  default:ns(.155,mat(0x1a1a1a),0,y+.04,-.01,1,.9,1,NUH)}
  if(o.mono){ns(.04,glow(0xff2020),.06,y+.02,.15);nseg(NV(.06,y+.02,.11),NV(.06,y+.02,.16),.05,mat(0x6a7078),1)}
  if(o.shades)nb(.27,.035,.02,mat(0x111111),0,y+.02,.15)}
function nGun(gc,{len=.55,thick=.07,y=1.3,x=.06,scope=false,drum=false}={}){const k=mat(0x16181a);nb(thick,.11,len,k,x,y,.12+len/2);nb(.05,.16,.1,k,x,y-.1,.22);nb(.05,.16,.07,k,x,y-.13,.38);nb(thick+.006,.02,len*.5,glow(gc),x,y+.04,.12+len*.5);
  if(drum)nAdd(NUC,k,x,y-.14,.42,0,0,Math.PI/2,.22,.08,.22);if(scope){nAdd(NUC,mat(0x2a2c30),x,y+.09,.32,0,Math.PI/2,0,.06,.22,.06);ns(.026,glow(gc),x,y+.09,.43)}}
const NROLE={g:{jk:0x3a2e5a,p:0x22202e,gc:NE_,hair:'hood',cyber:'r'},G:{jk:0xe8e8f0,p:0x26262c,gc:0xffffff,hair:'crest',visor:0xffffff,long:1},r:{jk:0x1e1e22,p:0x3a1e1e,gc:NO_,hair:'mohawk',cyber:'r'},
 h:{jk:0x4a3a5e,p:0x26222e,gc:NO_,hair:'hood',cyber:'rl',pads:1},s:{jk:0x1e3a3a,p:0x14201e,gc:NC_,hair:'antenna',long:1,mono:1},n:{jk:0x4a4a1e,p:0x22221a,gc:NY_,hair:'hood',cyber:'r'},
 walker:{jk:0x3a2a4a,p:0x22202a,gc:0x35d6c8,hair:'hood',cyber:'rl',pads:1},bomber:{jk:0x5a3a12,p:0x22201a,gc:0xff3b3b,hair:'mohawk',cyber:'r'},perch:{jk:0x1e2a3e,p:0x141a24,gc:0xff3b3b,hair:'antenna',long:1,mono:1}};
// in-game character (non-flyer). add() puts hit meshes on c.body.
function neonChar(c,ch,T,bossB,add){const body=c.body,civ=!!T.civ,R=NROLE[bossB||ch]||NROLE.g,B=new Batch();NX.B=B;NX.base=null;c.seed=Math.random()*20;
  let o;if(civ){const p=fpick(S.civ),h=fpick(['bob','spike','buzz','bun','hood']);o={jk:p[0],p:p[1],gc:fpick([NC_,NE_,NY_]),sk:fpick(NSK),hair:h,hairC:fpick([0x1a1a1a,0x3a2210,0xff4aa0,0x6a3aff,0xe8e0d0]),shades:Math.random()<.35}}
  else o={...R,sk:fpick(NSK),visor:R.visor||R.gc};
  const wide=ch==='h'||bossB==='walker'?1.3:1,pose=civ?'up':T.rush?'rush':(T.nade||bossB==='bomber')?'thr':wide>1?'lmg':'rifle',P=NPOSE[pose];
  nLegs(o.p,o.gc);nTorso(o.jk,o.gc,wide,0,!!o.long);
  if(o.pads)for(const s of[-1,1]){nb(.24,.14,.28,mat(0x4a4e56),s*.3*wide,1.47,0,0,0,-s*.3);nAdd(NUC,mat(0x6a7078),s*.14,1.3,-.24*wide,0,0,0,.08,.9,.08);ns(.05,glow(o.gc),s*.14,1.76,-.24*wide)}
  if(!civ&&!o.long)nb(.2,.15,.03,glow(o.gc),0,1.25,.135*wide);
  if(civ){if(Math.random()<.5)nb(.3,.36,.14,mat(fpick([0x222233,0x3a2a1a,0x2a4a3a])),0,1.2,-.2);else nb(.06,.3,.22,glow(o.gc),.3,1.0,.12)}
  if(T.nade||bossB==='bomber'){for(let i=0;i<5;i++)ns(.045,glow(NO_),-.16+i*.08,1.0+i*.1,.16);c.hand=new THREE.Object3D();c.hand.position.set(.32,1.96,-.2);body.add(c.hand);ns(.08,glow(NO_),.32,1.96,-.2)}
  // arms: civilians get both arms in pivots (wave), rusher right arm swings
  const armGroup=(i)=>{const sh=NV(...P[i*3]),g=new THREE.Group();g.position.copy(sh);body.add(g);const AB=new Batch();NX.B=AB;nArm(P,i,o.jk,o.sk,(o.cyber||'').includes(i?'l':'r'),o.gc,sh);if(T.rush&&!i){nb(.025,.06,.62,glow(NO_),.06,-.46,.5);nb(.04,.08,.1,mat(0x2a2a2a),.06,-.48,.24)}AB.flush(g);NX.B=B;return g};
  if(civ){c.armsC=[armGroup(0),armGroup(1)]}else if(T.rush){c.armR=armGroup(0);nArm(P,1,o.jk,o.sk,false,o.gc)}
  else for(let i=0;i<2;i++)nArm(P,i,o.jk,o.sk,(o.cyber||'').includes(i?'l':'r'),o.gc);
  B.flush(body);
  // head in its own pivot so it can look around
  const hg=new THREE.Group();hg.position.set(0,1.5,0);body.add(hg);c.headG=hg;const HB=new Batch();NX.B=HB;NX.base=new THREE.Matrix4().makeTranslation(0,-1.5,0);nHead(o);HB.flush(hg);NX.base=null;
  const hm=new THREE.Mesh(headGeo,hitboxMat);hm.position.set(0,.13,0);hm.scale.setScalar(1.12);hm.userData={c,part:'head'};c.parts.push(hm);hg.add(hm);c.headY=1.62;
  // hit volumes
  add(bg(.36,.9,.24),hitboxMat,0,.46,0,'body');add(bg(.5*wide,.62,.32*wide),hitboxMat,0,1.18,0,'body');
  if(civ){add(bg(.9,.6,.3),hitboxMat,0,1.68,0,'body')}else add(bg(.62,.34,.5),hitboxMat,0,1.22,.22,'body');
  if(!civ&&!T.rush&&!(T.nade||bossB==='bomber')){const long=T.laser||bossB==='perch',GB=new Batch(),gg=new THREE.Group();NX.B=GB;
    if(wide>1)nGun(o.gc,{len:.75,thick:.1,drum:true,y:1.14});else nGun(o.gc,{len:long?.95:.55,scope:long||ch==='G'});GB.flush(gg);body.add(gg);c.gun=gg;
    const gy=wide>1?1.14:1.3,gl=wide>1?.75:long?.95:.55;add(bg(.24,.26,gl+.1),hitboxMat,.06,gy,.12+gl/2,'gun');c.muzzle=new THREE.Object3D();c.muzzle.position.set(.06,gy+.02,.17+gl);body.add(c.muzzle)}
  if(bossB)add(bg(.2,.2,.06),glow('#35d6c8'),0,1.16,.15*wide,'core');NX.B=null}
// static squad medic for mission scenes (goes into a scene Batch with a base matrix)
function neonMedic(Bt,base,pose){const kn=pose==='kneel',dy=kn?-.32:0;NX.B=Bt;NX.base=base;const o={jk:0xf2f2ea,p:0x2a3a40,gc:NC_,sk:fpick(NSK),hair:'helmet',hairC:0x2b8a92,visor:NC_};
  nLegs(o.p,NC_,dy,kn);nTorso(o.jk,NC_,1,dy);nb(.46,.06,.28,glow(NC_),0,1.32+dy,0);nb(.11,.03,.03,glow(NO_),-.03,1.18+dy,.14,0,0,.6);nb(.11,.03,.03,glow(NO_),.04,1.18+dy,.14,0,0,-.6);
  nb(.38,.46,.18,mat(0x2b8a92),0,1.2+dy,-.2);nb(.39,.03,.19,glow(NC_),0,1.3+dy,-.2);
  const P=NPOSE.medic.map(p=>[p[0],p[1]+dy,p[2]]);for(let i=0;i<2;i++)nArm(P,i,o.jk,o.sk,false,NC_);nHead(o,dy);
  if(kn){nb(.3,.24,.14,mat(0xf2f2ea),.3,.12,.3);nb(.31,.03,.15,glow(NC_),.3,.25,.3)}else{nb(.3,.24,.14,mat(0xf2f2ea),.33,.82,.06);nb(.31,.03,.15,glow(NC_),.33,.86,.06);
    nb(.18,.06,.18,mat(0xf2f2ea),-.5,2.05,0);for(const [x,z] of[[.12,.12],[-.12,.12],[.12,-.12],[-.12,-.12]])nAdd(NUC,glow(NC_),-.5+x,2.09,z,0,0,0,.14,.01,.14)}
  nb(.2,.13,.01,glow(NC_),-.08,1.3+dy,.38,-.8);NX.B=null;NX.base=null}
