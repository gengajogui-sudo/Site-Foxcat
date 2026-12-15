(function(root){
'use strict';
const {sin,cos,PI,abs,max,min}=Math,cl=(n,l=0,h=1)=>max(l,min(h,n)),smooth=n=>(n=cl(n),n*n*(3-2*n)),pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-c));
function pose(c,t,{x=0,y=0,grab=0,speak=0,dizzy=0,anger=0,board=0,hit=0,gaze=0,look=0}={}){
const W=c.canvas.width,S=W/500,ink='#100e2c',purple='#37194f',white='#edfbff',tau=2*PI,q=t*tau/3,b=sin(q),sway=sin(3*q),down=max(0,y),up=max(0,-y),a=max(anger,board),f=abs(x),sides=[-1,1];
c.clearRect(0,0,W,W);c.save();c.scale(S,S);c.lineCap=c.lineJoin='round';
function group(x,y,r=0,s=1,v=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,v)}
const end=()=>c.restore();
function grad(y,z,...colors){let g=c.createLinearGradient(0,y,0,z);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function path(p,color,line=ink,w=6){if(typeof p==='string')p=new Path2D(p);if(color){c.fillStyle=color;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}}
function oval(x,y,u,v,color,line=null,w=5,r=0){let p=new Path2D();p.ellipse(x,y,u,v,r,0,tau);path(p,color,line,w)}
function star(x,y,size,r){group(x,y,r,size);let p=new Path2D();for(let n=0;n<10;n++){let h=n%2?.54:1;p.lineTo(h*sin(n*PI/5),-h*cos(n*PI/5))}p.closePath();path(p,'#ffdc36',ink,3/size);end()}
const dy=12*down-12*up+hit*12;
group(250,204+dy);
// Riscos de movimento seguem o eixo e a velocidade do gesto.
function trail(cx,cy,r,force){
  if(force<.08)return;
  group(cx,cy,r);
  for(const k of [-1,0,1]){
    const p=(t*3+(k+1)*.31)%1;
    const size=(k===0?65:42)*force*(.86+.14*sin(p*tau));
    group(k*14,36*p-12,0,1,1);
    c.globalAlpha=cl(force)*(.42+.56*sin(p*PI));
    path('M-3 0 Q-3 -6 0 -6 Q3 -6 3 0 L0 '+size+'Z','#126eff',null);
    end()
  }
  end()
}
for(let i of sides){
  trail(i*127,118,0,up);
  trail(i*68,-94,PI,down);
}
trail(-Math.sign(x)*160,67,Math.sign(x)*PI/2,f);
const bx=-58*x+6*sway*dizzy,by=-26*down+4*up-15*grab;
group(bx*.55,by+10,.31*x+.045*dizzy*sway,1+.08*down,1-.12*down+.03*up);
path('M27 27 Q118 11 104 102 Q96 84 80 99 L56 109Z',grad(30,100,'#79469c',purple,ink));
path('M-54 33 Q-74 72 -74 126 Q-113 204 -55 219 Q0 239 60 217 Q108 198 73 128 Q73 54 47 31Z',grad(35,220,'#130f2e','#48245f','#35194f','#170e30'));
path('M-49 89 Q-64 148 -40 168 Q-68 160 -62 131Z','#67378b',null);
path('M-47 178 Q-17 149 48 179 L45 202 Q0 174 -47 203Z','#170d2c',null);
for(let i of sides){
group(i*(42+f*10+down*18)-x*18,201+grab*6+i*(grab*8*sin(5*q)+x*12)-board*4,i*(.24+down*.6)+x*.35,1,1);
oval(0,0,32,33,'#221236',ink,6);oval(0,5,25,26,grad(-20,29,white,'#caeaff'),ink,4);
path('M-17 9 Q-17 -8 -5 -11 M-6 15 Q-6 3 6 -4',null,'#91bad4',3);end()
}
end();
const headY=-3*b+down*23-up*5+hit*9+4*dizzy*cos(6*q)-board*5+speak*(3*sin(7*q)-4);
group(8*x+gaze*4+11*sway*dizzy,headY,.15*x+.19*dizzy*sway+.018*sin(q)+hit*.07+speak*(.035*sin(3*q)-.055),1+.044*down+hit*.04,1-.11*down-hit*.06);
function orbit(front){
if(dizzy<.01)return;
c.save();c.globalAlpha=cl(dizzy);
for(let j=0;j<3;j++){
let r=4*q+j*tau/3;
if((sin(r)>0)===front)star(166*cos(r),-114+39*sin(r),14+4*sin(r),r*2)
}end()}
orbit(false);
for(let i of sides){
let twitch=pulse(t%3,1.21,1.29,1.31,1.55)*(i>0?.2:.06);
group(i*83,-50,i*(.54*down+.12*hit+.08*f+.035*sin(2*q+i)+twitch)+.16*x, i,1);
path('M-67 -19 Q-35 -60 43 -88 Q61 -94 68 -66 Q86 9 44 57 L2 66Z',grad(-90,48,'#37edff','#007eff','#0056eb','#082477'));
path('M53 -64 Q78 8 35 40 Q53 -1 53 -64','#06236d',null);
path('M-35 -43 Q-8 -62 43 -79',null,'#22dfff',4);end()
}
path('M-130 12 Q-126 -110 -19 -96 Q-6 -96 2 -88 Q105 -124 128 6 Q143 65 50 83 Q-5 108 -84 82 Q-139 59 -130 12Z',grad(-99,83,'#12ceff','#006bff','#0059ee','#07359c'));
path('M-114 -36 Q-98 -84 -41 -89',null,'#36dcff',4);
path('M-7 -93 L8 -75 L6 -90Z','#082777',null);
path('M0 39 C-42 7 -87 59 -154 5 Q-153 44 -125 58 L-151 57 Q-130 90 -81 85 Q-25 109 28 91 Q76 112 123 104 L106 82 Q144 79 158 45 L137 47 L153 16 Q107 42 65 31 Q32 22 0 39Z',grad(18,106,'#ffffff','#dcf3ff','#add6f4'));
path('M-146 22 Q-137 52 -91 58 Q-126 58 -146 22 M54 82 Q96 91 125 68 Q102 95 54 82','#88b6da',null);
const blink=max(pulse(t%3,.61,.69,.71,.82),pulse(t%3,2.45,2.52,2.54,2.65),hit,down*.95)*(1-dizzy);
group(10*gaze+5*x,4*look);
for(let i of sides){
group(39*i,-5+10*a,0,i,1);
if(dizzy>.005){
c.save();c.globalAlpha=cl(dizzy);let p=new Path2D();
for(let n=0;n<=100;n++){let r=n*.303,h=n*.156-7*q;p.lineTo(r*cos(h),r*sin(h))}
path(p,null,ink,12);path(p,null,'#00ff9d',6);end()}
c.globalAlpha=cl(1-dizzy);
let open=max(.018,(1-blink)*(1-.43*a));
c.globalAlpha*=1-smooth((blink-.65)/.25);group(0,10*(1-open)+a*5,0,1,open);
oval(0,0,9.7,41,grad(-40,40,'#10ffad','#00ef86','#008759','#07152c'),'#003a44',1.6);
oval(3,-19,10,5,'white');oval(-3,-8,2.5,2.6,'#cefff9');end();
if(blink>.01||a>.01){c.globalAlpha=cl((1-dizzy)*max(blink,a));group(0,-10*a);path('M-24 0 Q-12 4 21 -17',null,ink,6);end()}
end()}
oval(0,33,10,6,ink);path('M0 36 L0 46',null,ink,3.5);
let m=cl(speak*(.52+.31*sin(14*q)+.17*sin(23*q))+.45*grab+.38*dizzy+.45*hit)*(1-a);
group(0,46,0,1+.34*speak,1+.15*speak);
path('M-10 9 L0 0 L10 9',null,ink,3.5);
if(m>.03){group(0,1,0,.62+.45*m,m);path('M-17 2 Q0 -3 17 2 Q15 31 0 31 Q-14 30 -17 2Z','#400d34',ink,4);oval(0,22,10,6,'#ff7992');end()}
end();end();
if(a>.01){group(80,-46,.18*sin(6*q),a);for(let j=0;j<4;j++){c.rotate(PI/2);path('M4 -23 Q3 -5 22 -5',null,ink,10);path('M4 -23 Q3 -5 22 -5',null,'#ff5357',5)}end()}
orbit(true);end();
const cardY=204-61*board,cardScale=.22+.78*board;
function hand(i){
let px=i*(45+grab*42+down*37+a*15)+x*49+bx*.2,py=153+2*b+grab*(16*sin(5*q+i)-23)+up*46-down*83-a*32-hit*16;
if(i===1){px+=speak*(69+9*sin(3*q));py-=speak*(54+12*sin(4*q))}
else {py+=speak*6*sin(7*q)}
return [px*(1-board)+i*142*board,py*(1-board)+cardY*board]}
for(let i of sides){
let [px,py]=hand(i),ax=i*55+bx*.45,ay=108+by*.4;
let line='M'+ax+' '+ay+' Q'+(ax+i*23)+' '+(ay+51-55*down)+' '+px+' '+py;
path(line,null,ink,53);path(line,null,'#43205c',42);path(line,null,'#542b71',16)
}
if(board>.005){
group(0,cardY,0,cardScale);c.globalAlpha=cl(board*3);
let rect=new Path2D();rect.roundRect(-151,-59,302,118,12);path(rect,grad(-58,58,'#fffef7','#fff1d4'),ink,7);
c.textAlign='center';c.fillStyle='#b12243';c.font='900 44px Arial, sans-serif';c.fillText('para aí,',0,-9,238);c.fillStyle=ink;c.font='bold 36px Arial, sans-serif';c.fillText('filha da mãe',0,35,226);end()}
for(let i of sides){
let [px,py]=hand(i);group(px,py,i*(.4-.54*board+grab*.25*sin(5*q+i)),i,1);
oval(0,0,26,30,grad(-29,30,'#ffffff','#e6f7ff','#9ecded'),ink);
path('M-23 2 Q-15 -12 -3 -9 M-24 12 Q-16 0 -6 4',null,'#35516a',3.5);end()
}
end();end()
}
function sample(mode,t){
let z=pulse(t,0,.38,2.46,3),w=sin(t*PI*4/3),p={};
if(mode==='fala')p.speak=z;
if(mode==='tonto')p.dizzy=z;
if(mode==='placa'){p.anger=pulse(t,0,.12,2.64,3);p.board=pulse(t,.16,.61,2.44,2.94)}
if(mode==='irritado'){p.anger=z;p.hit=z*Math.pow(max(0,cos(t*PI*4)),6)}
if(['esquerda','direita','cima','baixo'].includes(mode)){
p.grab=z;let v=z*(.84+.16*w);
p.x=mode==='esquerda'?-v:mode==='direita'?v:.08*w*z;
p.y=mode==='cima'?-v:mode==='baixo'?v:.09*w*z
}return p}
// Um ciclo completo para cada arquivo, com a ação visível na miniatura.
function ciclo(mode,t){
  const fase={repouso:0,fala:79,irritado:35,esquerda:17,cima:16,direita:17,baixo:16,tonto:50,placa:35};
  const tempo=(t+fase[mode]/40)%3;
  const p=sample(mode,tempo);
  if(mode==='fala')p.speak=1;
  if(mode==='irritado')p.anger=1;
  if(mode==='tonto')p.dizzy=1;
  if(mode==='placa')p.anger=.8+.2*p.board;
  if(p.grab!==undefined){
    const w=sin(tempo*PI*4/3),v=.88+.12*w;
    p.grab=1;
    p.x=mode==='esquerda'?-v:mode==='direita'?v:.08*w;
    p.y=mode==='cima'?-v:mode==='baixo'?v:.09*w;
  }
  return [tempo,p]
}
root.Gato={pose,sample,ciclo};
})(globalThis);


// Site-Foxcat: acréscimos (o desenho e as animações não mudaram):
// - 4º parâmetro aoSoltar(x,y): chamado com a posição (0 a 1) quando o gato é solto depois de arrastado ou movido pelas setas;
// - mover(x,y) e posicao() no objeto devolvido, com a posição de 0 a 1 dentro da área.
Gato.montar=function(area,field,callback=()=>{},aoSoltar=()=>{}){
const pet=document.createElement('button'),canvas=document.createElement('canvas');
pet.type='button';pet.setAttribute('aria-label','Tocar no gato. Use as setas para mover.');
canvas.width=canvas.height=640;canvas.style.cssText='width:100%;height:100%;display:block;pointer-events:none';
pet.style.cssText='background:transparent;border:0;padding:0;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);cursor:grab;touch-action:none;user-select:none;aspect-ratio:1';
area.append(pet);pet.append(canvas);
const ctx=canvas.getContext('2d'),clock=()=>performance.now()/1000,reduce=matchMedia('(prefers-reduced-motion: reduce)'),limit=(v,k=1)=>Math.max(-k,Math.min(k,v));
let drag,clicks=[],last=clock(),raf,voice=0,stun=0,sign=0,angry=0,kick=0,px=.5,py=.5,vx=0,vy=0,eye=0,look=0,mode='',demo='',start=0;
let state={x:0,y:0,grab:0,speak:0,dizzy:0,board:0,anger:0,hit:0,gaze:0,look:0},velocity={...state};
const control=new AbortController(),on=(el,name,fn)=>el?.addEventListener(name,fn,{signal:control.signal});
function place(x,y){
let w=area.clientWidth,h=area.clientHeight;if(!w||!h)return;
let d=Math.min(w,h,Number(area.dataset.tamanho)||360);pet.style.width=d+'px';
px=Math.max(d/2,Math.min(w-d/2,x))/w;py=Math.max(d/2,Math.min(h-d/2,y))/h;
pet.style.left=px*100+'%';pet.style.top=py*100+'%'
}
let ro=new ResizeObserver(()=>place(px*area.clientWidth,py*area.clientHeight));ro.observe(area);place(area.clientWidth/2,area.clientHeight/2);
function falar(ms=750){demo='';voice=clock()+ms/1000}
on(field,'input',()=>falar());
function tap(){
demo='';let t=clock();if(t<sign)return;
clicks=clicks.filter(n=>t-n<2);clicks.push(t);kick=t+.09;angry=t+.47;
if(clicks.length>=5){sign=t+3.2;stun=0;clicks=[]}
}
on(pet,'pointerdown',e=>{
if(drag||e.button!==0)return;demo='';pet.setPointerCapture(e.pointerId);pet.style.cursor='grabbing';
drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:clock(),dir:0,dist:0,turn:[]}
});
on(window,'pointermove',e=>{
const r=pet.getBoundingClientRect();eye=limit((e.clientX-r.left-r.width/2)/200);look=limit((e.clientY-r.top-r.height/2)/180);
const d=drag;if(!d||d.id!==e.pointerId)return;
let dx=e.clientX-d.x,dy=e.clientY-d.y,t=clock();
if(Math.hypot(dx,dy)<(d.moved?2:6))return;
d.moved=true;place(px*area.clientWidth+dx,py*area.clientHeight+dy);
let dt=Math.max(.008,t-d.t);vx=limit(dx/dt/670);vy=limit(dy/dt/670);d.x=e.clientX;d.y=e.clientY;d.t=t;
let axis=Math.abs(dx)>Math.abs(dy)?Math.sign(dx):Math.sign(dy)*2;
if(axis!==d.axis){d.axis=axis;d.dist=0}
d.dist+=Math.max(Math.abs(dx),Math.abs(dy));
if(d.dist>=18&&d.dir!==axis){
if(axis===-d.dir)d.turn.push(t);
d.turn=d.turn.filter(n=>t-n<1.3);d.dir=axis;
if(d.turn.length>=4){d.shaken=true;stun=t+2.2}
}
});
function release(e){
if(drag?.id!==e.pointerId)return;
if(drag.shaken)stun=clock()+2.2;
if(!drag.moved&&e.type==='pointerup')tap();
if(drag.moved)aoSoltar(px,py);
drag=null;pet.style.cursor='grab'
}
for(let s of ['pointerup','pointercancel','lostpointercapture'])on(pet,s,release);
on(pet,'click',e=>{if(e.detail===0)tap()});
on(pet,'keydown',e=>{let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(dir){e.preventDefault();place(px*area.clientWidth+dir[0]*16,py*area.clientHeight+dir[1]*16);aoSoltar(px,py)}});
function loop(){
const t=clock(),dt=Math.min(.05,t-last);last=t;
if(!drag||t-drag.t>.055){vx*=Math.exp(-dt*17);vy*=Math.exp(-dt*17)}
let board=t<sign,dizzy=!board&&t<stun,held=!!drag?.moved&&!board&&!dizzy;
let label=board?'placa':dizzy?'tonto':held?(Math.abs(vx)>Math.abs(vy)?vx>0?'direita':'esquerda':vy>0?'baixo':'cima'):t<angry?'irritado':t<voice?'fala':'repouso';
let target={x:held?vx:0,y:held?vy:0,grab:+held,speak:+(label==='fala'),dizzy:+dizzy,board:+(board&&sign-t<3.04),anger:+(board||t<angry),hit:+(t<kick),gaze:eye,look};
if(demo&&t-start>=3)demo='';
if(demo){label=demo;target=Gato.sample(demo,t-start)}
if(label!==mode){mode=label;callback(mode)}
const steps=Math.ceil(dt*150)||1,h=dt/steps;
for(let k in state){
let goal=target[k]||0,w=k==='hit'?40:k==='board'?17:k==='speak'?26:19,loss=k==='x'||k==='y'||k==='board'?1.24:1.85;
for(let n=0;n<steps;n++){velocity[k]+=h*(w*w*(goal-state[k])-loss*w*velocity[k]);state[k]+=h*velocity[k]}
}
Gato.pose(ctx,reduce.matches ? .25 : t,reduce.matches?{anger:state.anger,board:state.board,speak:state.speak,dizzy:state.dizzy}:state);
raf=requestAnimationFrame(loop)
}
loop();
return {falar,mover(x,y){place(x*area.clientWidth,y*area.clientHeight)},posicao(){return {x:px,y:py}},mostrar(nome){demo=nome;start=clock();sign=stun=voice=angry=kick=0;clicks=[]},destruir(){cancelAnimationFrame(raf);ro.disconnect();control.abort();pet.remove()}}
};

