import {THREE,Y,K,mat,M,box,tex,c01,io,out,back,lerp,studio,dark,stage,cam,amp,act,screen,laptop,monitor,router,rj45,tower,pad,badge,title,big,caption,show} from './lib.js';

const A=studio(),mz=A.mz,gp=pad(),ro=router(),pl=new THREE.Group(),pj=rj45();pl.add(pj);pl.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,0,-.8],[0,-.05,-1.3],[.2,-.6,-1.6],[.5,-1.6,-1.4],[1.2,-3,-1]].map(p=>new THREE.Vector3(...p))),60,.12,14),mat(K,.4)));A.s.add(gp,ro,pl);
const arcs=(s,n,c)=>{const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(1,.035,12,50,Math.PI*.62),new THREE.MeshBasicMaterial({color:c,transparent:true}));s.add(m);a.push(m)}return a};
const wa=arcs(A.s,3,0x17130f);
/* راوتر وحيطة ولابتوب */
const s2=dark(-1.2),r2=router(),lp=laptop();s2.add(r2,lp);r2.position.set(0,-.95,-4.2);r2.scale.setScalar(1.05);lp.position.set(0,-1.12,2.2);lp.scale.setScalar(.72);lp.rotation.y=Math.PI;const lp2=laptop();lp.visible=false;s2.add(lp2);lp2.scale.setScalar(.7);lp2.position.set(0,-1.12,2.3);
const wv=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(1,.022,12,60,Math.PI*.6),new THREE.MeshBasicMaterial({color:0xffc91f,transparent:true}));m.rotation.x=Math.PI/2;m.rotation.z=Math.PI*.2;s2.add(m);wv.push(m)}
const wall=new THREE.Group();for(let r=0;r<7;r++)for(let i=0;i<7;i++){const b=box(.66,.27,.34,.03,mat([0xb5482f,0xa84129,0xc05437][(r*3+i*5)%3],.85));b.position.set(-2.1+i*.7+(r%2)*.35-.17,r*.3+.14,0);wall.add(b)}s2.add(wall);
/* كابل */
const s3=dark(-1.2),r3=router(),l3=laptop();s3.add(r3,l3);r3.position.set(-.75,-.95,-4);l3.position.set(.35,-1.12,2.1);l3.scale.setScalar(.72);
const cv=new THREE.CatmullRomCurve3([[-.75,-.95,-3.3],[-.8,-1.08,-2.4],[.9,-1.1,-1.6],[1.3,-1.1,-.6],[-.9,-1.1,-.2],[-1.6,-1.1,.9],[-1.2,-1.08,1.9],[-.72,-1.06,2.0]].map(p=>new THREE.Vector3(...p)));s3.add(M(new THREE.TubeGeometry(cv,240,.075,14),mat(0xf2ede0,.4,0,{clearcoat:.4})));const pu=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.13,20,16),new THREE.MeshBasicMaterial({color:0x37e07f}));s3.add(m);pu.push(m)}
const rn=i=>{const s=Math.sin(i*127.1)*43758.5;return s-Math.floor(s)};
const graph=(c,w,h,t,bad)=>{c.fillStyle='#17130f';c.fillRect(0,0,w,h);c.strokeStyle='#332b21';c.lineWidth=4;for(let i=1;i<5;i++){c.beginPath();c.moveTo(0,h*i/5);c.lineTo(w,h*i/5);c.stroke()}c.strokeStyle=bad?'#ff5a4a':'#37e07f';c.lineWidth=16;c.lineJoin='round';c.beginPath();const o=Math.floor(t*12);for(let i=0;i<=34;i++){const k=i+o,y=bad?h*(.62-(rn(k)>.68?.25+.3*rn(k+9):.12*rn(k+3))):h*(.66-.03*rn(k));c[i?'lineTo':'moveTo'](i/34*w,y)}c.stroke();c.fillStyle='#fff';c.font='900 120px C';c.textAlign='center';c.fillText(bad?'البنج بيتنطط':'البنج ثابت',w/2,150)};
const T=[3.5,8.55,11.65,15.65];
window.seek=t=>{title('',0);big('',0);let S;const k=T.findIndex(x=>t<x),i=k<0?4:k;gp.visible=ro.visible=pl.visible=false;wa.forEach(m=>m.visible=false);
if(i==0||i>=3){S=A.s;const l=i==0?t:t-T[i-1];
 if(i==0){const w=back((t-1.9)/.45),s=1-.0*w;gp.visible=true;act(mz,t,{enter:(t+.25)/.55,lh:-.95,rh:-.95,lx:-.72,rx:.72,z:1.35,sad:1,look:t<1.9?0:.6,lookY:t<1.9?-.09:.08});gp.position.set(Math.sin(t*31)*.02,mz.g.position.y-.78+Math.sin(t*23)*.02,1.75);gp.scale.setScalar(.95);gp.rotation.set(-.5,0,Math.sin(t*3)*.06);ro.visible=t>1.88;ro.scale.setScalar(Math.max(.001,.42*w));ro.position.set(1.55,1.5,.7);ro.rotation.set(.25,-.35,0);
  const n=Math.round(60+130*io(t/1.3)+14*Math.sin(Math.floor(t*6)*2.3));title('<span class=dk>البنج عالي؟</span>',(t+.2)*3);big(`<div class=ping style="color:#ff5a4a;font-size:92px">${n}<small> ms</small></div>`,(t-.15)*4,1235)}
 else if(i==3){const p1=back((l-.1)/.45),p2=back((t-13.8)/.45);act(mz,t,{lh:-.65+.5*p1,rh:-.65+.5*p2,look:t<13.7?-1:1,sur:t>13.8?.8:.2});ro.visible=pl.visible=true;ro.scale.setScalar(Math.max(.001,.44*p1));ro.position.set(-1.6,.02-.5+.5*p1+Math.sin(t*3)*.03,.95);ro.rotation.set(.25,.35,0);pl.scale.setScalar(Math.max(.001,.62*p2));pl.position.set(1.62,.1-.5+.5*p2+Math.sin(t*3+1)*.03,1);pl.rotation.set(-1.05,.35,.1);
  wa.forEach((m,j)=>{const q=(t*.9+j/3)%1;m.visible=p1>.5;m.position.set(-1.6,.75,.95);m.scale.setScalar(.18+q*.55);m.rotation.z=Math.PI*.19;m.material.opacity=Math.min(1,q*5,(1-q)*3)});
  title(`<span class="chip sm">تصفح: واي فاي</span>${t>13.8?'<span class="chip yy sm">ألعاب: كابل</span>':''}`,l*3)}
 else{act(mz,t,{enter:l/.55+.2,wave:io((l-.35)/.4),lh:-.55,lx:-1.45,sur:.6});title('<b class=fl>تابعنا!</b>',(l-.3)*3)}
 cam.position.set(Math.sin(t*.5)*.35,.35,i==4?16.2:i==3?17:lerp(17,16.2,io(l/3)));cam.lookAt(0,i==4?-.25:-.62,0)}
else if(i==1){S=s2;const l=t-3.5,d=io((t-5.75)/.4),on=t>6.1;wall.position.set(0,lerp(7,-1.2,d)+(on?Math.exp(-(t-6.1)*8)*Math.abs(Math.sin((t-6.1)*22))*.16:0),-.6);wall.visible=t>5.7;wv.forEach((m,j)=>{const q=(t*.42+j/6)%1,R=.5+q*6.6;m.scale.setScalar(R);m.position.set(0,-.35,-4.2);const past=on&&R>3.6;m.material.opacity=(past?.13:.95)*Math.min(1,q*6,(1-q)*5)});
 r2.led.forEach((x,j)=>x.visible=Math.sin(t*14+j*2)>-.4);const bars=on?lerp(5,1.6,io((t-6.1)/1)):5;lp2.scr.draw((c,w,h)=>{c.fillStyle='#17130f';c.fillRect(0,0,w,h);for(let j=0;j<5;j++){c.fillStyle=bars>j+.5?(bars<3?'#ff5a4a':'#ffc91f'):'#3a3126';c.beginPath();const H=110+j*90;c.roundRect(130+j*160,560-H,120,H,20);c.fill()}});
 cam.position.set(lerp(2.6,1.6,io(l/5)),4.6,12.6);cam.lookAt(0,-1.05,-.6);title(on?'الحيطان بتضعفه':'مريح ومن غير أسلاك',l*3)}
else{S=s3;const l=t-8.55;pu.forEach((m,j)=>{const q=(t*.5+j/9)%1;m.position.copy(cv.getPointAt(q))});l3.scr.draw((c,w,h)=>graph(c,w,h,t,false));r3.led.forEach((x,j)=>x.visible=Math.sin(t*18+j*2)>-.6);cam.position.set(lerp(1.8,.8,io(l/3)),4.4,lerp(12.6,11.6,io(l/3)));cam.lookAt(0,-1.1,-.5);title('الكابل أثبت',l*3)}
show(S);caption(t)};window.ready=true;
