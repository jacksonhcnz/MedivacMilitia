// ---------------- Story missions: each one is its own place built around a rail lane ----------------
// Lane space: the rail runs along -z from the mission origin at x=0 (the safe edge of the street). Enemies and their
// cover sit to the right (x 1.2..17). Nothing solid is ever on the rail line except the player's own cover, which the
// rail side-steps around after each fight.
const MTHEME=['motel','skyway','market','roof','plaza'],MSTOP=[14,44,74],MBOSS=104,MEND=150;
const MW={};let curMW=null;
const ROUTE1=[[-7.8,0.2],[-6.5,0.2],[-4.8,0.2],[-3.1,0.4],[-1.4,0.8],[0.3,1.2],[2.0,1.3],[3.7,1.1],[5.3,1.3],[6.8,1.8],[8.2,2.6],[9.8,3.1],[11.5,3.2],[13.2,3.2],[14.9,3.2],[16.6,3.2],[18.2,3.5],[19.5,4.2],[20.2,5.4],[20.5,7.0],[20.8,8.7],[21.6,10.2],[22.8,11.2],[24.3,11.7],[26.0,11.8],[27.8,11.8],[29.5,12.1],[31.1,12.6],[32.9,12.6],[34.6,12.2],[36.0,11.2],[36.9,9.9],[36.8,8.4],[35.9,6.9],[35.2,5.5],[35.0,4.0],[35.9,2.7],[37.2,1.9],[38.9,1.5],[40.6,1.6],[42.3,1.9],[44.0,2.3],[45.8,2.8],[47.5,3.1],[49.2,3.4],[50.7,4.1],[52.0,5.3],[53.2,6.8],[54.5,7.7],[56.0,8.2],[57.8,8.2],[59.1,7.7],[60.0,6.0],[60.2,4.3],[60.5,2.6],[61.6,1.4],[63.0,0.7],[64.6,0.6],[66.3,0.6],[68.0,0.6],[69.7,0.8],[71.4,1.4],[73.1,2.2],[74.9,3.1],[76.6,4.1],[78.1,5.0],[79.8,4.2],[81.3,3.9],[82.8,4.2],[84.3,4.4],[85.8,4.5],[87.3,4.7],[88.8,4.8],[90.3,5.0],[91.8,5.4],[93.3,6.0],[94.8,6.4],[96.3,6.8],[97.8,7.2],[99.3,7.4],[100.8,7.4],[102.3,7.4],[103.8,7.6],[105.3,7.9],[106.8,8.4],[108.3,8.9],[109.8,8.8],[111.3,8.0],[112.8,7.4],[114.3,6.9],[115.8,6.2],[116.8,5.5],[118.3,4.7],[119.8,4.2],[121.3,3.8],[122.8,3.6],[124.3,4.1],[125.3,4.8],[126.3,5.6],[127.8,6.5],[129.3,7.1],[130.8,7.3],[132.3,7.5],[133.8,7.5],[135.3,6.5],[136.8,5.6],[138.3,5.2],[139.8,4.8],[141.3,4.7],[142.8,4.8],[144.3,4.8],[145.8,4.5],[147.3,4.4],[148.8,4.4],[150.3,4.1],[151.8,3.8],[153.3,3.7],[154.8,3.7]];
const ROUTE2=[[-7.0,0.6],[-5.7,0.6],[-4.0,0.6],[-2.2,0.6],[-0.5,0.6],[1.2,0.6],[2.9,0.6],[4.6,0.6],[6.3,0.6],[8.0,0.6],[9.7,0.4],[11.4,0.2],[12.6,0.6],[13.6,1.5],[14.6,3.0],[15.8,4.2],[17.5,5.1],[19.1,5.8],[20.5,6.7],[21.7,8.0],[22.6,9.6],[23.7,11.2],[24.9,12.6],[26.5,13.6],[28.2,14.1],[29.9,14.3],[31.3,13.9],[32.3,13.1],[32.9,11.7],[33.5,9.9],[34.5,8.2],[36.0,7.0],[37.6,6.4],[39.3,6.2],[41.0,6.2],[42.7,6.0],[44.5,5.5],[46.2,4.9],[47.9,4.0],[49.6,3.2],[51.3,2.4],[53.0,1.7],[54.8,1.3],[56.5,1.1],[58.2,1.0],[59.9,1.2],[61.5,1.9],[62.8,3.0],[63.6,4.5],[64.0,6.2],[64.2,7.8],[64.9,9.0],[66.0,9.4],[67.6,9.4],[69.3,9.4],[71.0,9.8],[72.7,10.5],[74.5,11.1],[76.2,11.5],[77.9,11.7],[79.6,11.8],[81.3,11.8],[83.0,11.8],[84.8,11.8],[86.5,11.7],[88.2,11.7],[89.8,11.9],[91.2,12.5],[92.6,13.3],[93.9,13.8],[95.5,13.8],[97.2,13.0],[98.9,12.2],[100.6,11.2],[102.3,10.3],[104.0,9.3],[105.8,8.3],[107.1,7.3],[108.0,6.0],[108.9,4.5],[109.9,3.1],[111.3,2.0],[113.0,1.0],[114.8,0.2],[116.5,-0.6],[117.8,-0.7],[118.1,-0.5]];
const ROUTE3=[[-6.6,1.0],[-5.3,1.1],[-3.5,1.4],[-1.8,2.0],[-0.1,2.6],[1.6,3.2],[3.3,3.7],[5.0,4.2],[6.7,5.0],[8.4,5.8],[10.2,6.6],[11.9,7.2],[13.6,7.8],[14.9,8.6],[15.7,9.7],[16.1,11.3],[16.4,12.9],[17.2,14.1],[18.4,14.8],[20.0,14.9],[21.6,14.4],[22.9,13.3],[23.9,11.8],[24.7,10.0],[25.2,8.3],[25.5,6.6],[25.6,4.9],[26.2,3.6],[27.1,2.8],[28.5,2.8],[29.7,3.6],[30.5,5.0],[31.1,6.4],[32.0,7.5],[33.3,8.0],[35.0,8.2],[36.8,8.1],[38.5,7.9],[40.2,7.4],[41.9,7.0],[43.4,6.3],[44.7,5.4],[45.9,4.3],[47.2,3.4],[48.8,3.0],[50.4,3.1],[51.8,3.8],[52.6,5.0],[53.4,6.4],[54.3,7.7],[55.4,8.9],[56.8,10.2],[58.1,11.2],[59.5,11.9],[61.2,12.1],[62.9,11.9],[64.6,11.6],[66.3,11.3],[67.7,11.5],[68.6,12.4],[69.6,13.5],[70.7,14.3],[72.3,14.6],[74.0,14.6],[75.8,14.6],[77.4,14.5],[78.7,13.9],[79.7,12.9],[80.7,11.9],[81.9,11.1],[83.5,11.0],[85.0,11.6],[86.6,12.0],[88.1,12.0],[89.1,11.1],[89.8,9.6],[90.5,8.2],[91.4,7.3],[92.9,6.8],[94.6,6.7],[96.3,6.6],[97.8,5.9],[98.8,4.9],[100.0,3.8],[101.2,3.1],[102.7,3.0],[104.2,3.6],[105.2,4.6],[106.2,5.9],[107.3,6.9],[108.8,7.3],[110.5,7.4],[112.2,7.6],[113.7,8.2],[115.0,9.2],[116.4,10.3],[117.8,10.8],[119.3,10.3],[120.6,9.1],[121.6,7.5],[122.5,5.8],[123.3,4.0],[123.9,2.5],[123.2,2.2]];
const ROUTE4=[[-10.0,0.2],[-8.7,0.2],[-7.0,0.2],[-5.2,0.2],[-3.5,0.4],[-1.8,0.8],[-0.1,1.5],[1.6,2.3],[3.3,3.2],[5.0,4.0],[6.8,4.9],[8.5,5.8],[10.2,6.6],[11.9,7.4],[13.6,7.9],[15.3,8.2],[17.0,8.4],[18.8,8.7],[20.5,9.2],[22.2,10.0],[23.8,10.5],[25.0,10.2],[25.8,9.1],[26.0,7.5],[26.3,5.8],[26.7,4.0],[27.4,2.4],[28.6,1.0],[30.0,0.1],[31.6,-0.4],[33.3,-0.5],[35.0,-0.2],[36.4,0.7],[37.4,2.0],[37.8,3.6],[37.9,5.3],[37.9,7.0],[38.0,8.8],[38.0,10.5],[38.0,12.2],[38.0,13.9],[38.0,15.6],[38.3,17.2],[39.0,18.6],[40.3,19.4],[41.9,19.8],[43.6,19.9],[45.3,19.7],[47.0,19.3],[48.8,18.6],[50.4,17.6],[51.8,16.3],[53.0,14.7],[53.9,13.0],[54.8,11.3],[55.6,9.6],[56.5,7.9],[57.3,6.2],[58.2,4.5],[59.1,2.8],[60.1,1.2],[61.4,-0.0],[62.9,-0.8],[64.6,-1.2],[66.3,-1.4],[68.0,-1.4],[69.8,-1.3],[71.5,-0.8],[73.0,-0.0],[74.3,1.2],[75.7,2.5],[77.1,3.8],[78.8,4.8],[80.5,5.6],[82.2,6.2],[83.9,6.4],[85.4,6.0],[86.7,5.1],[87.8,3.7],[89.0,2.4],[90.4,1.5],[92.0,1.1],[93.8,1.0],[95.5,1.0],[97.2,1.0],[98.9,0.9],[100.6,0.9],[102.3,0.9],[104.0,1.1],[105.7,1.4],[107.4,2.0],[109.2,2.8],[110.9,3.6],[112.6,4.5],[114.3,5.3],[116.1,5.6],[118.0,5.5],[119.8,5.0],[121.6,4.2],[123.0,3.5],[121.7,3.1],[119.9,3.8],[118.4,4.5],[117.3,5.1]];
const ROUTE5=[[-10.0,1.0],[-8.7,1.6],[-7.0,2.4],[-5.3,3.1],[-3.5,3.6],[-1.8,3.7],[-0.1,3.7],[1.6,3.4],[3.3,3.1],[5.0,3.0],[6.7,2.9],[8.2,2.4],[9.6,1.5],[11.0,0.5],[12.3,0.3],[13.7,1.0],[15.2,1.9],[16.7,2.8],[18.3,3.4],[19.8,4.0],[21.1,5.1],[21.8,6.6],[22.2,8.4],[22.9,10.0],[24.0,11.4],[25.6,12.6],[27.3,13.5],[29.0,14.3],[30.8,15.1],[32.3,15.4],[33.8,14.5],[34.4,13.1],[35.2,11.9],[36.4,11.2],[38.0,11.0],[39.7,11.1],[41.5,11.2],[43.2,11.3],[44.9,11.3],[46.6,10.9],[48.3,10.5],[50.1,10.3],[52.0,10.5],[53.8,11.1],[55.6,11.4],[57.3,11.2],[59.0,10.9],[60.8,10.9],[62.5,10.9],[64.2,10.7],[65.9,10.1],[67.6,9.4],[69.3,9.0],[71.0,8.8],[72.8,8.8],[74.5,8.7],[76.2,8.7],[77.7,8.3],[78.7,7.5],[79.2,6.2],[79.3,4.5],[79.7,3.0],[80.7,1.9],[82.2,1.3],[83.9,1.3],[85.6,1.7],[87.3,2.2],[89.0,2.7],[90.8,3.0],[92.5,3.1],[94.2,3.1],[95.9,3.1],[97.6,3.1],[99.3,3.1],[101.0,3.1],[102.8,3.1],[104.5,3.1],[106.2,3.1],[107.9,3.2],[109.4,3.6],[110.8,4.4],[112.1,5.3],[113.5,6.2],[115.1,6.3],[116.2,5.6],[116.8,4.4],[117.3,2.9],[118.1,1.8],[119.5,1.2],[121.2,1.0],[122.9,1.0],[124.1,0.8],[124.1,0.2]];

// Mission 1 follows a hand-drawn route [s,x]: sampled every .25 m of rail distance d, sidestep after each fight stop
function routeBuild(M){let R=M.route.map(p=>p.slice());{let im=0;R.forEach((p,i)=>{if(p[0]>R[im][0])im=i});R=R.slice(0,im+1)}if(M.rCut!==undefined)R=R.filter(p=>p[0]<=M.rCut);M.rStop={};M.rStopJ={};
  for(const s0 of M.stopS){if(M.rCut!==undefined&&s0>M.rCut-4)continue;const i=R.findIndex(p=>p[0]>=s0);if(i<1)continue;const a=R[i-1],b=R[i],u=(s0-a[0])/(b[0]-a[0]||1),x0=a[1]+(b[1]-a[1])*u;
    const xs=M.stopX&&M.stopX[s0]!==undefined?M.stopX[s0]:x0,ah=R.find(p=>p[0]>=s0+6),sd=M.stopSide&&M.stopSide[s0]?M.stopSide[s0]:ah&&ah[1]>xs+.4?1:-1,x1=xs+sd*1.9;let j=i;while(j<R.length&&R[j][0]<s0+4.5)j++;R.splice(i,j-i,[s0,xs,M.stopS.indexOf(s0)+1],[s0+1.1,x1],[s0+2.6,x1])}
  if(M.rTail)R=R.concat(M.rTail.map(p=>p.slice()));
  {let yw=0;for(const p of R){if(p[3]===undefined||p[3]===null)p[3]=yw;yw=p[3]}}
  const S=[R[0][0]],X=[R[0][1]],Y=[R[0][3]],FX=[!!R[0][4]];let d=0,next=.25;
  for(let k=1;k<R.length;k++){const a=R[k-1],b=R[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let dy=b[3]-a[3];while(next<=d+L){const u=(next-d)/L;S.push(a[0]+(b[0]-a[0])*u);X.push(a[1]+(b[1]-a[1])*u);Y.push(a[3]+dy*u);FX.push(!!(a[4]&&b[4]));next+=.25}d+=L;if(b[2]){M.rStop[b[0]]=M.start+d;M.rStopJ[b[2]-1]=M.start+d}}
  M.rS=S;M.rX=X;M.rY=Y;M.rFix=FX;M.rLen=M.start+d;if(M.stopObjs&&M.endD!==undefined){M.stopObjs.forEach((st,j)=>{const v=M.rStopJ[j];if(v!==undefined)st.d=v-.01});M.endD=M.rTail?M.rLen-.3:dOfS(M,MEND)-.5}}
function routeAt(M,d){const f=Math.max(0,(d-M.start)/.25),i=Math.min(M.rS.length-2,f|0),u=Math.min(1,f-i);return[M.rS[i]+(M.rS[i+1]-M.rS[i])*u,M.rX[i]+(M.rX[i+1]-M.rX[i])*u,M.rY?M.rY[i]+(M.rY[i+1]-M.rY[i])*u:0]}
const dOfS=(M,s)=>{const k=M.rS.findIndex(v=>v>=s);return M.start+(k<0?M.rS.length-1:k)*.25};
function nudge(M,W){const bx=W.boxes.filter(b=>b.max.x>M.ox-4&&b.min.x<M.ox+24),S=M.rS,X=M.rX,n=S.length,roof=M.theme==='roof',RS=[[-30,30],[36,62],[68,96],[102,180]],XM={motel:13,skyway:15.6,market:15.2,roof:20.4,plaza:16.5}[M.theme]||13;
  const hitB=(s,x)=>{const px=M.ox+x,pz=-s,y=laneY(M,s);if(roof&&!RS.some(([a,b])=>s>a+.6&&s<b-.6))return Math.abs(x)>.7?{min:{x:px+x},max:{x:px+x}}:null;for(const b of bx)if(px>b.min.x-.42&&px<b.max.x+.42&&pz>b.min.z-.42&&pz<b.max.z+.42&&b.max.y>y+.3&&b.min.y<y+1.8)return b;return null};
  const hitB2=(s,x)=>{const px=M.ox+x,pz=-s,y=laneY(M,s);for(const b of bx)if(!W.pcb.has(b)&&px>b.min.x-.42&&px<b.max.x+.42&&pz>b.min.z-.42&&pz<b.max.z+.42&&b.max.y>y+.3&&b.min.y<y+1.8)return b;return null};
  const lock=i=>(M.rFix&&M.rFix[i])||M.stopObjs.some(st=>Math.abs(M.start+i*.25-st.d)<.6);
  if(!M.cutSet&&!M.rTail){M.stopX=M.stopX||{};let mv=false;for(const st of M.stopObjs){const s0=M.stopS[M.stopObjs.indexOf(st)],x0=routeAt(M,st.d)[1],free=x=>x>-2.2&&x<XM&&!hitB2(s0,x)&&!hitB2(s0-.6,x);
      if(!free(x0)||bx.some(b=>{const px=M.ox+x0;return px>b.min.x-.3&&px<b.max.x+.3&&-b.max.z<s0+1.9&&-b.min.z>s0+.7&&b.max.y>laneY(M,s0)+.3&&!W.pcb.has(b)})){
        for(let k=1;k<=25;k++){let f=null;for(const sg of [1,-1]){const x=x0+sg*k*.2;if(free(x)&&!bx.some(b=>{const px=M.ox+x;return px>b.min.x-.4&&px<b.max.x+.4&&-b.max.z<s0+1.9&&-b.min.z>s0+.7&&b.max.y>laneY(M,s0)+.3&&!W.pcb.has(b)})){f=x;break}}if(f!==null){M.stopX[s0]=f;mv=true;break}}}}
    M.stopSide=M.stopSide||{};for(let j=0;j<M.stopObjs.length;j++){const s0=M.stopS[j],xs=M.stopX[s0]!==undefined?M.stopX[s0]:routeAt(M,M.stopObjs[j].d)[1],cur=Math.sign(routeAt(M,M.stopObjs[j].d+2)[1]-xs)||-1;
      const clr=sd=>{const x=xs+sd*1.9;if(x<-2.2||x>XM+1.2)return false;for(let q=s0+.9;q<=s0+3.2;q+=.3)if(hitB2(q,x))return false;return true};
      if(!clr(cur)&&clr(-cur)){M.stopSide[s0]=-cur;mv=true}}
    if(mv){M.bad=new Set([-1]);return}}
  if(!M.cutSet){M.bad=new Set();for(let i=0;i<n;i++){if(lock(i)||!hitB(S[i],X[i]))continue;let ok=false;for(let k=1;k<=8&&!ok;k++)for(const sg of [1,-1])if(!hitB(S[i],X[i]+sg*k*.2)){ok=true;break}
    if(!ok){const px=M.ox+X[i],pz=-S[i];for(const [vk,b] of M.vbb)if(px>b.min.x-.6&&px<b.max.x+.6&&pz>b.min.z-.6&&pz<b.max.z+.6)M.bad.add(vk)}}if(M.bad.size)return}
  // pick a clear lateral offset per sample with a smoothness cost (Viterbi over offsets -4..4 m)
  const OF=[],AX=[];for(const ax of [0,1])for(let k=-25;k<=25;k++){if(ax&&!k)continue;OF.push(k*.2);AX.push(ax)}const NO=OF.length,X0=X.slice(),S0_=S.slice(),C=[],BP=[],NS_=[],NX_=[];
  for(let i=0;i<n;i++){const a=Math.max(0,i-4),b=Math.min(n-1,i+4),ts=S0_[b]-S0_[a],tx=X0[b]-X0[a],l=Math.hypot(ts,tx)||1;NS_.push(-tx/l);NX_.push(ts/l)}
  const ps=(i,j)=>S0_[i]+(AX[j]?0:OF[j]*NS_[i]),px_=(i,j)=>X0[i]+(AX[j]?OF[j]:OF[j]*NX_[i]);
  const ok=(i,j)=>{const x=px_(i,j);return x>-2.2&&x<XM&&!hitB(ps(i,j),x)};
  for(let i=0;i<n;i++){const lk=lock(i),c=new Float64Array(NO),bp=new Int16Array(NO);
    for(let j=0;j<NO;j++){const o=OF[j];let u=(lk&&o!==0)?1e6:Math.abs(o)+(ok(i,j)?0:1000);
      if(i){let best=1e18,bj=0;const ds0=S0_[i]-S0_[i-1],dx0=X0[i]-X0[i-1];const pi=ps(i,j),xi=px_(i,j);for(let k=0;k<NO;k++){const es=pi-ps(i-1,k)-ds0,ex=xi-px_(i-1,k)-dx0,v=C[i-1][k]+10*(es*es+ex*ex);if(v<best){best=v;bj=k}}u+=best;bp[j]=bj}c[j]=u}C.push(c);BP.push(bp)}
  let j=0;{let best=1e18;for(let k=0;k<NO;k++)if(C[n-1][k]<best){best=C[n-1][k];j=k}}
  M.rBlocked=0;for(let i=n-1;i>=0;i--){S[i]=ps(i,j);X[i]=px_(i,j);if(!ok(i,j)&&!lock(i)){M.rBlocked++;(M.rBL=M.rBL||[]).push([+S[i].toFixed(1),+X[i].toFixed(1)])}j=BP[i][j]}
  for(let it=0;it<3;it++){const Y=X.slice();for(let i=2;i<n-2;i++){if(lock(i))continue;const v=(Y[i-2]+Y[i-1]+Y[i]+Y[i+1]+Y[i+2])/5;if(!hitB(S[i],v))X[i]=v}}
  // short cover pauses where the route tucks in behind something
  const P=[];let last=-99;for(let i=0;i<n;i++){const d=M.start+i*.25;if(d-last<7||d<M.start+4||d>M.endD-4||M.stopObjs.some(st=>d>st.d-4&&d<st.d+5))continue;const px=M.ox+X[i];
    const y=laneY(M,S[i]);if(bx.some(b=>px>b.min.x-.2&&px<b.max.x+.2&&-b.max.z>S[i]+.5&&-b.max.z<S[i]+2.2&&b.max.y>y+.8&&b.min.y<y+1.2)){P.push(d);last=d}}
  M.knots=null;M.pz=P}

const MY={skyway:12,roof:0};
function roofY(s){const R=[[-30,30,22],[36,62,24],[68,96,23],[102,180,26]];if(s<-30)return 22;for(let i=0;i<R.length;i++){const [a,b,y]=R[i];if(s<=b)return s>=a?y:R[i-1][2]+(y-R[i-1][2])*(s-R[i-1][1])/(a-R[i-1][1])}return 26}
const laneY=(M,s)=>M.theme==='roof'?roofY(s):(MY[M.theme]||0);
function laneOff(M,s){const K=M.knots;if(K){if(s<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++){const [b,xb]=K[i];if(s<=b){const [a,xa]=K[i-1],u=(s-a)/(b-a);return xa+(xb-xa)*u*u*(3-2*u)}}return K[K.length-1][1]}for(const s0 of M.stopS){const t=s-s0;if(t<0||t>5.2)continue;const sm=u=>u*u*(3-2*u);return t<1.1?-1.9*sm(t/1.1):t<2.5?-1.9:-1.9*(1-sm((t-2.5)/2.7))}return 0}
const MT=new THREE.Vector3(0,0,-1),MR=new THREE.Vector3(1,0,0);
function yawFrame(P,y){return{P,T:new THREE.Vector3(-Math.sin(y),0,-Math.cos(y)),R:new THREE.Vector3(Math.cos(y),0,-Math.sin(y))}}
function missionFrame(M,d){if(M.rS){const [s,x,y]=routeAt(M,d);return y?yawFrame(new THREE.Vector3(M.ox+x,laneY(M,s),-s),y):{P:new THREE.Vector3(M.ox+x,laneY(M,s),-s),T:MT.clone(),R:MR.clone()}}const s=d,P=new THREE.Vector3(M.ox+laneOff(M,s),laneY(M,s),-s);return{P,T:MT.clone(),R:MR.clone()}}
// lane transform for the shared encounter layouts: push everything right of the rail with clearance
const HW={car2:1.1,stall:1.35,hut:1.1,hvac:1.35,vent:.75,truck:1.35,works:.9,van:1.1,vend:.55,crate:.7,car:2.85,pillar:.45,stack:1.3,barrier:1.5,perch:1.6,sofa:.8,fridge:.4,cart:.55};
function laneLayout(cv,slots,theme){const moved=[];const cars=cv.filter(c=>c[0]==='car');const roof=theme==='roof',RM=roof?{pillar:'hut',stack:'hvac',crate:'vent',car:'hvac',barrier:'vent'}:theme==='market'?{pillar:'stall',stack:'stall',barrier:'stall'}:{pillar:'van',stack:'truck',crate:'car2',barrier:'car2'};const out=cv.map(([t,x,z,h])=>{t=RM[t]||t;let nx=6.5+x*.85;const hw=HW[t]||1;if(nx-hw<1.3)nx=1.3+hw;moved.push([x,z,nx-x]);return[t,nx,z,h]});
  const mv=(x,z)=>{let best=null,bd=2.6;for(const [cx,cz,dx] of moved){const d=Math.hypot(cx-x,cz-z);if(d<bd){bd=d;best=dx}}return best===null?6.5+x*.85-x:best};
  return{cv:out,slots:slots.map(p=>{const q=[...p];q[0]=Math.max(1.2,p[0]+mv(p[0],p[1]));const c=roof?null:cars.find(c=>Math.abs(c[1]-p[0])<3&&p[1]>c[2]&&p[1]-c[2]<1.6);if(c){const k=cv.indexOf(c),cx=out[k][1],sd=p[0]<c[1]?-1:1;q[0]=Math.max(1.3,cx+sd*3.15);q[1]=p[1]+.3;q[2]=sd<0?'left':'right'}
    const pl=cv.find(c=>c[0]==='pillar'&&Math.hypot(c[1]-p[0],c[2]-p[1])<1.6);if(pl&&p[2]!=='up'){const k=cv.indexOf(pl);q[0]=out[k][1]+Math.sign(p[0]-pl[1]||1)*1.45}
    const st_=cv.find(c=>c[0]==='stack'&&Math.hypot(c[1]-p[0],c[2]-p[1])<1.6);if(st_)q[3]=3.05;return q})}}

// ---------------- Mission 1: the Dune Rest Motel rescue ----------------
// Street fight, in through room 4's door, clear it, through the connecting door into room 5, find the wounded guest,
// then carry them back out to the medivac and hold the evac while they're loaded.
// Rooms: ground floor x 15..24, room 4 s 20.6..27, room 5 s 27..33.4. Front doors at s 23 and 31 (between walkway posts).
const PI2=Math.PI/2;
function motelPlan(M){M.rooms=true;M.stopS=[14,23,28.2,6];M.rCut=20.8;
  M.rTail=[[22.0,11.4,0,-.7,1],[23.0,13.5,0,-PI2,1],[23.0,15.9,2,-PI2,1],
    [23.0,18.1,0,-PI2,1],[23.6,21.0,0,-.6,1],[24.6,21.35,0,0,1],[26.0,21.35,0,0,1],[27.0,21.35,0,0,1],[28.2,21.35,3,0,1],
    [29.6,20.0,0,.9,1],[30.4,17.4,0,PI2,1],[30.9,16.2,0,PI2,1],[31.0,14.4,0,PI2,1],[30.8,13.2,0,2.0,1],
    [29.6,11.6,0,2.8],[26.5,10.4,0,Math.PI],[21.5,9.2,0,Math.PI],[16,6.6,0,Math.PI],[11.5,4.6,0,Math.PI],[8.6,3.8,0,1.4],[6,3.6,4,0],[5.6,3.6,0,0]]}
function motelStops(M){const [s0,A,B,E]=M.stopObjs;
  // room 4: frame at the doorway facing into the room (+x). x = along the room (toward lower s), z = depth into the room
  A.s=23;A.ef={x:15.9,s:23,yaw:-PI2};A.cv=[];A.time=26;A.msg=['ROOM 4','Clear it'];
  A.sp=[{ch:'g',pos:[-2.6,5.6,'up'],t:.5},{ch:'g',pos:[1.3,5.3,'back'],t:1.4},{ch:'G',pos:[-.3,6.8,'left'],t:2.4},{ch:'r',pos:[-3.5,5.4,'doorL'],t:4.6}];
  // room 5: through the connecting door, facing along the room (+s)
  B.s=28.2;B.ef={x:21.35,s:28.2,yaw:0};B.cv=[];B.time=28;B.msg=['ROOM 5','Find the wounded guest'];B.rescueFind=true;
  B.sp=[{ch:'g',pos:[-5.1,3.9,'up'],t:.6},{ch:'h',pos:[-.4,4.1,'door'],t:1.6},{ch:'g',pos:[1.85,2.4,'up'],t:2.4},{ch:'g',pos:[-1.75,4.4,'up'],t:3.4},{ch:'r',pos:[-5,1.0,'left'],t:5}];
  E.s=6;E.cv=[];if(E.boss)E.boss.cv=[];E.msg=['DEFEND THE EVAC','Hold them off while the casualty is loaded']}
function motelRooms(M,G,W){const list=W.solids,y0=0;
  const box=(w,h,d,m,x,y,s,solid=true,ry=0)=>{const me=new THREE.Mesh(bg(w,h,d),m);me.position.set(M.ox+x,y0+y,-s);me.rotation.y=ry;me.castShadow=me.receiveShadow=true;G.add(me);if(solid)list.push(me);return me};
  const wall=mat(0xd8c8a8),trim=mat(0x2b8a92),carpetA=mat(0x7a3a4a),carpetB=mat(0x3a5a6a),tile=mat(0xe8e6de),wood=mat(0x6a4a2a),dark=mat(0x24262a),sheet=mat(0xe8e4da),pil=mat(0xf4f0e6),curt=mat(0x2b8a92),glass=new THREE.MeshLambertMaterial({color:0x9ac8d8,transparent:true,opacity:.35});
  const X0=15,X1=24,SA=20.6,SM=27,SB_=33.4,H=3.05;
  // floors + ceilings
  box(X1-X0,.04,SM-SA,carpetA,(X0+X1)/2,.02,(SA+SM)/2,false);box(X1-X0,.04,SB_-SM,carpetB,(X0+X1)/2,.02,(SM+SB_)/2,false);box(X1-X0,.1,SB_-SA,mat(0xe8e0cc),(X0+X1)/2,H,(SA+SB_)/2,false);
  // end walls, back wall, partition with connecting door (x 20.8..21.9)
  for(const sx of [SA,SB_])box(X1-X0,H,.16,wall,(X0+X1)/2,H/2,sx);box(.16,H,SB_-SA,wall,X1-.08,H/2,(SA+SB_)/2);
  box(20.8-X0,H,.14,wall,(X0+20.8)/2,H/2,SM);box(X1-21.9,H,.14,wall,(21.9+X1)/2,H/2,SM);box(1.1,H-2.1,.14,wall,21.35,2.1+(H-2.1)/2,SM);box(1.2,2.12,.06,trim,21.35,1.06,SM-.06,false);
  // front wall with doors at s 23 and 31, and a window in each room
  const front=[[SA,22.5],[23.5,25.0],[26.4,SM],[SM,28.0],[29.4,30.5],[31.5,SB_]];for(const [a,b] of front)box(.16,H,b-a,wall,X0+.08,H/2,(a+b)/2);
  for(const [a,b] of [[25.0,26.4],[28.0,29.4]]){box(.16,.9,b-a,wall,X0+.08,.45,(a+b)/2);box(.16,.75,b-a,wall,X0+.08,H-.375,(a+b)/2);box(.04,1.4,b-a,glass,X0+.08,1.6,(a+b)/2,false);box(.06,1.6,.5,curt,X0+.25,1.5,a+.25,false);box(.06,1.6,.5,curt,X0+.25,1.5,b-.25,false)}
  for(const ds of [23,31]){box(.16,H-2.15,1,wall,X0+.08,2.15+(H-2.15)/2,ds);box(.2,2.2,.08,trim,X0+.08,1.1,ds-.54,false);box(.2,2.2,.08,trim,X0+.08,1.1,ds+.54,false);box(.06,2.1,.9,mat(0xc8b088),X0+.55,1.05,ds+.5,false,-1.1)}
  // room 4: bed against the partition, bathroom in the near corner, dresser + TV on the back wall, armchair by the window
  const bed=(x,s,carp)=>{box(2.0,.45,2.2,wood,x,.25,s);box(1.9,.18,2.1,sheet,x,.55,s,false);box(1.6,.14,.45,pil,x,.7,s+.75,false);box(2.0,1.1,.12,wood,x,.55,s+1.1)};
  bed(19.8,25.6);box(.5,.55,.45,wood,18.5,.28,26.5);box(.18,.2,.18,glow('#ffd890'),18.5,.7,26.5,false);
  box(.12,H,.6,tile,21.8,H/2,20.9);box(.12,H,.5,tile,21.8,H/2,22.35);box(.12,H-2.1,.9,tile,21.8,2.1+(H-2.1)/2,21.65,false);box(X1-21.8,H,.12,tile,(21.8+X1)/2,H/2,22.6);box(.7,.45,.55,tile,23.3,.22,21.1);
  box(.5,.85,1.5,wood,X1-.35,.43,24.6);box(.08,.55,.9,dark,X1-.55,1.18,24.6);box(.06,.5,.84,glow('#2a6a9a'),X1-.6,1.18,24.6,false);
  box(.9,.5,.85,mat(0x5a6a3a),16.0,.25,21.4);box(.9,.6,.2,mat(0x5a6a3a),16.0,.7,21.0);
  // room 5: bed with the wounded guest, bathroom at the far corner, table and chairs
  bed(18.0,32.2);box(1.2,.75,.8,wood,23.2,.38,29.8);for(const dz of [-.55,.55])box(.45,.45,.45,dark,22.4,.23,29.8+dz);
  box(.12,H,.5,tile,21.8,H/2,31.65);box(.12,H,.6,tile,21.8,H/2,33.1);box(.12,H-2.1,.9,tile,21.8,2.1+(H-2.1)/2,32.35,false);box(X1-21.8,H,.12,tile,(21.8+X1)/2,H/2,31.4);box(.7,.45,.55,tile,23.3,.22,32.9);
  box(.5,.85,1.3,wood,15.5,.43,33.0);box(.18,.3,.18,glow('#ffd890'),15.5,1.0,33.0,false);
  // the casualty on the bed (hidden when the stretcher team takes them)
  {const g=new THREE.Group();g.position.set(M.ox+18.0,y0+.64,-31.9);const B_=(w,h,d,m,x,y,z)=>{const me=new THREE.Mesh(bg(w,h,d),m);me.position.set(x,y,z);me.castShadow=true;g.add(me)};
   B_(.5,.22,1.25,mat(0x3a5a8a),0,.11,.2);B_(.42,.2,.5,mat(0x2a3a4a),0,.1,-.6);B_(.24,.22,.24,mat(0xc08a6a),0,.13,.68);B_(.3,.06,.3,mat(0xe8e4da),.05,.25,.25);B_(.12,.04,.4,mat(0xd8402a),-.08,.24,.1);G.add(g);M.casG=g}}
function setupMissionLanes(){MISSIONS.forEach((M,i)=>{if(M.tower)return;M.theme=MTHEME[i];M.ox=6000*(i+1);M.start=-8;M.endD=MEND;M.stopS=[...MSTOP,MBOSS];if(i===0)motelPlan(M);if(i<5){M.noCut=true;M.route=[ROUTE1,ROUTE2,ROUTE3,ROUTE4,ROUTE5][i];routeBuild(M);M.endD=M.rTail?M.rLen-.3:dOfS(M,MEND)-.5}
  const P2=PERCH.map(p=>[M.theme==='roof'?23.6:Math.max(3,6.5+p[0]*.85),p[1],p[2]]);M.perch=P2;
  M.stopObjs.forEach((st,j)=>{st.s=M.stopS[j]-.01;st.d=M.rS?M.rStopJ[j]-.01:st.s;
    if(st.boss){const lb=laneLayout(st.boss.cv,st.boss.slots,M.theme);st.boss.cv=lb.cv;st.boss.slots=lb.slots;st.cv=lb.cv;st.boss.d=st.d;
      if(st.boss.b==='perch'){st.cv=st.cv.filter(c=>c[0]!=='perch').concat(P2.map(p=>['perch',p[0],p[1],p[2]]));st.boss.cv=st.cv}}
    if(st.boss&&!st.boss.pos&&st.boss.b!=='perch')st.boss.pos=st.boss.b==='flyer'?[7,16,'fly',6]:[7,16.5,'up'];
    else if(!st.boss){const lay=LAYOUTS[st.lay],lb=laneLayout(lay.cv,lay.slots,M.theme);const map=new Map(lay.slots.map((s,k)=>[s.join(),lb.slots[k]]));
      st.cv=lb.cv.concat(st.cv.filter(c=>c[0]==='perch').map((c,k)=>['perch',P2[k%P2.length][0],c[2],c[3]]));
      for(const s of st.sp){const p=s.pos;if(p[2]==='fly'){s.pos=[6.5+p[0]*.85,p[1],'fly',p[3]];continue}
        const m=map.get(p.join());if(m){s.pos=m;continue}const pi=PERCH.findIndex(q=>Math.abs(q[0]-p[0])<.01&&Math.abs(q[1]+.25-p[1])<.01);if(pi>=0){s.pos=[P2[pi][0],p[1],p[2],p[3]];continue}
        s.pos=[Math.max(1.3,6.5+p[0]*.85),p[1],p[2],p[3]]}}
    if(M.theme==='roof'){const dy=z=>roofY(st.s+z)-roofY(st.s);for(const s of st.sp||[])if(!((s.pos[3]||0)>=5))s.pos=[s.pos[0],s.pos[1],s.pos[2],(s.pos[3]||0)+dy(s.pos[1])];if(st.boss){st.boss.slots=st.boss.slots.map(q=>[q[0],q[1],q[2],(q[3]||0)+dy(q[1])])}}});if(M.rooms)motelStops(M)})}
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
  const g=new THREE.Group();g.userData.pc=1;g.position.set(M.ox+px,y,-(s+1.3));curMW.G.add(g);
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
// extra rooftop plant along a hand-drawn route: AC units, tanks, hatches, solar rows, pipe runs with raised catwalks.
// Uses its own random stream so the street layout (and the top-down maps) stay the same; keeps clear of the route and the fights.
function roofClutter(M,R){let sd=91357;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647,rn=(a,b)=>a+(b-a)*rr(),pk=a=>a[rr()*a.length|0];
  const keep=[];for(const st of M.stopObjs){for(const c of st.cv||[])keep.push([c[1],st.s+c[2],c[0]==='perch'?0:2]);for(const sp of st.sp||[])keep.push([sp.pos[0],st.s+sp.pos[1],1.6]);if(st.boss)for(const q of st.boss.slots||[])keep.push([q[0],st.s+q[1],1.6]);keep.push([routeAt(M,st.d)[1],st.s,2.4])}
  const used=[];const clear=(x,s,r)=>{if(x-r<-3.6||x+r>20.9)return false;const y=roofY(s);if(!R.some(([a,b])=>s-r>a+.5&&s+r<b-.5))return false;
    for(let i=0;i<M.rS.length;i+=2)if(Math.abs(M.rS[i]-s)<r+3&&Math.hypot(M.rX[i]-x,M.rS[i]-s)<r+1.5)return false;
    for(const [kx,ks,kr] of keep)if(Math.hypot(kx-x,ks-s)<r+kr)return false;for(const [ux,us,ur] of used)if(Math.hypot(ux-x,us-s)<r+ur+.4)return false;return true};
  const grey=[0xa8a8a0,0x9a9c98,0xb8b6ae,0x8a8e90],dk=mat(0x2a2c2e),rail=mat(0xffc21a),grate=mat(0x5a5e62),fanM=mat(0x3a3a3a);
  const fan=(B,x,z,r)=>{SB.add(new THREE.CylinderGeometry(r,r,.08,14),fanM,mtx(B,x,0,z));for(let k=0;k<3;k++)sbox(B,r*2,.03,.06,dk,x,.05,z,k*1.05)};
  const items={
    ac:(B)=>{sbox(B,1.6,1.1,1.2,mat(pk(grey)),0,.55,0);fan(new THREE.Matrix4().makeTranslation(0,1.12,0).premultiply(B),0,0,.42)},
    big:(B)=>{const m=mat(pk(grey));sbox(B,3,1.5,2,m,0,.75,0);for(const x of [-.75,.75])fan(new THREE.Matrix4().makeTranslation(0,1.52,0).premultiply(B),x,0,.55);sbox(B,.7,.7,2.6,m,0,1.1,-2.1);sbox(B,3.1,.12,2.1,dk,0,.06,0)},
    tank:(B)=>{SB.add(new THREE.CylinderGeometry(1.2,1.2,2.4,16),mat(pk([0x8a6a4a,0x7a5a3e,0x9aa0a4])),mtx(B,0,4.2,0));SB.add(new THREE.ConeGeometry(1.3,.6,16),mat(0x5a4a3a),mtx(B,0,5.7,0));for(const lx of [-.8,.8])for(const lz of [-.8,.8])sbox(B,.14,3,.14,dk,lx,1.5,lz);sbox(B,.06,3,.5,rail,1.25,1.5,0)},
    hatch:(B)=>{const m=mat(pk([0xb8b0a0,0xa89e8e]));sbox(B,2.2,2.5,2.4,m,0,1.25,0);sbox(B,2.4,.15,2.6,dk,0,2.55,0);sbox(B,.9,1.9,.06,mat(0x4a5a6a),0,.95,1.22)},
    solar:(B)=>{for(let i=-1;i<=1;i++){sbox(B,1.6,.06,1.1,mat(0x1e2a4a),i*1.7,.7,0,0);sbox(B,.08,.6,.08,dk,i*1.7,.35,.4);sbox(B,.08,.9,.08,dk,i*1.7,.45,-.4)}},
    vents:(B)=>{for(let i=0;i<3;i++){const x=rn(-.6,.6),z=rn(-.6,.6),h=rn(.7,1.6);SB.add(new THREE.CylinderGeometry(.16,.16,h,8),fanM,mtx(B,x,h/2,z));SB.add(new THREE.ConeGeometry(.3,.25,8),fanM,mtx(B,x,h+.12,z))}},
    dish:(B)=>{sbox(B,.15,1.2,.15,dk,0,.6,0);SB.add(new THREE.SphereGeometry(.7,12,6,0,Math.PI*2,0,1.1),mat(0xd8d6d0),mtx(B,0,1.3,.1,0,-1.0))}};
  const R_={ac:1,big:1.9,tank:1.6,hatch:1.6,solar:2.6,vents:.9,dish:.8},W_=[['ac',5],['big',2],['tank',1],['hatch',1],['solar',1.5],['vents',2],['dish',1]],tw=W_.reduce((a,b)=>a+b[1],0);
  const pickT=()=>{let u=rr()*tw;for(const [k,w] of W_){if((u-=w)<0)return k}return'ac'};
  // pipe runs with a raised catwalk along them, near the far parapet and in open stretches
  for(const [a,b,y] of R){for(let tries=0;tries<6;tries++){const len=rn(7,12),s=rn(a+2+len/2,b-2-len/2),x=pk([18.6,19.6,rn(8,16)]);
      let ok=true;for(let ss=s-len/2;ss<=s+len/2;ss+=1)if(!clear(x,ss,1.2)){ok=false;break}if(!ok)continue;for(let ss=s-len/2;ss<=s+len/2;ss+=1)used.push([x,ss,1.2]);
      const B=L0(M,x,s,y);for(const px of [-.35,.35]){SB.add(new THREE.CylinderGeometry(.14,.14,len,8),mat(0x7a7e82),mtx(B,px-.5,.35,0,0,Math.PI/2))}
      sbox(B,1,.06,len,grate,.6,1.05,0);for(const ex of [.1,1.1])sbox(B,.05,.05,len,rail,ex,2.05,0),sbox(B,.04,.04,len,rail,ex,1.55,0);
      for(let k=-len/2;k<=len/2+.01;k+=1.5){for(const ex of [.1,1.1])sbox(B,.05,1.05,.05,rail,ex,1.55,k);sbox(B,.08,1.05,.08,dk,.6,.52,k)}
      for(const e of [-1,1])for(let k=0;k<3;k++)sbox(B,1,.06,.35,grate,.6,.3+k*.35,e*(len/2+.25+k*.35));if(rr()<.5)break}}
  for(const [a,b,y] of R){for(let s=a+1.5;s<b-1.5;s+=rn(1.6,2.6))for(let x=-2.6;x<20.5;x+=rn(2,3.2)){if(rr()>.42)continue;const t=pickT(),r=R_[t],xs=x+rn(-.4,.4),ss=s+rn(-.4,.4);if(!clear(xs,ss,r))continue;used.push([xs,ss,r]);items[t](L0(M,xs,ss,y,pk([0,Math.PI/2,Math.PI,-Math.PI/2])+rn(-.08,.08)))}}}
// on hand-drawn routes, a parked vehicle or stall that the drawn line runs straight through is left out
function routeCut(M,W,G,fn){return function(...a){const vk=M.vi++,q=[],sv=SB.add,nC=G.children.length,nS=W.solids.length;SB.add=(g,m,mx)=>q.push([g,m,mx]);fn.apply(this,a);SB.add=sv;
  const bb=new THREE.Box3();for(const [g,m,mx] of q){if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(mx))}
  for(const c of G.children.slice(nC)){c.updateMatrixWorld(true);bb.union(new THREE.Box3().setFromObject(c))}
  const y=laneY(M,-bb.max.z);let cut=false;if(bb.max.y>y+.3&&bb.min.y<y+1.8)for(let i=0;i<M.rS.length;i++){const px=M.ox+M.rX[i],pz=-M.rS[i];if(px>bb.min.x+.3&&px<bb.max.x-.3&&pz>bb.min.z+.3&&pz<bb.max.z-.3){cut=true;break}}
  if(M.cutSet&&M.cutSet.has(vk))cut=true;if(!cut)M.vbb.push([vk,bb]);
  if(cut&&!M.noCut){(M.cutL=M.cutL||[]).push([fn.name,+(bb.min.x-M.ox+bb.max.x-M.ox).toFixed(1)/2,+(-(bb.min.z+bb.max.z)/2).toFixed(1)]);}if(M.noCut)cut=false;if(cut){for(const c of G.children.slice(nC))G.remove(c);W.solids.length=nS;M.cut=(M.cut||0)+1}else for(const [g,m,mx] of q)SB.add(g,m,mx)}}
// fixed per-mission seeds so each street always builds the same way (these match the top-down maps)
const MSEED={motel:1246131976,skyway:209340969,market:738665517,roof:1827011003,plaza:219245014};
function buildMissionWorld(M){let W=buildMW0(M);if(M.rS&&M.bad&&M.bad.size&&!M.cutSet){M.cutSet=M.bad;W.G.parent&&W.G.parent.remove(W.G);delete MW[M.theme];routeBuild(M);W=buildMW0(M)}return W}
function buildMW0(M){seed=MSEED[M.theme]||seed;M.vi=0;M.vbb=[];const ORIG={sbCar,sbTruck,sbBus,sbUmb,sbStall,sbWorks};mwTextures();const G=new THREE.Group();G.visible=false;scene.add(G);const W={G,solids:[],boxes:[]};MW[M.theme]=W;curMW=W;const saveS=solids;solids=W.solids;SB.add=function(g,m,mx){if(!g.boundingBox)g.computeBoundingBox();W.boxes.push(g.boundingBox.clone().applyMatrix4(mx));return Batch.prototype.add.call(this,g,m,mx)};if(M.rS){sbCar=routeCut(M,W,G,sbCar);sbTruck=routeCut(M,W,G,sbTruck);sbBus=routeCut(M,W,G,sbBus);sbUmb=routeCut(M,W,G,sbUmb);sbStall=routeCut(M,W,G,sbStall);sbWorks=routeCut(M,W,G,sbWorks)}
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
    {const mt=new THREE.MeshLambertMaterial({map:motelTex()});if(M.rooms){SB.add(boxG(9,3.1,70,4,3.1,0,0),mt,L0(M,19.5,30,4.65,0));SB.add(boxG(9,3.1,25.6,4,3.1,0,0),mt,L0(M,19.5,7.8,1.55,0));SB.add(boxG(9,3.1,31.6,4,3.1,0,0),mt,L0(M,19.5,49.2,1.55,0))}else SB.add(boxG(9,6.2,70,4,3.1,0,0),mt,L0(M,19.5,30,3.1,0));sbox(L0(M,15,30),.25,.25,70,mat(0x6a6e72),0,3.0,0);
      sbox(L0(M,14.6,30),1.8,.2,70,mat(0x2b8a92),0,2.95,0);for(let s=-3;s<66;s+=4)sbox(L0(M,13.8,s),.2,3,.2,mat(0x6a6e72),0,1.5,0);sbox(L0(M,13.8,30),.08,1,70,mat(0x6a6e72),0,3.55,0);
      SB.add(planeA(9,2.2,MOTEL),atlasMat,L0(M,13.5,8,8.2,-Math.PI/2));for(let s=0;s<62;s+=7){if(zone(s+2))continue;sbVend(M,14.2,s+2,0,-Math.PI/2);sbCar(M,11.6,s+4.5,0,0,pick(cars))}}
    for(let s=70;s<150;s+=rnd(10,16))sbBlock(M,18,26,s,s+10,4,9);
    for(let s=-5;s<150;s+=rnd(6,10))if(!zone(s))sbCar(M,rnd(3.6,8),s,0,rand()<.5?Math.PI/2:-Math.PI/2,pick(cars),rand()<.3);
    {const st=[64,95,124];for(const s of st){sbStall(M,rnd(12,15),s,0,-Math.PI/2,true);sbVend(M,16,s+3,0,-Math.PI/2)}}
    squadScene(M,2,3);if(!M.rooms)squadScene(M,38,9)}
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
    {const keep=[[3,2,5],[9,38,5],[8,2,5],[14,38,5]];for(const st of M.stopObjs){for(const c of st.cv||[])keep.push([c[1],st.s+c[2],c[0]==='car'?3:1.8]);for(const sp of st.sp||[])keep.push([sp.pos[0],st.s+sp.pos[1],1.3]);if(st.boss)for(const q of st.boss.slots||[])keep.push([q[0],st.s+q[1],1.3])}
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
      for(const x of [-1.3,1.3]){sbox(L0(M,x,c,ym),.06,.06,len+1,mat(0xffc21a),0,1,0);sbox(L0(M,x,c,ym),.04,.04,len+1,mat(0xffc21a),0,.55,0);for(let k=-len/2-.5;k<=len/2+.5;k+=1.2)sbox(L0(M,x,c+k,ym+(y1-y0)*k/len),.05,1,.05,mat(0x3a3a3a),0,.5,0)}sbox(L0(M,0,c,ym-.25),2.6,.12,len+1,mat(0x2a2c2e),0,0,0,0)}
    sbBlock(M,-40,-8,-30,170,18,70);sbBlock(M,26,60,-30,170,30,95);if(M.rS)roofClutter(M,R);
    for(let s=-30;s<170;s+=rnd(8,14))sbCar(M,rnd(-30,50),s,0,rand()*6,pick(cars));
    sbMedic(M,4.4,0,22,Math.PI/2,'stand');sbCasualty(M,4,4,22,0);sbMedic(M,4.9,4,22,-Math.PI/2,'kneel');sbMedic(M,6,6,22,-Math.PI/2,'stand')}
  else{ground(-.03,0x8a8478);walk(-8,40,0,0xb8b0a0);
    for(let s=-16;s<170;s+=6){sbox(L0(M,-4.2,s),.9,6,.9,mat(0xd8d2c4),0,3,0)}sbox(null,3,.5,190,mat(0xc8c2b4),M.ox-4.8,6.2,-77);
    for(let s=-10;s<160;s+=rnd(5,9)){if(zone(s))continue;const k=rand(),x=rnd(4.5,26);if(k<.4)sbCar(M,x,s,0,Math.PI/2+rnd(-.5,.5),pick([0x1c1e22,0xe8e4da,0x2a5ab8]),rand()<.4);else if(k<.6)sbTruck(M,x+1,s,0,rnd(-.3,.3));else if(k<.8)sbBus(M,x+2,s,0,rnd(-.2,.2));else sbCar(M,x,s,0,rnd(-.3,.3),pick([0x1c1e22,0xe8e4da,0x2a5ab8]),false)}
    for(let s=0;s<160;s+=20)sbVend(M,-3.2,s+3,0,Math.PI/2);
    sbBlock(M,-30,-9,-30,170,20,70);sbBlock(M,44,70,-30,170,30,100);
    {const b=L0(M,14,215);SB.add(boxG(50,40,50,6,6),MW.shop,mtx(b,0,20,0));SB.add(boxG(34,220,34,6,6),MW.facs[0],mtx(b,0,150,0));SB.add(boxG(52,10,52,6,6),MW.acc[0],mtx(b,0,105,0));SB.add(planeA(28,7,TOWER),atlasMat,mtx(b,0,48,25.2))}
    squadScene(M,2,4);squadScene(M,38,12);sbCarrier(M,24,-4,0,.3);sbCarrier(M,14,-20,0,-.2)}
  stops.forEach((s,j)=>{if(!M.stopObjs[j].ef)playerCover(M,s,M.rS?routeAt(M,M.stopObjs[j].d)[1]:0)});if(M.rooms)motelRooms(M,G,W);
  // encounter cover from the layouts, already in the scene before you arrive
  for(const st of M.stopObjs){const F=missionFrame(M,st.d),F0={P:new THREE.Vector3(M.ox,laneY(M,st.s),-st.s),T:F.T,R:F.R};const pz=st.cv.filter(c=>c[0]==='perch').map(c=>c[2]);
    if(pz.length){const gs=[];for(const z of pz.sort((a,b)=>a-b)){const g=gs[gs.length-1];if(g&&z-g[1]<3.5)g[1]=z;else gs.push([z,z])}for(const [z0,z1] of gs)walkway(M,st.s,z0,z1,st.cv.find(c=>c[0]==='perch')[3]||7)}
    for(const [type,x,z,h] of st.cv){if(type==='perch')continue;const g=makeCover(type,h||3,t==='motel');g.position.copy(wpos(F0,x,z));
    if(t==='roof')g.position.y=laneY(M,st.s+z);g.rotation.y=yawT(F0);G.add(g)}}
  ({sbCar,sbTruck,sbBus,sbUmb,sbStall,sbWorks}=ORIG);delete SB.add;G.updateMatrixWorld(true);W.pcb=new Set();for(const o of G.children)if(o.isGroup)o.traverse(m=>{if(m.isMesh&&m.material!==hitboxMat){const b=new THREE.Box3().setFromObject(m);W.boxes.push(b);if(o.userData.pc)W.pcb.add(b)}});(M.rS?nudge:weave)(M,W);SB.flush(G);solids=saveS;return W}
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
