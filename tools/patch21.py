src=open('/tmp/t/v20.html').read()
def R(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(c,a[:70]);src=src.replace(a,b)
# hand-drawn routes: encounters stay laid out at the street's x=0 frame, the player's eye comes from the actual rail position
R("const fr=d=>M&&M.tower?towerFrame(d):M&&M.theme?missionFrame(M,d):frameAt(d);","const fr=d=>M&&M.tower?towerFrame(d):M&&M.theme?missionFrame(M,d):frameAt(d);const encF=st=>M&&M.rS&&!M.tower?{P:new THREE.Vector3(M.ox,laneY(M,st.s),-st.s),T:MT.clone(),R:MR.clone(),E:fr(st.d).P}:fr(st.d);")
R("const st=M.stopObjs[stopIdx];const F=fr(st.d);","const st=M.stopObjs[stopIdx];const F=encF(st);")
R("minionT=6;const F=fr(st.d);","minionT=6;const F=encF(st);")
R("function unblock(F,p){const eye=F.P.clone()","function unblock(F,p){const eye=(F.E||F.P).clone()")
R("if(M.theme&&!TW){const eye=F.P.clone()","if(M.theme&&!TW){const eye=(F.E||F.P).clone()")
R("c.body.rotation.y=Math.atan2(F.P.x-p.x,F.P.z-p.z)","c.body.rotation.y=Math.atan2((F.E||F.P).x-p.x,(F.E||F.P).z-p.z)")
open('/tmp/t/v21.html','w').write(src);print('ok')
