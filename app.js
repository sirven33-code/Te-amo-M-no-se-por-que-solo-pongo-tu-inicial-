// Animación. Para cambiar textos, videos o imágenes usa config.js
const $=s=>document.querySelector(s),R=Math.random,TAU=Math.PI*2,pick=a=>a[R()*a.length|0];
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;

const MOVIL=matchMedia("(pointer:coarse)").matches||innerWidth<700;

/* ---------- textos ---------- */
$("#title").textContent=CONFIG.titulo+" 🎄";
$("#sobreTitulo").textContent=CONFIG.tituloSobre||"¡Una Navidad para ti!";
$("#letterTitle").textContent=CONFIG.saludo||"Querido amor";
$("#firma").textContent=CONFIG.firma||"Para ti,\ncon todo mi amor";
$("#cartaImg").src=CONFIG.imagenCarta||"imagenes/carta.png";

if(CONFIG.fondoSobre)$("#sobre").style.backgroundImage=`url("${CONFIG.fondoSobre}")`;
if(CONFIG.fondoCarta)$(".page").style.backgroundImage=`url("${CONFIG.fondoCarta}")`;

/* ---------- música ---------- */
const audio=$("#audio"),music=$("#music");audio.src=CONFIG.musica||"musica.mp3";
const label=()=>music.textContent="♫ Música: "+(audio.paused?"apagada":"encendida");
const play=()=>audio.play().catch(()=>{});
audio.onplay=audio.onpause=label;
music.onclick=()=>audio.paused?play():audio.pause();

/* ---------- nieve sobre el sobre ---------- */
const sc=$("#snow"),sx=sc.getContext("2d"),flakes=Array.from({length:70},()=>({x:R(),y:R(),r:1+R()*3.5,v:.00003+R()*.00006}));
const fit=()=>{sc.width=innerWidth;sc.height=innerHeight};addEventListener("resize",fit);fit();
(function fall(t=0){sx.clearRect(0,0,sc.width,sc.height);
  if($("#sobre").classList.contains("on")){sx.fillStyle="#fff";
    for(const f of flakes){sx.beginPath();sx.arc(f.x*sc.width+Math.sin(t/900+f.y*20)*14,(f.y+t*f.v)%1*sc.height,f.r,0,TAU);sx.fill()}}
  requestAnimationFrame(fall)})();
$("#p1").textContent=CONFIG.carta1;$("#song").textContent=CONFIG.cancion;$("#p2").textContent=CONFIG.carta2;

/* ---------- pantallas ---------- */
const show=(id,on)=>$("#"+id).classList.toggle("on",on);
const busy=()=>document.querySelector(".screen.on");
let start=null,opening=false;
$("#envelope").onclick=()=>{if(opening)return;opening=true;play();$("#envelope").classList.add("open");
  setTimeout(()=>{show("sobre",false);show("letter",true);$(".page").scrollTop=0},1900)};
$("#x").onclick=()=>{show("letter",false);if(start===null){opening=false;$("#envelope").classList.remove("open");show("sobre",true)}};
$("#go").onclick=()=>{show("letter",false);start=null};
$("#again").onclick=()=>start=null;
$("#readAgain").onclick=()=>show("letter",true);

function openGift(n){
  const r=CONFIG.regalos[n],v=$("#video");v.textContent="";
  $("#gTitle").textContent="✦ "+r.titulo+" ❤️ ✦";$("#gText").textContent=r.mensaje;
  const link=(r.video||"").trim();
  if(/^https?:\/\//.test(link)){
    const tk=link.match(/tiktok\.com\/.*video\/(\d+)/),yt=link.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if(tk||yt){const f=document.createElement("iframe");f.allow="autoplay; fullscreen; encrypted-media";f.referrerPolicy="strict-origin-when-cross-origin";
      f.src=tk?"https://www.tiktok.com/embed/v2/"+tk[1]:"https://www.youtube.com/embed/"+yt[1];v.append(f)}
    const w=document.createElement("div"),b=document.createElement("button");w.className="center";b.className="btn";b.textContent="Abrir en su aplicación";
    b.onclick=()=>window.open(link,"_blank","noopener");w.append(b);v.append(w);
  }
  show("modal",true);
}
$("#close").onclick=()=>{show("modal",false);$("#video").textContent=""};

/* ---------- imágenes ---------- */
const load=src=>{const i=new Image();i.src=src;i.onerror=()=>console.warn("No se encontró la imagen:",src);return i};
const palomas=CONFIG.palomas.map(load),corazones=CONFIG.corazones.map(load),regalos=CONFIG.regalos.map(r=>load(r.imagen));

/* ---------- lienzo ---------- */
const cv=$("#c"),g=cv.getContext("2d");
let W,H;function size(){const d=Math.min(devicePixelRatio,MOVIL?1.5:2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
addEventListener("resize",size);size();

// partícula redonda con brillo (una por color)
const cache={};
function ball(col){if(cache[col])return cache[col];const c=document.createElement("canvas");c.width=c.height=32;const x=c.getContext("2d"),
  gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,"#fff");gr.addColorStop(.18,col);gr.addColorStop(.4,col);gr.addColorStop(.55,col+"55");gr.addColorStop(1,col+"00");
  x.fillStyle=gr;x.fillRect(0,0,32,32);return cache[col]=c}
const dot=(x,y,r,col)=>g.drawImage(ball(col),x-r*2,y-r*2,r*4,r*4);

// estrella de fondo con destellos
function starSprite(col){const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),
  gr=x.createRadialGradient(32,32,0,32,32,22);gr.addColorStop(0,"#ffffff");gr.addColorStop(.2,col+"cc");gr.addColorStop(1,col+"00");
  x.fillStyle=gr;x.fillRect(0,0,64,64);x.fillStyle="#fff";x.beginPath();
  for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?3.5:(i%4?20:31);x.lineTo(32+Math.cos(a)*l,32+Math.sin(a)*l)}x.fill();return c}
const starImgs=["#ffffff","#9fd0ff","#ffe28a","#ffb0d0"].map(starSprite);
const stars=[];for(let i=0;i<(MOVIL?80:160);i++)stars.push({x:R(),y:R(),s:i<14?18+R()*20:4+R()*10,p:R()*TAU,v:1+R()*3,img:pick(starImgs)});

/* ---------- corazón y árbol de partículas ---------- */
const N=MOVIL?2800:7000,parts=[];
function heart(edge){const t=R()*TAU,k=edge?.96+R()*.08:Math.pow(R(),.35),z=(R()-.5)*75*Math.sqrt(Math.max(.05,1-k*k));
  return[16*Math.sin(t)**3*9*k,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*9*k-35,z]}
function tree(i){const u=i/N;
  if(u<.04)return{p:[(R()-.5)*22,62+R()*28,(R()-.5)*22],c:pick(["#a5642c","#c98a45"]),s:1.8};
  if(u<.11){const h=R(),a=h*TAU*6,r=(1-h)*112+5;return{p:[Math.cos(a)*r,66-h*205,Math.sin(a)*r],c:pick(["#ffd95a","#fff3b0"]),s:1.9}}
  const h=1-Math.sqrt(R()),tier=(h*7)%1,r=((1-h)*108+3)*(1-tier*.42),a=R()*TAU,orn=R()<.04,k=orn?1:Math.pow(R(),.3);
  return{p:[Math.cos(a)*r*k,62-h*205+(R()-.5)*5,Math.sin(a)*r*k],c:orn?pick(["#ff3b5c","#ffd95a","#66d9ff","#ffffff"]):pick(["#2dff85","#17b85f","#12a056","#8dffc0"]),s:orn?3.2:.8+R()*1.1}}
for(let i=0;i<N;i++){const t=tree(i);parts.push({h:heart(i%3==0),t:t.p,tc:t.c,hc:pick(["#ff2e63","#ff5c8a","#d4124a","#ff9ab8","#ff2e63"]),s:t.s*(MOVIL?1.35:1.1),d:R(),a:R()*TAU,q:R()})}
const ribbons=[];["#ffd95a","#ff4d6d","#ffffff","#3dff8b","#66d9ff"].forEach((c,n)=>{const M=MOVIL?150:320;for(let i=0;i<M;i++){const t=i/M,a=n*TAU/5+t*4.5,r=45+t*260;
  ribbons.push({x:Math.cos(a)*r+R()*14,y:92+R()*8,z:Math.sin(a)*r+R()*14,c,s:.7+R()*1.5})}});

/* ---------- objetos que flotan ---------- */
const items=[];
function scatter(type,i){const a=R()*TAU,r=170+R()*290;items.push({type,i,x:Math.cos(a)*r,y:(R()-.5)*460,z:Math.sin(a)*r})}
for(let i=0;i<(MOVIL?12:20);i++)scatter("paloma",i);
for(let i=0;i<(MOVIL?12:20);i++)scatter("corazon",i);
for(let i=0;i<(MOVIL?20:34);i++)scatter("texto",i);
// los regalos giran cerca del árbol para poder tocarlos
CONFIG.regalos.forEach((r,i)=>{const a=i/CONFIG.regalos.length*TAU;items.push({type:"regalo",i,x:Math.cos(a)*150,y:i%2?30:-55,z:Math.sin(a)*150})});

/* ---------- cámara y toques ---------- */
let rot=0,tilt=.3,zoom=1,last=null,down=null,pinch=0,hits=[];const P=new Map();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,e);last=e;down={x:e.clientX,y:e.clientY,moved:false};pinch=0};
cv.onpointermove=e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,e);
  if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)down.moved=true;
  if(P.size>1){if(down)down.moved=true;const[a,b]=[...P.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)zoom=Math.min(2.5,Math.max(.5,zoom*d/pinch));pinch=d}
  else if(down&&down.moved){rot+=(e.clientX-last.clientX)*.006;tilt=Math.min(1.1,Math.max(-.2,tilt+(e.clientY-last.clientY)*.004))}
  last=e};
cv.onpointerup=e=>{P.delete(e.pointerId);
  if(down&&!down.moved){const h=[...hits].reverse().find(h=>Math.hypot(e.clientX-h.x,e.clientY-h.y)<h.r);if(h)openGift(h.n)}
  down=null;pinch=0};
cv.onpointercancel=e=>{P.delete(e.pointerId);down=null};
cv.onwheel=e=>zoom=Math.min(2.5,Math.max(.5,zoom-e.deltaY*.001));
function proj(x0,y0,z0){const c=Math.cos(rot),s=Math.sin(rot),x=x0*c-z0*s,z=x0*s+z0*c,
  y=y0*Math.cos(tilt)-z*Math.sin(tilt),zz=y0*Math.sin(tilt)+z*Math.cos(tilt),f=600/(600+zz),
  k=f*zoom*Math.min(1.6,Math.max(.7,Math.min(W/390,H/520)));return zz<-520?null:{x:W/2+x*k,y:H/2+y*k,z:zz,k}}

function pic(img,x,y,size){if(!img.complete||!img.naturalWidth)return;const k=size/Math.max(img.naturalWidth,img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;g.drawImage(img,x-w/2,y-h/2,w,h)}

// cada mensaje se dibuja una sola vez y luego solo se copia (mucho más fluido)
const FONT='44px "Satisfy","Dancing Script","Segoe Script",cursive',textos={};
function texto(msg,col){const key=msg+col;if(textos[key])return textos[key];
  const c=document.createElement("canvas"),x=c.getContext("2d");x.font=FONT;c.width=Math.ceil(x.measureText(msg).width)+40;c.height=80;
  x.font=FONT;x.textAlign="center";x.textBaseline="middle";x.fillStyle=col;x.shadowColor=col;x.shadowBlur=10;x.fillText(msg,c.width/2,40);return textos[key]=c}
if(document.fonts)document.fonts.load(FONT).catch(()=>{}).then(()=>{for(const k in textos)delete textos[k]});
let prev=0,slow=16,calidad=1,dibujado=false;
function frame(t){
  requestAnimationFrame(frame);
  const dt=Math.min(50,t-prev||16);prev=t;
  // con la carta o el video encima no se anima el fondo
  if(busy()&&dibujado){start=$("#modal").classList.contains("on")?start:t;return}
  dibujado=true;
  // si el celular va lento, dibuja menos partículas
  slow+=(dt-slow)*.05;if(slow>24&&calidad>.45)calidad-=.005;else if(slow<18&&calidad<1)calidad+=.002;
  if(!down&&!busy())rot+=.00013*dt;
  if(busy()&&!$("#modal").classList.contains("on")||start===null)start=t;
  const el=(t-start)/1000,m=clamp((el-4)/3.5),beat=1+.06*Math.pow(Math.max(0,Math.sin(el*4.5)),6)*(1-m);
  g.globalCompositeOperation="source-over";g.globalAlpha=1;
  const bg=g.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.7);
  bg.addColorStop(0,m<.5?"#380a26":"#0b2832");bg.addColorStop(1,"#05071a");g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.globalCompositeOperation="lighter";
  for(const s of stars){const tw=.5+.5*Math.sin(t/1000*s.v+s.p),z=s.s*(.7+.45*tw);g.globalAlpha=.45+.55*tw;g.drawImage(s.img,s.x*W-z/2,s.y*H-z/2,z,z)}
  for(let n=0;n<5;n++){g.strokeStyle=m<.5?"#ff3b6e":"#2dff8a";g.globalAlpha=.28-n*.045;g.lineWidth=2.5;g.beginPath();const r=95+n*38+Math.sin(t/600-n)*6;
    for(let i=0;i<=72;i++){const a=i/72*TAU,q=proj(Math.cos(a)*r,90,Math.sin(a)*r);q&&g.lineTo(q.x,q.y)}g.stroke()}
  for(const d of ribbons){const q=proj(d.x,d.y,d.z);if(!q)continue;g.globalAlpha=.55+.45*Math.sin(t/300+d.x);dot(q.x,q.y,d.s*q.k,d.c)}
  for(const p of parts){if(p.q>calidad)continue;const e=ease(clamp(m*1.7-p.d*.7)),burst=Math.sin(e*Math.PI)*90,a=p.a+e*5,
    q=proj(p.h[0]*beat*(1-e)+p.t[0]*e+Math.cos(a)*burst,(p.h[1]*beat+35*beat-35)*(1-e)+p.t[1]*e+Math.sin(p.a*3)*burst*.5,p.h[2]*(1-e)+p.t[2]*e+Math.sin(a)*burst);
    if(!q)continue;g.globalAlpha=.45+.35*Math.sin(t/250+p.a*7);dot(q.x,q.y,p.s*q.k*.9,e<.5?p.hc:p.tc)}
  const s=proj(0,-155,0);
  if(s&&m>.9){const z=(95+Math.sin(t/250)*12)*s.k;g.globalAlpha=(m-.9)*10;g.drawImage(starImgs[2],s.x-z/2,s.y-z/2,z,z)}

  g.globalCompositeOperation="source-over";hits=[];
  items.map(o=>({o,q:proj(o.x,o.y+Math.sin(t/500+o.i)*6,o.z)})).filter(v=>v.q).sort((a,b)=>b.q.z-a.q.z).forEach(({o,q})=>{
    const near=Math.min(q.k,1.2);g.globalAlpha=Math.max(.3,Math.min(1,q.k));
    if(o.type=="paloma"&&palomas.length)pic(palomas[o.i%palomas.length],q.x,q.y,46*near);
    if(o.type=="corazon"&&corazones.length)pic(corazones[o.i%corazones.length],q.x,q.y,32*near);
    if(o.type=="regalo"){const z=Math.max(36,54*near);g.globalAlpha=1;dot(q.x,q.y,z*.3,"#7a5a18");pic(regalos[o.i],q.x,q.y,z);hits.push({x:q.x,y:q.y,r:z*.65,n:o.i})}
    if(o.type=="texto"&&CONFIG.mensajes.length){const im=texto(CONFIG.mensajes[o.i%CONFIG.mensajes.length],["#ffffff","#ffc2cd","#bfffd8","#ffe9a8"][o.i%4]),k=near*.42;
      g.drawImage(im,q.x-im.width*k/2,q.y-im.height*k/2,im.width*k,im.height*k)}});
}
requestAnimationFrame(frame);
