(function(root){
'use strict';
const {sin,cos,PI,abs,max,min}=Math,cl=(n,l=0,h=1)=>max(l,min(h,n)),smooth=n=>(n=cl(n),n*n*(3-2*n)),pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-c));
function pose(c,t,{x=0,y=0,grab=0,speak=0,dizzy=0,anger=0,board=0,hit=0,gaze=0,look=0,
 walk=0,hang=0,climb=0,ledge=0,gate=0,zoom=1,press=0,ring=0,fromTop=false,
 money=0,write=0,erase=false,word='',progress=1,rail=false,phase=t,scramble=0}={}){
const W=c.canvas.width,S=W/500,ink='#100e2c',purple='#37194f',white='#edfbff',tau=2*PI,q=t*tau/3,b=sin(q),sway=sin(3*q),down=max(0,y),up=max(0,-y),a=max(anger,board),f=abs(x),sides=[-1,1];
c.clearRect(0,0,W,W);c.save();c.scale(S,S);c.lineCap=c.lineJoin='round';
function group(x,y,r=0,s=1,v=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,v)}
const end=()=>c.restore();
function grad(y,z,...colors){let g=c.createLinearGradient(0,y,0,z);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function path(p,color,line=ink,w=6){if(typeof p==='string')p=new Path2D(p);if(color){c.fillStyle=color;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}}
function oval(x,y,u,v,color,line=null,w=5,r=0){let p=new Path2D();p.ellipse(x,y,u,v,r,0,tau);path(p,color,line,w)}
function star(x,y,size,r){group(x,y,r,size);let p=new Path2D();for(let n=0;n<10;n++){let h=n%2?.54:1;p.lineTo(h*sin(n*PI/5),-h*cos(n*PI/5))}p.closePath();path(p,'#ffdc36',ink,3/size);end()}
const lettering='italic bold 59px "Segoe Print", "Comic Sans MS", Arial, sans-serif';
if(write)c.font=lettering;
const reach=write?min(176,max(10,c.measureText(word).width)):0;
const step=phase*tau,pace=abs(walk),stride=sin(step),hoist=sin(step*1.5),
 grip=max(hang,climb),lift=climb*hoist,lean=hang*sin(step*.5),wave=sin(step*2),
 fling=i=>money*(.5+.5*sin(step*2-.72*i)),
 nib=155+cl(progress)*reach, nibY=382+7*sin(phase*46)+6*cos(phase*22);
function beam(px,py,r,col){
 group(px,py,0,r);path('M0 -1 Q.08 -.09 1 0 Q.1 .1 0 1 Q-.1 .1 -1 0 Q-.09 -.1 0 -1',col,null);end()
}
function portal(front){
 if(gate<.001)return;
 group(250,249,.08*sin(phase*tau),gate,gate);
 const dark=c.createRadialGradient(0,0,8,0,0,219);
 dark.addColorStop(0,'#060a2e');dark.addColorStop(.65,'#362188');dark.addColorStop(.92,'#165cf1');dark.addColorStop(1,'#4dfffc');
 if(!front){
  oval(0,0,202,215,dark,'#101450',11);
  for(let j=0;j<42;j++){
   const r=32+((j*47+phase*150)%155),u=j*2.4-phase*tau;
   oval(r*cos(u),r*sin(u),1+j%3,1+j%3,'#d8fdff')
  }
 }
 for(let j=0;j<10;j++){
  const r=188+j*3,u=phase*tau*(j%2?-1:1)+j*2.44;
  let p=new Path2D();p.ellipse(0,0,r,r*1.046,0,u,u+1.54);
  path(p,null,['#9363ff','#6dfbff','#f7fffe'][j%3],j%2?4:7)
 }
 for(let j=0;j<6;j++){
  const a=j*tau/6+step;
  beam(212*cos(a),224*sin(a),11+5*sin(a*3),'#fff');
 }
 end()
}
function bills(front){
 if(money<.001)return;
 for(let j=0;j<14;j++){
  const i=j%2?1:-1,u=(phase+j/14)%1;
  const px=250+i*(109+(73+11*sin(j*7))*u+33*sin(PI*u))+14*sin(j+tau*u),
  py=302-(818+j%4*38)*u+(972+j%4*38)*u*u;
  if((j%3===0||u<.14)!==front)continue;
  group(px,py,i*(u*5+j+.32*sin(12*u)),1,.36+.64*abs(cos(j+u*8)));
  c.globalAlpha=cl(money*min(1,16*u,11*(1-u)));
  path('M-30 -16 Q-5 -10 30 -16 V16 Q0 23 -30 16Z','#92ffbb','#0a473c',4);
  path('M-23 -9 H23 V11 H-23 Z',null,'#279a64',2);
  oval(0,1,10,12,'#168153');c.fillStyle='#eaffcd';c.font='bold 19px Arial';c.textAlign='center';c.fillText('$',0,8);
  end()
 }
}
portal(false);bills(false);
if(pace>.01){
 // A poeira fica no chão durante a transferência de peso.
 group(250,454,0,walk,1);
 for(let j=0;j<3;j++){
   const u=(phase*2+j/3)%1;
   c.globalAlpha=cl(1-u)*cl(pace);
   oval(-69-126*u,-4-26*u*u,7+9*u,6+9*u,'#d2faff','#6685c7',3);
 }
 c.globalAlpha=cl(pace);
 path('M-128 -88 L-188 -88 M-111 -66 L-164 -66',null,'#259fff',6);
 end()
}
const dy=12*down-12*up+hit*12-pace*(6+16*stride*stride)+grip*10-12*lift+money*6*wave;
const arm=i=>[i*(148+8*lean)+8*lean,-164+83*climb*max(0,i*hoist)-dy];
if(rail&&grip){
 group(250,40);
 let bar=new Path2D();bar.roundRect(-201,-16,402,32,13);
 path(bar,'#373348',ink,5);path('M-187 -6 L187 -6',null,'#9fd7cd',4);end()
}
group(250,250,0,zoom);c.translate(-250,-250);
group(250,204+dy);
if(grip){
 for(const i of sides){
  const [ax,ay]=arm(i),line='M'+i*58+' 120 Q'+i*209+' 100 '+ax+' '+ay;
  path(line,null,ink,53);path(line,null,'#452563',42);path(line,null,'#603584',12)
 }
}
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
if(ledge){c.save();c.beginPath();c.rect(-250,-250,500,356-dy);c.clip()}
const bx=-58*x+6*sway*dizzy+39*lean+14*lift,by=-26*down+4*up-15*grab;
group(bx*.55,by+10,.31*x+.045*dizzy*sway+.07*walk-.12*lean,1+.08*down-.1*pace,1-.12*down+.03*up);
path('M27 27 Q118 11 104 102 Q96 84 80 99 L56 109Z',grad(30,100,'#79469c',purple,ink));
path('M-54 33 Q-74 72 -74 126 Q-113 204 -55 219 Q0 239 60 217 Q108 198 73 128 Q73 54 47 31Z',grad(35,220,'#130f2e','#48245f','#35194f','#170e30'));
path('M-49 89 Q-64 148 -40 168 Q-68 160 -62 131Z','#67378b',null);
path('M-47 178 Q-17 149 48 179 L45 202 Q0 174 -47 203Z','#170d2c',null);
for(let i of sides){
let legX=i*(42+f*10+down*18)-x*18+i*walk*(48*stride-24*walk)+16*lean,
 legY=201+grab*6+i*(grab*8*sin(5*q)+x*12)-board*4+pace*(10+16*stride*stride-46*max(0,i*cos(step)))-grip*(15+15*i*sin(step));
if(pace||grip){
 const l='M'+i*34+' 155 Q'+(legX+walk*24)+' 165 '+legX+' '+legY;
 path(l,null,ink,49);path(l,null,'#291441',40);
}
group(legX,legY,i*(.24+down*.6)+x*.35+walk*(.6+i*.39*stride)+grip*.34*i*stride,1,1);
oval(0,0,32,33,'#221236',ink,6);oval(0,5,25,26,grad(-20,29,white,'#caeaff'),ink,4);
path('M-17 9 Q-17 -8 -5 -11 M-6 15 Q-6 3 6 -4',null,'#91bad4',3);end()
}
end();
if(ledge)end();
const headY=-3*b+down*23-up*5+hit*9+4*dizzy*cos(6*q)-board*5+speak*(3*sin(7*q)-4)+scramble*(25+25*cos(step));
group(8*x+gaze*4+11*sway*dizzy+14*walk+13*lean,headY+write*6,.15*x+.19*dizzy*sway+.018*sin(q)+hit*.07+speak*(.035*sin(3*q)-.055)+.08*walk+write*(.08+.04*wave)-.06*lift,1+.044*down+hit*.04,1-.11*down-hit*.06);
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
group(10*gaze+5*x+27*walk+write*(nib-250)*.14,4*look+write*9-11*grip);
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
let m=cl(speak*(.52+.31*sin(14*q)+.17*sin(23*q))+.45*grab+.38*dizzy+.45*hit+.62*money+.36*climb)*(1-a);
group(0,46,0,1+.34*speak,1+.15*speak);
path('M-10 9 L0 0 L10 9',null,ink,3.5);
if(m>.03){group(0,1,0,.62+.45*m,m);path('M-17 2 Q0 -3 17 2 Q15 31 0 31 Q-14 30 -17 2Z','#400d34',ink,4);oval(0,22,10,6,'#ff7992');end()}
end();end();
if(a>.01){group(80,-46,.18*sin(6*q),a);for(let j=0;j<4;j++){c.rotate(PI/2);path('M4 -23 Q3 -5 22 -5',null,ink,10);path('M4 -23 Q3 -5 22 -5',null,'#ff5357',5)}end()}
orbit(true);end();
const cardY=204-61*board,cardScale=.22+.78*board;
function hand(i){
if(grip)return arm(i);
if(ledge)return [i*(99+5*stride),106-dy-42*scramble*max(0,i*hoist)];
if(write)return i===1?[nib-218,nibY-246]:[-108,184];
if(press&&i===1)return [118+26*press,fromTop?173+54*press:-49-114*press];
if(money)return [i*(76+64*fling(i)),149-97*fling(i)];
let px=i*(45+grab*42+down*37+a*15)+x*49+bx*.2,py=153+2*b+grab*(16*sin(5*q+i)-23)+up*46-down*83-a*32-hit*16;
px+=i*pace*14-i*walk*45*stride;py-=pace*(13+22*stride*stride);
if(i===1){px+=speak*(69+9*sin(3*q));py-=speak*(54+12*sin(4*q))}
else {py+=speak*6*sin(7*q)}
return [px*(1-board)+i*142*board,py*(1-board)+cardY*board]}
if(ledge){c.save();c.beginPath();c.rect(-250,-250,500,356-dy);c.clip()}
if(!grip)for(let i of sides){
let [px,py]=hand(i),ax=i*55+bx*.45,ay=108+by*.4;
let line='M'+ax+' '+ay+' Q'+(ax+i*23)+' '+(ay+51-55*down)+' '+px+' '+py;
if(press&&i===1&&!fromTop)line='M55 108 Q208 118 '+px+' '+py;
path(line,null,ink,53);path(line,null,'#43205c',42);path(line,null,'#542b71',16)
}
if(ledge)end();
if(write){
 group(0,178,-.034);
 let pad=new Path2D();pad.roundRect(-119,-58,238,118,12);
 path(pad,'#fff8da',ink,6);
 for(let l of [-17,15,43])path('M-110 '+l+' H110',null,'#b7d7e4',2);
 for(let m=-89;m<=89;m+=35)path('M'+m+' -67 v18',null,'#9657c9',7);
 c.save();c.beginPath();c.rect(-104,-45,15+reach*cl(progress),90);c.clip();
 c.fillStyle='#3b2374';c.font=lettering;c.textAlign='left';
 c.fillText(word, -95,23,176);
 end();end()
}
if(board>.005){
group(0,cardY,0,cardScale);c.globalAlpha=cl(board*3);
let rect=new Path2D();rect.roundRect(-151,-59,302,118,12);path(rect,grad(-58,58,'#fffef7','#fff1d4'),ink,7);
c.textAlign='center';c.fillStyle='#b12243';c.font='900 44px Arial, sans-serif';c.fillText('para aí,',0,-9,238);c.fillStyle=ink;c.font='bold 36px Arial, sans-serif';c.fillText('filha da mãe',0,35,226);end()}
if(write){
 group(nib-250,nibY-204,.6+.09*sin(phase*43));
 path('M0 12 L-11 -16 V-105 H11 V-16 Z','#ffbf39',ink,5);
 path('M-11 -18 L0 12 L11 -18Z','#ffedbf',ink,3);
 path('M-11 -102 V-118 H11 V-102Z','#ff7291',ink,4);
 path('M0 -4 V10',null,ink,6);
 if(erase)path('M-18 -13 H18 V13 H-18Z','#ff95a4',ink,4);
 end()
}
for(let i of sides){
let [px,py]=hand(i);group(px,py,i*(.4-.54*board+grab*.25*sin(5*q+i)),i,1);
oval(0,0,26,30,grad(-29,30,'#ffffff','#e6f7ff','#9ecded'),ink);
path('M-23 2 Q-15 -12 -3 -9 M-24 12 Q-16 0 -6 4',null,'#35516a',3.5);end();
if(press&&i===1&&ring>0){
 group(px,py);c.globalAlpha=1-ring;oval(0,0,27+27*ring,27+27*ring,null,'#64ffdc',7);
 for(let j=0;j<7;j++){c.rotate(tau/7);path('M0 32 V39',null,'#ffdc4a',6)}end()
}
}
end();end();bills(true);portal(true);end()
}

const nomes={
 'andar-esquerda':'Andar à esquerda','andar-direita':'Andar à direita',pendurar:'Pendurar',escalar:'Escalar',
 bravo:'Perder a paciência',portal:'Abrir o portal',clicar:'Tocar na aba',notas:'Jogar notas',escrever:'Escrever',apagar:'Apagar'
};
function ciclo(nome,t){
 const p={phase:t},u=t%1;
 if(nome.startsWith('andar')){p.phase=t+(nome==='andar-direita' ? .91 : .03);p.walk=nome==='andar-direita'?1:-1}
 if(nome==='pendurar')Object.assign(p,{hang:1,rail:true});
 if(nome==='escalar'||nome==='bravo')Object.assign(p,{phase:t+.17,climb:1,rail:true,anger:nome==='bravo'?1:0,gaze:sin(t*PI)});
 if(nome==='portal'){
  const k=.5+.5*cos(2*PI*t);
  p.gate=.95+.05*k;p.zoom=.06+.82*k;p.grab=1;p.x=sin(t*PI)*.65
 }
 if(nome==='clicar'){p.press=.35+.65*(.5+.5*cos((u-.04)*2*PI));p.ring=(u+.08)%1;p.gaze=1;p.look=-1}
 if(nome==='notas')p.money=1;
 if(nome==='escrever'||nome==='apagar'){
   const w=(t+(nome==='apagar' ? .9 : 1.78))%2/2;
   Object.assign(p,{write:1,word:'Fox',erase:nome==='apagar',progress:nome==='apagar'?1-w:w})
 }
 return p
}
root.FoxArte={pose,ciclo,nomes}
})(globalThis);



