import * as THREE from 'three';
export {THREE};
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const Y=0xffc91f,K=0x17130f,W=1080,H=1920;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);document.getElementById('gl').appendChild(R.domElement);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.0;
const env=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const mat=(c,r=.45,m=0,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...o});
const M=(g,m,p=[0,0,0])=>{const x=new THREE.Mesh(g,m);x.position.set(...p);x.castShadow=x.receiveShadow=true;return x};
const box=(w,h,d,r,m,p)=>M(new RB(w,h,d,4,r),m,p);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const c01=x=>Math.min(1,Math.max(0,x)),io=x=>{x=c01(x);return x*x*(3-2*x)},out=x=>1-Math.pow(1-c01(x),4),back=x=>{x=c01(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},lerp=(a,b,t)=>a+(b-a)*t;
function stage(bg,key=3,amb=.5){const s=new THREE.Scene();s.background=new THREE.Color(bg);s.environment=env;s.environmentIntensity=amb;const l=new THREE.DirectionalLight(0xfff3dd,key);l.position.set(4,8,7);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-6,right:6,top:7,bottom:-6,near:1,far:25});l.shadow.radius=7;l.shadow.bias=-.0004;l.shadow.normalBias=.03;s.add(l);return s}
/* ---- قطع الكمبيوتر ---- */
function sata(){const g=new THREE.Group();g.add(box(2.6,1.8,.22,.09,mat(0x24211e,.35,.75)));
 const t=tex(1024,700,(c,w,h)=>{c.fillStyle='#ffc91f';c.fillRect(0,0,w,h);c.fillStyle='#17130f';c.fillRect(0,h*.68,w,h*.32);c.font='900 270px C';c.textAlign='center';c.fillText('SATA',w/2,h*.5);c.fillStyle='#ffc91f';c.font='900 120px C';c.fillText('2.5" SSD',w/2,h*.9)});
 const f=M(new THREE.PlaneGeometry(2.25,1.5),new THREE.MeshPhysicalMaterial({map:t,roughness:.5}),[0,0,.114]);f.castShadow=false;g.add(f);
 for(const x of[-1.18,1.18])for(const y of[-.78,.78])g.add(M(new THREE.CylinderGeometry(.045,.045,.03,20).rotateX(Math.PI/2),mat(0xbbbbbb,.25,1),[x,y,.112]));
 g.add(box(.95,.12,.12,.02,mat(0x0b0b0b,.6),[-.42,-.94,0]),box(.5,.12,.12,.02,mat(0x0b0b0b,.6),[.45,-.94,0]));return g}
function nvme(){const g=new THREE.Group();g.add(box(3.1,.86,.06,.02,mat(0x123c2a,.5,.1)));
 const lab=tex(512,256,(c,w,h)=>{c.fillStyle='#ffc91f';c.fillRect(0,0,w,h);c.fillStyle='#17130f';c.font='900 150px C';c.textAlign='center';c.fillText('NVMe',w/2,h*.7)});
 for(const x of[-1,-.28])g.add(box(.6,.62,.09,.02,mat(0x0d0d0e,.4,.2),[x,0,.07]));
 g.add(box(1.15,.62,.07,.02,mat(0x1a1a1a,.5),[.72,0,.06]));const p=M(new THREE.PlaneGeometry(1.1,.56),new THREE.MeshPhysicalMaterial({map:lab,roughness:.5}),[.72,0,.098]);p.castShadow=false;g.add(p);
 const gold=mat(0xe8b23a,.25,1);for(let i=0;i<18;i++){if(i==12||i==13)continue;g.add(M(new THREE.BoxGeometry(.11,.028,.066),gold,[1.5,-.36+i*.0425,0]))}return g}
/* ---- ميزو ---- */
function mizo(){const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const bt=tex(1024,512,(c,w,h)=>{const d=c.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=i/w*2*Math.PI,v=j/h*Math.PI,x=-Math.cos(u)*Math.sin(v),y=Math.cos(v),k=c01(((x-.02)-(.22*y)>0?-1:1)*Math.abs((x-.02)-.22*y)*90+.5),o=(j*w+i)*4;d.data[o]=lerp(38,250,k);d.data[o+1]=lerp(33,243,k);d.data[o+2]=lerp(29,228,k);d.data[o+3]=255}c.putImageData(d,0,0)});
 const sk=new THREE.MeshPhysicalMaterial({map:bt,roughness:.32,clearcoat:.6,clearcoatRoughness:.25});const b=M(new THREE.SphereGeometry(1.25,96,64),sk);b.scale.set(1,1.08,.92);body.add(b);
 const blk=mat(K,.35,0,{clearcoat:.5}),yl=mat(Y,.35,0,{clearcoat:.5}),wh=mat(0xffffff,.3,0,{clearcoat:.6});
 const eye=(x,y,r)=>{const e=new THREE.Group();e.position.set(x,y,1.0);const w=M(new THREE.SphereGeometry(r,40,30),wh);w.scale.z=.45;const p=M(new THREE.SphereGeometry(r*.56,32,24),blk,[0,0,r*.27]);p.scale.z=.42;const h=M(new THREE.SphereGeometry(r*.17,16,12),new THREE.MeshBasicMaterial({color:0xffffff}),[r*.2,r*.22,r*.52]);p.castShadow=h.castShadow=false;const pu=new THREE.Group();pu.add(p,h);e.add(w,pu);e.pu=pu;body.add(e);return e};
 const e1=eye(-.42,.42,.3),e2=eye(.42,.44,.38);
 const ring=M(new THREE.TorusGeometry(.47,.055,20,60),yl,[.42,.44,1.16]);body.add(ring);const hd=M(new THREE.CapsuleGeometry(.05,.28,8,16),yl,[.83,.06,1.02]);hd.rotation.z=.75;body.add(hd);
 const br=(x,y,z,mt)=>{const m=M(new THREE.CapsuleGeometry(.055,.32,8,16),mt,[x,y,z]);m.rotation.z=Math.PI/2;m.rotation.order='ZYX';body.add(m);return m};const b1=br(-.42,.9,.86,blk),b2=br(.42,1.05,.8,yl);
 const mouth=new THREE.Group();mouth.position.set(0,-.13,1.13);const mo=M(new THREE.SphereGeometry(.2,32,24),mat(0x5a1410,.6));mo.scale.z=.3;const tg=M(new THREE.SphereGeometry(.12,24,16),mat(0xf2675c,.5),[0,-.09,.035]);tg.scale.set(1,.6,.35);mo.castShadow=tg.castShadow=false;mouth.add(mo,tg);body.add(mouth);
 for(const x of[-.72,.8]){const c=M(new THREE.SphereGeometry(.13,24,16),mat(0xff8a4a,.7),[x,-.02,.86]);c.scale.set(1,.62,.3);c.rotation.y=x>0?.7:-.7;c.castShadow=false;body.add(c)}
 const q=new THREE.Group();q.position.set(0,1.42,0);const cv=new THREE.CatmullRomCurve3([[-.24,.42,0],[-.17,.63,0],[.04,.7,0],[.23,.58,0],[.2,.36,0],[.02,.22,0],[0,.06,0]].map(p=>new THREE.Vector3(...p)));q.add(M(new THREE.TubeGeometry(cv,60,.085,16),blk),M(new THREE.SphereGeometry(.086,16,12),blk,[-.24,.42,0]),M(new THREE.SphereGeometry(.1,20,16),blk,[0,-.1,0]));body.add(q);
 const leg=s=>{const l=M(new THREE.CapsuleGeometry(.14,.42,8,20),blk,[s*.45,-1.5,0]);const f=M(new THREE.SphereGeometry(.3,32,20),mat(0xd8452e,.4,0,{clearcoat:.5}),[s*.5,-1.86,.14]);f.scale.set(1,.55,1.4);g.add(l,f)};leg(-1);leg(1);
 const arm=s=>{const t=M(new THREE.BufferGeometry(),blk);g.add(t);const h=new THREE.Group();const p=M(new THREE.SphereGeometry(.25,32,24),wh);p.scale.set(1.15,.62,1);const th=M(new THREE.CapsuleGeometry(.075,.13,8,16),wh,[-s*.2,.13,.1]);th.rotation.z=s*.5;h.add(p,th);g.add(h);return{h,set(x,y,z){h.position.set(x,y,z);t.geometry.dispose();const a=new THREE.Vector3(s*1.12,body.position.y-.12,.1),e=new THREE.Vector3(x-s*.12,y-.04,z);const m=a.clone().lerp(e,.5);m.y-=.38;m.x+=s*.16;t.geometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a,m,e]),28,.095,14)}}};
 return{g,body,q,mouth,e1,e2,b1,b2,L:arm(-1),R:arm(1)}}

/* ---- helpers ---- */
export function floorY(s){const pts=[];for(let i=0;i<=30;i++){const a=i/30*Math.PI/2;pts.push([Math.sin(a)*3,-Math.cos(a)*3])}const g=new THREE.BufferGeometry(),v=[],ix=[];const prof=[[17,0],...pts.map(p=>[-3-p[0],3+p[1]]),[-6,18]];prof.forEach(p=>v.push(-18,p[1],p[0],18,p[1],p[0]));for(let i=0;i<prof.length-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const f=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xffd21a,roughness:.9,side:THREE.DoubleSide}));f.receiveShadow=true;f.position.y=-2.02;s.add(f)}
export function studio(){const s=stage(0xffc91f,2.3,.5);floorY(s);const mz=mizo();s.add(mz.g);return{s,mz}}
export function dark(fy=-2.2){const s=stage(0x15120e,2.4,.45);const f=M(new THREE.PlaneGeometry(90,90),mat(0x1d1812,.55,.1),[0,fy,0]);f.rotation.x=-Math.PI/2;s.add(f);const p=new THREE.PointLight(0xffc91f,60,16);p.position.set(-4,2,-3);const p2=new THREE.PointLight(0xff8a2a,35,14);p2.position.set(4,-1,-2);s.add(p,p2);s.fog=new THREE.Fog(0x15120e,14,32);return s}
export const cam=new THREE.PerspectiveCamera(30,W/H,.1,80);
export const amp=t=>window.AMP[Math.floor(t*30)]||0;
/* mode: look(-1..1), l/r hand heights, tilt */
export function act(mz,t,{enter=9,lh=-.65,rh=-.65,lx=-1.5,rx=1.5,tilt=0,look=0,lookY=-.02,sur=0,sad=0,wave=0,z=.8}){const a=amp(t),j=back(enter);mz.g.position.y=lerp(-3.6,0,j);mz.body.position.y=Math.sin(t*5.2)*.035+a*.03;mz.body.scale.set(1-a*.012,1+a*.022,1);mz.body.rotation.z=-tilt*.32+Math.sin(t*2.1)*.02;mz.body.rotation.y=Math.sin(t*1.7)*.1+look*.1;mz.q.rotation.z=Math.sin(t*6)*.13;
 mz.L.set(lx,lh+tilt,z);mz.R.set(rx,rh-tilt,z);if(wave){mz.R.set(1.62+Math.sin(t*9)*.22*wave,lerp(rh,1.0,wave),z*.6);mz.R.h.rotation.z=(-.9+Math.sin(t*9)*.35)*wave;mz.R.h.rotation.x=-1.2*wave}
 mz.mouth.scale.set(1.15-a*.25,(sad?.3:.22)+a*1.25,1);const bl=Math.abs(((t+.4)%2.2)-.12)<.07?.08:1;for(const e of[mz.e1,mz.e2]){e.pu.position.set(look*.075,lookY,0);e.scale.y=bl}
 mz.b1.position.y=.9+sur*.13-sad*.03;mz.b2.position.y=1.05+sur*.15-sad*.03;mz.b1.rotation.z=Math.PI/2+.12+sad*.38;mz.b2.rotation.z=Math.PI/2-.12-sad*.38}
/* ---- أدوات ---- */
export function screen(w,h,cw,ch){const c=document.createElement('canvas');c.width=cw;c.height=ch;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));m.x=c.getContext('2d');m.draw=f=>{m.x.save();f(m.x,cw,ch);m.x.restore();t.needsUpdate=true};return m}
export function monitor(){const g=new THREE.Group();g.add(box(3.5,2.05,.16,.07,mat(0x1b1a19,.35,.5)));const s=screen(3.3,1.85,1056,592);s.position.z=.086;g.add(s);g.add(box(.26,.75,.14,.04,mat(0x222120,.35,.6),[0,-1.3,-.12]),box(1.4,.09,.8,.04,mat(0x222120,.35,.6),[0,-1.68,0]));g.scr=s;return g}
export function laptop(c=0x8f8d89){const g=new THREE.Group(),m=mat(c,.32,.85);g.add(box(3,.12,2,.05,m));const k=mat(0x161616,.6);for(let r=0;r<4;r++)for(let i=0;i<12;i++)g.add(box(.18,.04,.16,.012,k,[-1.2+i*.218,.075,-.62+r*.21]));g.add(box(.9,.01,.55,.004,mat(0x7c7a77,.3,.8),[0,.066,.62]));const l=new THREE.Group();l.position.set(0,.05,-.98);l.rotation.x=-.28;l.add(box(3,1.95,.08,.05,m,[0,.98,0]));const s=screen(2.8,1.74,1024,640);s.position.set(0,.99,.045);l.add(s);g.add(l);g.scr=s;return g}
export function router(){const g=new THREE.Group();g.add(box(2.1,.38,1.2,.12,mat(0xf2ede0,.35,0,{clearcoat:.5})));for(const x of[-.85,0,.85]){const a=M(new THREE.CapsuleGeometry(.055,1.05,8,16),mat(0x1a1714,.4),[x,.75,-.5]);a.rotation.z=-x*.22;g.add(a)}g.led=[];for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),new THREE.MeshBasicMaterial({color:0x2fe07a}));l.position.set(-.45+i*.3,.02,.6);g.add(l);g.led.push(l)}return g}
export function rj45(){const g=new THREE.Group();const cl=new THREE.MeshPhysicalMaterial({color:0xeaf4ff,roughness:.15,transparent:true,opacity:.92,clearcoat:1});g.add(box(.62,.5,.9,.04,cl));for(let i=0;i<8;i++)g.add(M(new THREE.BoxGeometry(.035,.04,.4),mat(0xe8b23a,.25,1),[-.23+i*.066,.24,.24]));g.add(box(.2,.05,.7,.02,cl,[0,-.3,-.05]),box(.56,.44,.5,.1,mat(Y,.4,0,{clearcoat:.4}),[0,0,-.6]));return g}
export function tower(){const g=new THREE.Group();g.add(box(2,3.1,1.7,.08,mat(0x1a1918,.35,.6)));const gl=box(.03,2.8,1.45,.01,mat(0x0a0a0a,.1,.2),[1.0,0,0]);g.add(gl);g.fans=[];for(let i=0;i<3;i++){const f=new THREE.Group();f.position.set(0,.98-i*.98,.86);f.add(M(new THREE.TorusGeometry(.4,.045,14,44),new THREE.MeshStandardMaterial({color:Y,emissive:Y,emissiveIntensity:1.4})));const b=new THREE.Group();for(let k=0;k<7;k++){const q=M(new THREE.BoxGeometry(.14,.32,.02),mat(0x3a3733,.5));q.position.set(Math.sin(k/7*6.283)*.2,Math.cos(k/7*6.283)*.2,.01);q.rotation.z=-k/7*6.283+.4;b.add(q)}b.add(M(new THREE.CylinderGeometry(.1,.1,.06,24).rotateX(Math.PI/2),mat(0x111111,.4)));f.add(b);g.add(f);g.fans.push(b)}return g}
export function pad(){const g=new THREE.Group(),m=mat(0x24201c,.4,0,{clearcoat:.5});g.add(box(1.5,.7,.3,.14,m));for(const s of[-1,1]){const h=M(new THREE.CapsuleGeometry(.24,.5,10,20),m,[s*.66,-.32,0]);h.rotation.z=s*.35;g.add(h);g.add(M(new THREE.CylinderGeometry(.13,.13,.12,24).rotateX(Math.PI/2),mat(0x3b352e,.5),[s*.28,-.14,.18]))}[[.55,.2,0xffc91f],[.67,.08,0xe5402f],[.43,.08,0x2fa8e0],[.55,-.04,0x33c06a]].forEach(([x,y,c])=>g.add(M(new THREE.SphereGeometry(.055,16,12),mat(c,.3),[x,y,.16])));g.add(box(.32,.1,.06,.02,mat(0x4a433a,.5),[-.55,.08,.16]),box(.1,.32,.06,.02,mat(0x4a433a,.5),[-.55,.08,.16]));return g}
export function board(){const bd=new THREE.Group();{const t=tex(2048,2048,(c,w,h)=>{c.fillStyle='#17231d';c.fillRect(0,0,w,h);c.strokeStyle='#2c4639';c.lineWidth=5;let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<150;i++){let x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){const l=90+rnd()*260,a=Math.floor(rnd()*8)*Math.PI/4;x+=Math.cos(a)*l;y+=Math.sin(a)*l;c.lineTo(x,y)}c.stroke();c.fillStyle='#8c7a3c';c.beginPath();c.arc(x,y,9,0,7);c.fill()}c.fillStyle='#d8d2c4';c.font='600 54px C';c.fillText('M.2_1',1330,1190)});
const b=M(new RB(9,9,.16,3,.05),[mat(0x0d1712),mat(0x0d1712),mat(0x0d1712),mat(0x0d1712),new THREE.MeshPhysicalMaterial({map:t,roughness:.55}),mat(0x0d1712)]);bd.add(b);
bd.add(box(.3,1.15,.34,.04,mat(0x0a0a0a,.45),[1.72,0,.24]));const go=mat(0xe8b23a,.3,1);bd.add(M(new THREE.CylinderGeometry(.13,.13,.18,24).rotateX(Math.PI/2),go,[-1.62,0,.16]));
for(let i=0;i<9;i++)bd.add(M(new THREE.CylinderGeometry(.15,.15,.4,24).rotateX(Math.PI/2),mat(0x2b2b2e,.3,.7),[-3+i*.52,2.3,.28]));
bd.add(box(3,.9,.45,.1,mat(0x2b2925,.35,.8),[1.3,-2.3,.3]));for(let i=0;i<7;i++)bd.add(box(.06,.82,.18,.02,mat(0x3a3731,.35,.85),[.1+i*.4,-2.3,.55]));
for(let i=0;i<4;i++)bd.add(box(.24,4.4,.36,.04,mat(i%2?0xffc91f:0x131313,.45),[3.0+i*.36,1.2,.26]));
bd.add(box(1.5,1.5,.24,.05,mat(0x9a9a9a,.25,.95),[-2.6,-1.9,.2]))}
 bd.slot=new THREE.Vector3(1.72,0,.3);return bd}
export function badge(ok){const s=screen(1.3,1.3,256,256);s.material.transparent=true;s.draw(c=>{c.clearRect(0,0,256,256);c.fillStyle=ok?'#1fae5f':'#e23b2e';c.beginPath();c.arc(128,128,120,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=28;c.lineCap=c.lineJoin='round';c.beginPath();if(ok){c.moveTo(72,132);c.lineTo(112,172);c.lineTo(186,88)}else{c.moveTo(84,84);c.lineTo(172,172);c.moveTo(172,84);c.lineTo(84,172)}c.stroke()});return s}
/* ---- كلام الشاشة ---- */
const E=id=>document.getElementById(id);
export const title=(h,o=1)=>{const e=E('tt');if(e.d!==h){e.innerHTML=h;e.d=h}e.style.opacity=c01(o);e.style.transform=`translateY(${(1-c01(o))*-40}px)`};
export const big=(h,o=1,top=360)=>{const e=E('bg');if(e.d!==h){e.innerHTML=h;e.d=h}e.style.opacity=c01(o);e.style.top=top+'px'};
export function caption(t){const C=window.CAPS,c=C.find((c,i)=>t>=c[0]-.1&&t<(C[i+1]?C[i+1][0]-.1:99)),el=E('cap');if(!c){el.innerHTML='';return}const w=c[2].split(' '),n=w.reduce((s,x)=>s+x.length+1,0),z=(t-c[0])/(c[1]-c[0])*n;let q=0;el.innerHTML='<span>'+w.map(x=>{const s=q;q+=x.length+1;return `<u class="${z>=q?'on':z>=s?'now':''}">${x}</u>`}).join(' ')+'</span>'}
export const show=S=>R.render(S,cam);
export {Y,K,mat,M,box,tex,c01,io,out,back,lerp,stage,sata,nvme,mizo,RB};
