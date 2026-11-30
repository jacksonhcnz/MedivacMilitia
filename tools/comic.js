// ---------------- comic page between story missions (swap COMICS / drawComic to change the transition) ----------------
const COMICS=[
 [['skyline','DUNE REST, 0640. The families are out.','',['#f0b070','#7a4a6a']],['radio','Then the call comes in from the city.','Medivac, we have casualties all over Neo Kowloon!',['#2a3a4a','#4a6a7a']],
  ['drones','Kilnborn drones have sealed the city limits.','',['#c8d8e8','#6a8aa8']],['map','Only one road is still open: the skyway.','',['#d8d0b8','#a89878']],
  ['carrier','The carriers roll out at first light.','Load up. We punch through.',['#e8c890','#a87850']],['vtol','Next stop: SKYWAY LOCKDOWN.','',['#8ab8e8','#3a6aa8']]],
 [['boom','The Wasp Queen goes down in pieces.','KRAKOOM!',['#ffd040','#ff6a2b']],['skyline','The skyway is ours. The city is wide open.','',['#c8d8e8','#7a9ab8']],
  ['radio','Market Street is calling for help.','Bomb crews in the stalls. People are trapped!',['#3a2a3a','#6a4a5a']],['medics','Every medic grabs a stretcher.','',['#e0c090','#a07050']],
  ['map','Down the off-ramp and straight into the market.','',['#d8d0b8','#a89878']],['carrier','Next stop: MARKET STREET TRIAGE.','Move, move, move!',['#f0c070','#c07040']]],
 [['medics','The wounded are out of the market.','',['#f0c890','#c08850']],['radio','One of them saw who is running the Kilnborn.','Get that witness to the relay alive.',['#2a2a3a','#5a4a6a']],
  ['skyline','The streets below are choked with fire.','',['#ff9a6a','#6a2a4a']],['roof','So the squad takes to the rooftops.','',['#ff9a6a','#3a2a5a']],
  ['drones','Sniper nests watch every gap between the roofs.','Watch for the red lasers.',['#b06a8a','#3a2a5a']],['vtol','Next stop: ROOFTOP RELAY.','',['#ff9a6a','#5a3a7a']]],
 [['radio','The relay is up. The witness talks.','Their command post is at the foot of Arc Tower.',['#1a1a3a','#4a3a6a']],['tower','Everything they have is dug in around it.','',['#6a4a8a','#1a0a2a']],
  ['map','Every squad in the city converges on the plaza.','',['#c8c0d8','#7a6a98']],['carrier','The carriers line up for one last push.','',['#8a7ab0','#2a1a4a']],
  ['medics','Patch up, load up, check your shield.','This ends tonight.',['#7a6aa8','#2a1a3a']],['boom','Next stop: ARC TOWER SIEGE.','',['#ff6a2b','#3a0a2a']]]];
const comicP=panel(3.3,3.3*1200/1800,1800,1200);comicP.position.set(0,1.6,-3.05);comicP.visible=false;comicP.userData.button='comic';rig.add(comicP);buttons.push(comicP);
let comic=null;
function cellArt(x,kind,W,H,c0,c1){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,c0);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(0,0,0,.08)';for(let yy=6;yy<H;yy+=12)for(let xx=(yy/12%2)*6;xx<W;xx+=12){x.beginPath();x.arc(xx,yy,2.2,0,7);x.fill()}
  const ink='#14161a',sil=(col,base,n,hmin,hmax)=>{x.fillStyle=col;let xx=-10;while(xx<W){const w=40+Math.random()*60,h=hmin+Math.random()*(hmax-hmin);x.fillRect(xx,base-h,w,h+400);xx+=w+4}};
  const medic=(cx,cy,s,flip)=>{x.save();x.translate(cx,cy);x.scale(flip?-s:s,s);x.fillStyle='#e8e4da';x.strokeStyle=ink;x.lineWidth=4/s;x.fillRect(-18,-70,36,46);x.strokeRect(-18,-70,36,46);x.fillStyle='#2b8a92';x.fillRect(-20,-62,40,10);
    x.fillStyle='#ff6a2b';x.beginPath();x.moveTo(-10,-40);x.lineTo(0,-48);x.lineTo(10,-40);x.lineTo(10,-34);x.lineTo(0,-42);x.lineTo(-10,-34);x.fill();x.fillStyle='#24282c';x.fillRect(-16,-24,12,40);x.fillRect(4,-24,12,40);
    x.fillStyle='#c08a6a';x.fillRect(-11,-92,22,22);x.fillStyle='#2b8a92';x.fillRect(-14,-98,28,12);x.fillStyle='#35f0e0';x.fillRect(-11,-84,22,5);x.restore()};
  const vtol=(cx,cy,s)=>{x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#e8e4da';x.strokeStyle=ink;x.lineWidth=5;x.beginPath();x.moveTo(-120,0);x.lineTo(90,-10);x.lineTo(130,10);x.lineTo(-110,25);x.closePath();x.fill();x.stroke();
    x.fillStyle='#2b8a92';x.fillRect(-90,6,170,8);for(const ex of [-70,60]){x.fillStyle='#3a3e44';x.beginPath();x.ellipse(ex,-24,46,10,0,0,7);x.fill();x.stroke();x.fillRect(ex-4,-24,8,24)}
    x.fillStyle='#1e2a30';x.fillRect(70,-4,40,10);x.fillStyle='#ff6a2b';x.beginPath();x.moveTo(-30,4);x.lineTo(-18,-6);x.lineTo(-6,4);x.fill();x.restore()};
  const carrier=(cx,cy,s)=>{x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=ink;x.lineWidth=5;x.fillStyle='#e8e4da';x.fillRect(-160,-90,300,80);x.strokeRect(-160,-90,300,80);x.fillRect(60,-130,90,45);x.strokeRect(60,-130,90,45);
    x.fillStyle='#1e2a30';x.fillRect(110,-124,34,26);x.fillStyle='#2b8a92';x.fillRect(-160,-40,300,12);x.fillStyle='#ff6a2b';x.fillRect(-160,-28,300,4);x.fillStyle='#4ab4ff';x.fillRect(80,-140,24,8);x.fillStyle='#ff6a2b';x.fillRect(108,-140,24,8);
    for(const wx of [-120,-40,80]){x.fillStyle='#1a1c1e';x.beginPath();x.arc(wx,-6,26,0,7);x.fill();x.fillStyle='#6a6e72';x.beginPath();x.arc(wx,-6,10,0,7);x.fill()}
    x.fillStyle='#ff6a2b';for(const k of [0,1]){x.beginPath();x.moveTo(-70,-58+k*14);x.lineTo(-50,-74+k*14);x.lineTo(-30,-58+k*14);x.lineTo(-30,-50+k*14);x.lineTo(-50,-66+k*14);x.lineTo(-70,-50+k*14);x.fill()}x.restore()};
  if(kind==='skyline'){sil('rgba(40,30,50,.45)',H*.75,0,180,300);sil(ink,H,0,120,260);x.fillStyle='rgba(255,220,160,.8)';for(let i=0;i<60;i++)x.fillRect(Math.random()*W,H-Math.random()*200,6,8)}
  else if(kind==='vtol'){sil(ink,H,0,40,140);vtol(W*.5,H*.42,1.5);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();const yy=H*.3+i*18;x.moveTo(20,yy);x.lineTo(W*.25,yy);x.stroke()}}
  else if(kind==='carrier'){x.fillStyle='#5a5650';x.fillRect(0,H*.78,W,H);sil('rgba(20,20,26,.5)',H*.78,0,80,220);carrier(W*.5,H*.8,1.3);medic(W*.15,H*.86,1.2);medic(W*.85,H*.86,1.2,true)}
  else if(kind==='medics'){x.fillStyle='#4a463e';x.fillRect(0,H*.75,W,H);medic(W*.25,H*.82,1.8);medic(W*.75,H*.82,1.8,true);x.fillStyle='#d8402a';x.fillRect(W*.28,H*.62,W*.44,14);x.fillStyle='#6a5a4a';x.fillRect(W*.36,H*.58,W*.26,22);x.fillStyle='#c08a6a';x.fillRect(W*.62,H*.57,24,24)}
  else if(kind==='radio'){x.save();x.translate(W*.32,H*.62);x.scale(4,4);x.fillStyle='#c08a6a';x.fillRect(-20,-40,40,44);x.fillStyle='#2b8a92';x.fillRect(-26,-52,52,22);x.fillStyle='#35f0e0';x.fillRect(-20,-30,40,8);x.fillStyle='#24282c';x.fillRect(18,-26,10,22);x.fillRect(26,-30,4,40);x.restore()}
  else if(kind==='drones'){sil(ink,H,0,40,120);for(let i=0;i<16;i++){const dx=40+Math.random()*(W-80),dy=40+Math.random()*H*.55,s=10+Math.random()*16;x.strokeStyle=ink;x.lineWidth=4;x.beginPath();x.moveTo(dx-s,dy-s*.5);x.lineTo(dx+s,dy+s*.5);x.moveTo(dx+s,dy-s*.5);x.lineTo(dx-s,dy+s*.5);x.stroke();x.fillStyle='#ff2030';x.beginPath();x.arc(dx,dy,4,0,7);x.fill()}}
  else if(kind==='map'){x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=2;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke()}
    x.fillStyle='rgba(60,50,40,.25)';for(let i=0;i<14;i++)x.fillRect(Math.random()*W,Math.random()*H,40+Math.random()*80,40+Math.random()*80);x.strokeStyle='#ff6a2b';x.lineWidth=10;x.setLineDash([22,14]);x.beginPath();x.moveTo(60,H-60);x.bezierCurveTo(W*.3,H*.4,W*.6,H*.9,W-80,90);x.stroke();x.setLineDash([]);
    x.fillStyle='#2b8a92';x.beginPath();x.arc(60,H-60,18,0,7);x.fill();x.fillStyle='#d8402a';x.beginPath();x.arc(W-80,90,22,0,7);x.fill()}
  else if(kind==='boom'){x.fillStyle='#fff3a0';x.beginPath();for(let i=0;i<22;i++){const a=i/22*6.283,r=i%2?W*.2:W*.42;x.lineTo(W/2+Math.cos(a)*r,H*.55+Math.sin(a)*r)}x.closePath();x.fill();x.strokeStyle=ink;x.lineWidth=6;x.stroke();sil(ink,H,0,40,110)}
  else if(kind==='roof'){sil('rgba(30,20,40,.5)',H*.55,0,100,260);x.fillStyle=ink;x.fillRect(0,H*.7,W*.42,H);x.fillRect(W*.5,H*.62,W*.5,H);x.fillRect(W*.4,H*.66,W*.14,8);x.strokeStyle='#ff2030';x.lineWidth=3;x.beginPath();x.moveTo(W*.9,H*.2);x.lineTo(W*.3,H*.6);x.stroke();
    medic(W*.24,H*.7,1.2);medic(W*.62,H*.62,1.2)}
  else if(kind==='tower'){sil('rgba(20,10,30,.6)',H,0,60,160);x.fillStyle=ink;x.fillRect(W*.4,40,W*.2,H);x.fillRect(W*.34,H*.35,W*.32,30);x.fillStyle='#ff6a2b';x.font='900 32px Orbitron,sans-serif';x.textAlign='center';x.fillText('ARC TOWER',W*.5,H*.33);
    x.fillStyle='rgba(255,120,40,.7)';for(let i=0;i<10;i++){x.beginPath();x.arc(Math.random()*W,H-20-Math.random()*60,20+Math.random()*30,0,7);x.fill()}}}
function wrapText(x,t,X,Y,maxW,lh){const ws=t.split(' ');let line='',y=Y;for(const w of ws){const tt=line?line+' '+w:w;if(x.measureText(tt).width>maxW&&line){x.fillText(line,X,y);line=w;y+=lh}else line=tt}x.fillText(line,X,y);return y}
function drawComic(){const x=comicP.userData.ctx,W=1800,H=1200,cw=580,ch=570,gx=15,gy=20;const page=COMICS[comic.n];x.fillStyle='#f4ead8';x.fillRect(0,0,W,H);
  for(let i=0;i<6;i++){const cx=gx+(i%3)*(cw+15),cy=gy+(i/3|0)*(ch+20);x.save();x.translate(cx,cy);
    if(i<comic.shown){const [kind,cap,bub,[c0,c1]]=page[i];x.save();x.beginPath();x.rect(0,0,cw,ch);x.clip();cellArt(x,kind,cw,ch,c0,c1);x.restore();
      x.font='700 30px Rajdhani,sans-serif';x.textAlign='left';x.textBaseline='top';const lines=Math.ceil(x.measureText(cap).width/(cw-60))+ (cap.length>40?0:0);x.fillStyle='#ffe066';x.fillRect(12,12,cw-24,22+lines*34);x.strokeStyle='#14161a';x.lineWidth=4;x.strokeRect(12,12,cw-24,22+lines*34);
      x.fillStyle='#14161a';wrapText(x,cap,26,24,cw-60,34);
      if(bub){x.font='700 30px Rajdhani,sans-serif';const bw=Math.min(cw-80,x.measureText(bub).width+40),bl=Math.ceil((x.measureText(bub).width+40)/(cw-80)),bh=26+bl*34,bx=cw-bw-30,by=ch-bh-60;
        x.fillStyle='#fff';x.strokeStyle='#14161a';x.lineWidth=4;x.beginPath();x.ellipse(bx+bw/2,by+bh/2,bw/2+16,bh/2+12,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(bx+40,by+bh+4);x.lineTo(bx+10,by+bh+46);x.lineTo(bx+80,by+bh+2);x.fill();
        x.fillStyle='#14161a';x.textAlign='center';wrapText(x,bub,bx+bw/2,by+14,bw-10,34)}}
    else{x.fillStyle='#e0d6c4';x.fillRect(0,0,cw,ch)}
    x.strokeStyle='#14161a';x.lineWidth=8;x.strokeRect(0,0,cw,ch);x.restore()}
  if(comic.shown>=6){x.fillStyle='#14161a';x.fillRect(W-520,H-58,500,50);x.fillStyle='#ffc21a';x.font='900 28px Orbitron,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SHOOT TO DEPLOY',W-270,H-33)}
  comicP.userData.tex.needsUpdate=true}
function playComic(i){if(!COMICS[i]){startMission(i+1);return}comic={n:i,next:i+1,shown:0,t:0};state='comic';ui.visible=false;comicP.visible=true;msg.visible=false;drawComic();setDesk(false);if(!inXR())$('xhair').classList.remove('hide')}
function comicTick(dt){if(!comic)return;comic.t+=dt;const want=Math.min(6,1+Math.floor(comic.t/1.7));if(want!==comic.shown){comic.shown=want;drawComic();sfx.reload()}if(comic.t>6*1.7+8)comicGo()}
function comicGo(){if(!comic)return;if(comic.shown<6){comic.shown=6;comic.t=6*1.7;drawComic();return}const n=comic.next;comic=null;comicP.visible=false;startMission(n)}
