const $=s=>document.querySelector(s);
function go(u){document.body.classList.add('out');setTimeout(()=>location.href=u,700)}
function setup(c){const d=Math.min(devicePixelRatio||1,2);c.width=Math.min(innerWidth*d,1920);c.height=Math.min(innerHeight*d,1080);return c.getContext('2d')}
/* neon butterfly (video style): glowing outline + rainbow veins + sparkles */
const NB=(()=>{
 const U=[[0,0,20,-80,60,-170,130,-215],[130,-215,180,-235,225,-235,228,-200],[228,-200,232,-130,215,-70,180,-10],[180,-10,120,8,50,5,0,0]];
 const L=[[0,0,50,10,140,10,180,10],[180,10,205,60,190,120,170,170],[170,170,175,200,195,230,198,255],[198,255,190,278,165,272,155,245],[155,245,150,215,120,190,90,185],[90,185,60,150,25,80,0,0]];
 const smp=(S,n)=>{const o=[];for(const q of S)for(let i=0;i<n;i++){const t=i/n,m=1-t;o.push([m*m*m*q[0]+3*m*m*t*q[2]+3*m*t*t*q[4]+t*t*t*q[6],m*m*m*q[1]+3*m*m*t*q[3]+3*m*t*t*q[5]+t*t*t*q[7]])}return o};
 const wings=[{o:smp(U,30),h:[25,310]},{o:smp(L,24),h:[285,185]}];
 for(const w of wings){w.r=w.o.filter((p,i)=>i%2==0&&Math.hypot(p[0],p[1])>70);
  w.b=[.58,.8].map(f=>{const seg=[];let cur=[];for(const p of w.o){if(Math.hypot(p[0],p[1])>90)cur.push([p[0]*f,p[1]*f]);else if(cur.length){seg.push(cur);cur=[]}}if(cur.length)seg.push(cur);return seg})}
 const sp=Array.from({length:90},()=>({w:Math.random()*2|0,i:Math.random()*100|0,ox:Math.random()*30-10,oy:Math.random()*30-15,ph:Math.random()*9,h:Math.random()*360}));
 return function(g,x,y,s,fx,p,t){
  g.save();g.translate(x,y);g.scale(s,s);g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';
  const rp=Math.max(0,Math.min((p-.25)/.6,1)),op=Math.min(p*1.6,1);
  for(const d of[-1,1]){g.save();g.scale(d*fx,1);
   wings.forEach((w,wi)=>{
    w.r.forEach((q,i)=>{const k=i/(w.r.length-1);if(k>rp)return;const hu=w.h[0]+(w.h[1]-w.h[0])*k,e=Math.min(1,(rp-k)*4+.15);
     g.strokeStyle=`hsla(${hu},100%,60%,.8)`;g.lineWidth=1.4;g.beginPath();g.moveTo(0,0);
     g.quadraticCurveTo(q[0]*.5*e-q[1]*.06,q[1]*.5*e+q[0]*.06,q[0]*e,q[1]*e);g.stroke()});
    g.shadowBlur=0;g.strokeStyle='rgba(120,255,240,.55)';g.lineWidth=1.3;
    if(p>.6)for(const b of w.b)for(const sg of b){g.beginPath();sg.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
    const n=Math.floor(w.o.length*Math.min(p*1.3,1));g.shadowColor='#2ff';g.shadowBlur=14;g.strokeStyle='#86fff2';g.lineWidth=2.6;
    g.beginPath();for(let i=0;i<n;i++){const q=w.o[i];i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();g.shadowBlur=0});
   if(p>.5)for(const a of sp){const q=wings[a.w].o[a.i%wings[a.w].o.length],tw=.5+.5*Math.sin(t*2+a.ph);
    g.fillStyle=`hsla(${a.h},100%,75%,${tw*op})`;g.beginPath();g.arc(q[0]+a.ox+Math.sin(t+a.ph)*4,q[1]+a.oy+Math.cos(t+a.ph)*4,1.8,0,7);g.fill()}
   g.restore()}
  g.shadowColor='#2ff';g.shadowBlur=12;g.strokeStyle='#9ffff5';g.lineWidth=2.2;g.globalAlpha=op;
  g.beginPath();g.moveTo(0,-34);g.lineTo(0,205);g.stroke();
  for(let j=0;j<9;j++){g.beginPath();g.moveTo(-5,-10+j*22);g.lineTo(5,-10+j*22);g.stroke()}
  for(const d of[-1,1]){g.beginPath();g.moveTo(0,-34);g.bezierCurveTo(d*14,-90,d*60,-170,d*105,-190);g.stroke();g.beginPath();g.arc(d*112,-182,10,0,6.28);g.stroke()}
  g.restore()}})();
function butterfly(g,x,y,s,f){NB(g,x,y,s*.5,.4+.6*Math.abs(Math.cos(f*.4)),1,f)}
/* ambient falling particles: petal | ash | ember */
function ambient(type){const c=document.createElement('canvas');c.className='bg';document.body.prepend(c);let g=setup(c),W=c.width,H=c.height;
 const col={petal:['#ff9ec7','#ffd1e3','#fff'],ash:['#777','#999','#555'],ember:['#c40022','#700','#f33']}[type];
 const P=Array.from({length:60},()=>({x:Math.random()*W,y:Math.random()*H,r:2+Math.random()*5,v:.4+Math.random()*1.2,w:Math.random()*6,c:col[Math.random()*3|0]}));
 (function t(){g.clearRect(0,0,W,H);for(const p of P){p.y+=type=='ember'?-p.v:p.v;p.w+=.03;p.x+=Math.sin(p.w)*.8;
  if(p.y>H+10)p.y=-10;if(p.y<-10)p.y=H+10;g.fillStyle=p.c;g.globalAlpha=.7;g.beginPath();
  type=='petal'?g.ellipse(p.x,p.y,p.r*1.5,p.r,p.w,0,7):g.arc(p.x,p.y,p.r*.6,0,7);g.fill()}requestAnimationFrame(t)})()}
