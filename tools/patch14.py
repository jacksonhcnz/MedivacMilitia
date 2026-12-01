import re
src=open('/tmp/t/v13.html').read()
def R(a,b,n=1):
    global src
    c=src.count(a);assert c==n,(c,a[:70]);src=src.replace(a,b)
neon=open('/tmp/t/neon.js').read()
R("let VEND=null,STRIPE=null,MEDTEX=null;",neon+"let VEND=null,STRIPE=null,MEDTEX=null;")
i=src.index("  else{let suit=E.suit");j=src.index("'core')}}\n",i)+len("'core')}}\n")
src=src[:i]+"  else neonChar(c,ch,T,bossB,add);\n"+src[j:]
i=src.index("function sbMedic(M,x,s,y,ry,pose){");j=src.index("function sbCasualty",i)
src=src[:i]+"function sbMedic(M,x,s,y,ry,pose){neonMedic(SB,L0(M,x,s,y,ry),pose)}\n"+src[j:]
# idle look-around, civilian waving, hit twist
R("if(c.flinch>0){c.flinch-=dt;c.body.rotation.x=-.25*(c.flinch/.15)}else if(c.state!=='die')c.body.rotation.x=0;",
  "if(c.flinch>0){c.flinch-=dt;const f=Math.max(0,c.flinch/.15);c.body.rotation.x=-.25*f;c.body.rotation.z=(c.seed%2<1?.22:-.22)*f;if(c.headG)c.headG.rotation.x=-.35*f}else if(c.state!=='die'){c.body.rotation.x=0;if(!c.fly)c.body.rotation.z=0}\n"
  "  if(c.headG&&c.state!=='die'&&c.state!=='dead'&&!(c.flinch>0)){const t=performance.now()/1000+c.seed,aim=c.state==='aim';c.headG.rotation.y=Math.sin(t*(aim?.9:.6))*(aim?.06:.2);c.headG.rotation.x=Math.sin(t*1.3)*.05+(aim?.06:0);"
  "if(c.armsC){const k=c.state==='show'?1:.4;c.armsC[0].rotation.z=Math.sin(t*6)*.22*k-.05;c.armsC[1].rotation.z=-Math.sin(t*6+1)*.22*k+.05}if(c.gun&&aim)c.gun.rotation.x=Math.sin(t*2.2)*.015}")
open('/tmp/t/v14.html','w').write(src)
print('ok')
