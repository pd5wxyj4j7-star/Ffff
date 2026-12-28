const W=1080,H=1920,cv=document.getElementById('c'),x=cv.getContext('2d');
const R=Math.PI/180,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,out=p=>1-Math.pow(1-p,3),back=p=>{const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const ar=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,'٬').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const my=a=>Math.log(Math.tan(Math.PI/4+a*R/2));
const {DUR,ST,durs,TE,SK,SC,e:EP}=D,N=D.C.length;window.INFO={DUR,TE};
// slide a shape over the globe at true size: same bearings and distances, new centre
const dest=(o,c)=>{const p1=c[1]*R,l1=c[0]*R;return o.rings.map(r=>r.map(([a,d])=>{const s=Math.asin(Math.sin(p1)*Math.cos(d)+Math.cos(p1)*Math.sin(d)*Math.cos(a));return[(l1+Math.atan2(Math.sin(a)*Math.sin(d)*Math.cos(p1),Math.cos(d)-Math.sin(p1)*Math.sin(s)))/R,Math.max(-84.9,Math.min(84.9,s/R))]}))};
const eq=D.big.rings.map(r=>r.map(([a,d])=>{const q=2*Math.sin(d/2)*SK;return[SC[0]+q*Math.sin(a),SC[1]-q*Math.cos(a)]}));
const poly=(rs)=>{const p=new Path2D();rs.forEach(r=>{r.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath()});return p};
const EQ=poly(eq);const LB=i=>D.C[i].lab.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
// level (y) for a filled fraction, measured on the real shape
const rows=(()=>{const o=new OffscreenCanvas(W,H),c=o.getContext('2d');c.fillStyle='#fff';c.fill(EQ);const d=c.getImageData(0,0,W,H).data,r=new Float64Array(H);for(let j=0;j<H;j++){let s=0;for(let i=0;i<W;i++)s+=d[(j*W+i)*4+3];r[j]=s}return r})();
const tot=rows.reduce((a,b)=>a+b,0);
const BOT=(()=>{for(let j=H-1;j>=0;j--)if(rows[j]>0)return j})();const level=f=>{if(f<=0)return BOT+1;let s=0;const t=f*tot;for(let j=H-1;j>=0;j--){if(s+rows[j]>=t)return j+1-(t-s)/Math.max(rows[j],1);s+=rows[j]}return 0};
let cum=0;const LV=D.C.map(c=>{const a=cum;cum+=c.a/D.TOTAL;return[a,cum]});
const ROWMID=y=>{const o=[];eq.forEach(r=>{const n=r.length;for(let i=0;i<n;i++){const a=r[i],b=r[(i+1)%n];if((a[1]<=y)!=(b[1]<=y))o.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}});o.sort((p,q)=>p-q);let best=[540,540];for(let i=0;i+1<o.length;i+=2)if(o[i+1]-o[i]>best[1]-best[0])best=[o[i],o[i+1]];return best};
const CP=D.C.map(c=>{const p=new Path2D();c.pts.forEach(r=>{r.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath()});
 let b=[1e9,1e9,-1e9,-1e9];c.pts.forEach(r=>r.forEach(q=>{b=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[0]),Math.max(b[3],q[1])]}));return{p,b}});
const tex=new Image(),flags=D.C.map(()=>new Image());
window.ready=(async()=>{tex.src=D.tex;await tex.decode();for(let i=0;i<flags.length;i++){flags[i].src=D.C[i].flag;await flags[i].decode()}await document.fonts.load('60px Lal','أ1');await document.fonts.load('800 60px Cai','أ1')})();
function text(s,px,X,Y,{f='Lal',col='#fff',a=1,sc=1,st=0,al='center'}={}){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(sc,sc);x.font=`${f==='Cai'?800:400} ${px}px ${f}`;x.textAlign=al;x.textBaseline='middle';x.direction='rtl';if(st){x.lineJoin='round';x.lineWidth=st;x.strokeStyle='rgba(4,12,28,.92)';x.strokeText(s,0,0)}x.fillStyle=col;x.fillText(s,0,0);x.restore()}
const pop=(t,a)=>t<a?0:back(cl((t-a)/.35));
function flag(i,X,Y,r){if(r<4)return;x.save();x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(X,Y,r-3,0,7);x.clip();x.drawImage(flags[i],X-r,Y-r,2*r,2*r);x.restore()}
let PJ;
function map(t){
 const p=io(seg(t,2.0,5.0)),F=EP.from,G=EP.to,k=Math.exp(mix(Math.log(F[2]),Math.log(G[2]),p))*(1+t*.01),cx=mix(F[0],G[0],p);let cy=mix(my(F[1]),my(G[1]),p);
 const B=D.texB,hi=my(B[1])-.01,lo=my(B[3])+.01;cy=Math.min(cy,hi-H*.55/k);cy=Math.max(cy,lo+H*.45/k);
 PJ=q=>[W/2+(q[0]-cx)*R*k,H*.55-(my(q[1])-cy)*k];
 x.imageSmoothingQuality='high';for(const o of B[0]===-180?[-360,0,360]:[0]){const a=PJ([B[0]+o,B[1]]),b=PJ([B[2]+o,B[3]]);if(b[0]>0&&a[0]<W)x.drawImage(tex,a[0],a[1],b[0]-a[0]+1,b[1]-a[1])}
 x.fillStyle='rgba(5,16,40,.08)';x.fillRect(0,0,W,H);
 const e=seg(t,3.6,4.8);if(e>0)D.C.forEach(c=>{if(!c.geo.length)return;x.globalAlpha=e;const q=poly(c.geo.map(r=>r.map(PJ)));x.fillStyle=c.col+'66';x.fill(q);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.stroke(q);x.globalAlpha=1});
 const a=D.mover.c;return dest(D.mover,[mix(a[0],EP.dest[0],p),mix(a[1],EP.dest[1],p)]).map(r=>r.map(PJ))}
function saudi(pp,pts,lift,alpha){x.save();x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=20+40*lift;x.shadowOffsetY=8+34*lift;x.fillStyle=`rgba(20,168,96,${alpha})`;x.fill(pp);x.restore();x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=6;x.stroke(pp)}
function shade(){const g=x.createLinearGradient(0,0,0,620);g.addColorStop(0,'rgba(3,10,26,.88)');g.addColorStop(1,'rgba(3,10,26,0)');x.fillStyle=g;x.fillRect(0,0,W,620)}
function bg(t){const g=x.createRadialGradient(540,1000,100,540,1000,1300);g.addColorStop(0,EP.bg[0]);g.addColorStop(1,EP.bg[1]);x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(140,190,255,.07)';x.lineWidth=2;const o=(t*14)%90;for(let i=-1;i<23;i++){x.beginPath();x.moveTo(0,i*90+o);x.lineTo(W,i*90+o);x.stroke()}for(let i=0;i<13;i++){x.beginPath();x.moveTo(i*90,0);x.lineTo(i*90,H);x.stroke()}}
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function draw(t){
 x.globalAlpha=1;x.setTransform(1,0,0,1,0,0);
 const m=io(seg(t,6.7,7.7));
 if(m<1){const pts=map(Math.min(t,6.7+.01*(t-6.7)));
  if(m>0){x.globalAlpha=m;bg(t);x.globalAlpha=1}
  const lift=out(seg(t,1.9,2.4))*(1-m),pulse=t<1.9?.5+.5*Math.sin(t*7):0;
  const lerp=(p0)=>p0.map((r,j)=>r.map((a,i)=>[mix(a[0],eq[j][i][0],m),mix(a[1],eq[j][i][1],m)]));
  if(!D.same){const a=seg(t,3.4,4.6),q=poly(lerp(dest(D.big,D.big.c).map(r=>r.map(PJ))));x.save();x.globalAlpha=a;x.lineJoin='round';x.strokeStyle=m>0?'#fff':'#FFDE59';x.lineWidth=7;x.stroke(q);x.restore()}
  const q=D.same?lerp(pts):pts,pp=poly(q);x.save();if(!D.same)x.globalAlpha=1-m;
  if(pulse){x.save();x.strokeStyle=`rgba(255,222,89,${pulse*.8})`;x.lineWidth=26;x.lineJoin='round';x.stroke(pp);x.restore()}
  saudi(pp,q,lift,mix(mix(.92,.62,seg(t,4.4,5.2)),0,D.same?m:0));x.restore();
  const mr=q.reduce((a,b)=>b.length>a.length?b:a);let bx=[1e9,1e9,-1e9,-1e9];mr.forEach(a=>{bx=[Math.min(bx[0],a[0]),Math.min(bx[1],a[1]),Math.max(bx[2],a[0]),Math.max(bx[3],a[1])]});
  const cx=cl((bx[0]+bx[2])/2,170,910),cy=Math.max((bx[1]+bx[3])/2,640);
  text(EP.name,mix(84,64,seg(t,2,5)),cx,cy,{st:14,a:1-m});
  shade();
  const h=1-seg(t,2.2,2.5);
  text(EP.hook[0],104,540,300,{st:16,a:h,sc:1+.03*Math.sin(t*3)});text(EP.hook[1],EP.hook[1].length>11?112:140,540,440,{st:18,col:'#FFDE59',a:h,sc:1+.03*Math.sin(t*3)});
  const h2=seg(t,2.5,2.8)*(1-seg(t,4.9,5.1));text(EP.move[0],100,540,320,{st:16,a:h2});text(EP.move[1],72,540,435,{st:14,col:'#FFDE59',a:h2});
  const h3=1-seg(t,6.6,6.9);if(t>5.1){text((EP.guess||['خمّن الرقم'])[0],EP.guess?104:130,540,330,{st:16,a:h3,sc:pop(t,5.1)});text((EP.guess||[0,'قبل ما العدّاد يقف'])[1],78,540,455,{st:14,col:'#FFDE59',a:h3,sc:pop(t,5.25)})}
  return}
 bg(t);
 // ---- fill
 let idx=-1;ST.forEach((s,i)=>{if(t>=s)idx=i});
 const shake=ST.reduce((s,a,i)=>{const h=a+durs[i]*.46,d=t-h;return s+(d>0&&d<.3?Math.sin(d*60)*9*(1-d/.3):0)},0);
 x.save();x.translate(0,shake);
 x.save();x.shadowColor='rgba(255,255,255,.35)';x.shadowBlur=50;x.fillStyle='rgba(4,10,24,.62)';x.fill(EQ);x.restore();
 x.save();x.clip(EQ);let topY=null,topF=0,col;
 for(let i=0;i<N;i++){const s=ST[i],d=durs[i],p=out(seg(t,s+d*.42,s+d*.86));if(p<=0)break;
  const y0=level(LV[i][0]),y1=level(mix(LV[i][0],LV[i][1],p)),amp=t<TE+.4?mix(9,2,seg(t,s+d*.42,s+d))*(i===idx?1:0):0;
  x.beginPath();x.moveTo(0,y0+14);for(let X=0;X<=W;X+=12)x.lineTo(X,y1+amp*Math.sin(X*.018+t*9));x.lineTo(W,y0+14);x.closePath();
  const g=x.createLinearGradient(0,y1,0,y0+1);g.addColorStop(0,D.C[i].col);g.addColorStop(1,D.C[i].col+'dd');x.fillStyle=g;
  x.save();x.beginPath();x.rect(0,0,W,y0+.5+(i?2:40));x.clip();x.beginPath();x.moveTo(0,y0+14);for(let X=0;X<=W;X+=12)x.lineTo(X,y1+amp*Math.sin(X*.018+t*9));x.lineTo(W,y0+14);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=4;x.beginPath();for(let X=0;X<=W;X+=12){const Y=y1+amp*Math.sin(X*.018+t*9);X?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore()}
 x.restore();
 x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=7;x.stroke(EQ);
 // labels inside layers
 for(let i=0;i<N;i++){const a=seg(t,ST[i]+durs[i]*.8,ST[i]+durs[i]*1.0);if(a<=0)break;const y0=level(LV[i][0]),y1=level(LV[i][1]),hh=y0-y1;let Y=(y0+y1)/2+1;if(hh<30)continue;const px=Math.min(58,hh*.62);x.font=`400 ${px}px Lal`;const need=x.measureText(LB(i)).width+px+90;for(let k=0;k<20&&ROWMID(Y)[1]-ROWMID(Y)[0]<need&&Y-px*.7>y1;k++)Y-=5;const [l,r]=ROWMID(Y),cx=(l+r)/2;x.save();x.globalAlpha=a;x.font=`400 ${px}px Lal`;const w=x.measureText(LB(i)).width,fr=px*.44,full=w+fr*2+16;flag(i,cx+full/2-fr,Y,fr);text(LB(i),px,cx-fr-8,Y+px*.04,{st:7});x.restore()}
 x.restore();
 // falling countries
 for(let i=0;i<N;i++){const s=ST[i],d=durs[i],u=t-s;if(u<0||u>d*.75)continue;const b=CP[i].b,bw=b[2]-b[0],bh=b[3]-b[1];
  const inn=back(cl(u/.3)),fall=Math.pow(seg(u,d*.26,d*.52),2.2),Y=mix(650,level(LV[i][0])-30,fall),al=1-seg(u,d*.44,d*.6);
  x.save();x.globalAlpha=al;x.translate(540-(b[0]+b[2])/2*inn,Y-(b[1]+b[3])/2*inn);x.scale(Math.max(inn,.01),Math.max(inn,.01));x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=36;x.shadowOffsetY=18;x.fillStyle=D.C[i].col;x.fill(CP[i].p);x.restore();x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=5;x.stroke(CP[i].p);x.restore();
  // drops
  const v=u-d*.46;if(v>0&&v<.5){const y=level(LV[i][0]);for(let k=0;k<22;k++){const vx=(rnd(i*50+k)-.5)*900,vy=-500-rnd(i*70+k*3+333)*700;x.globalAlpha=1-v/.5;x.fillStyle=k%3?D.C[i].col:'#fff';x.beginPath();x.arc(540+vx*v,y+vy*v+1900*v*v,5+9*rnd(k+i),0,7);x.fill()}x.globalAlpha=1}}
 shade();
 if(t<TE){const i=idx,s=ST[i],n=t>s+durs[i]*.46?i+1:i;const hit=s+durs[i]*.46;
  text(D.C[i].n,120,600,265,{st:14,a:seg(t,s,s+.15),sc:pop(t,s)});x.save();x.globalAlpha=seg(t,s,s+.15);x.font='400 120px Lal';const w=x.measureText(D.C[i].n).width;flag(i,600+w/2+75,262,48);x.restore();
  text(ar(D.C[i].a)+' كم²',58,560,378,{f:'Cai',col:'#CFE3FF',a:seg(t,s+.1,s+.25)});
  // counter badge
  const z=t>hit?1+.35*Math.max(0,1-(t-hit)/.3):1;x.save();x.translate(150,320);x.scale(z,z);x.beginPath();x.arc(0,0,88,0,7);x.fillStyle='#FFDE59';x.fill();x.lineWidth=8;x.strokeStyle='#fff';x.stroke();x.restore();text(ar(n),140,150,328,{col:'#0A1B3A',sc:z})}
 else{const e=t-TE;
  if(t<TE+3.95){text(EP.end[0],EP.end[0].length>19?96:112,540,290,{st:18,col:'#FFDE59',sc:pop(t,TE)});text(EP.end[1],92,540,425,{st:16,sc:pop(t,TE+.25)});
   if(t>TE+1.15){const gp=Math.min(108,960/N);D.C.forEach((c,i)=>{const z=pop(t,TE+1.15+i*.07);if(z>0)flag(i,540+((N-1)/2-i)*gp,570,Math.min(46,gp*.44)*z)});}
   if(t>TE+2.25){text('ولسه فاضل مكان!',80,540,700,{st:14,sc:pop(t,TE+2.25)})}}
  else{text('نقيس أنهي دولة',116,540,300,{st:16,sc:pop(t,TE+3.95)});text('المرة الجاية؟',116,540,435,{st:16,col:'#FFDE59',sc:pop(t,TE+4.1)});text('اكتبها في التعليقات',70,540,585,{f:'Cai',st:12,sc:pop(t,TE+4.45)})}
  if(e<2.6)for(let k=0;k<90;k++){const vx=(rnd(k)-.5)*1300,vy=-300-rnd(k+200)*1100;x.save();x.globalAlpha=1-seg(e,1.8,2.6);x.translate(540+vx*e,1000+vy*e+620*e*e);x.rotate(e*8*(rnd(k+9)-.5)*2);x.fillStyle=D.C[k%N].col;x.fillRect(-11,-7,22,14);x.restore()}
  const fl=1-seg(e,0,.25);if(fl>0){x.fillStyle=`rgba(255,255,255,${fl*.7})`;x.fillRect(0,0,W,H)}}
}
window.frame=t=>{draw(t);return cv.toDataURL('image/jpeg',.93)};
