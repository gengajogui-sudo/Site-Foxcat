/* Fox · Flua Fox. Carregue fox-arte.js antes deste arquivo. */
/* Site-Foxcat: acréscimos para guardar a posição escolhida pelo visitante (o resto é o original):
   - opção posicao: {x,y} de 0 a 1 para começar num lugar salvo;
   - opção aoSoltar(pos): chamada com {x,y} quando o Fox é solto depois de arrastado ou movido pelas setas,
     e com null quando volta ao canto (voltar()).
   - opção evitar (padrão '[data-fox-evitar]'): áreas que o Fox não cobre quando está parado ou jogando
     notas (ex.: o total e o botão do pedido). Ele vai para cima, para baixo ou para o lado, onde cobrir menos.
   - ao escrever e ao se pendurar num campo, ele escolhe entre acima, abaixo e os lados do campo o lugar que
     cobre menos outros controles (antes ficava sempre acima e podia tapar o campo vizinho).
   As partes novas estão marcadas com "Site-Foxcat". */
(function(root){
'use strict';
const time=()=>performance.now()/1000;
const {min,max,abs,sin,cos,PI}=Math;
const clamp=(n,a=0,b=1)=>min(b,max(a,n));
function ease(t){t=clamp(t);return t*t*(3-2*t)}
const mix=(a,b,u)=>a+(b-a)*u;
function visible(el){
 if(!el?.isConnected||!el.getClientRects().length||el.closest('[inert],[hidden],[aria-hidden="true"]'))return false;
 const r=el.getBoundingClientRect(),s=getComputedStyle(el);
 return r.width>1&&r.height>1&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth&&s.visibility==='visible'&&s.opacity!=='0'
}
function montar(settings={}){
 if(!root.FoxArte)throw Error('Carregue fox-arte.js antes de fox.js');
 if(document.querySelector('[data-fox-ator]'))throw Error('Já existe um Fox nesta página.');
 const cfg={tamanho:152,bravoApos:6.5,intervalo:16,paineis:'[data-fox-painel]',campos:'[data-fox-escrita]',chat:'[data-fox-chat]',evitar:'[data-fox-evitar]',...settings};
 const life=new AbortController(),on=(el,name,fn,opts={})=>el?.addEventListener(name,fn,{...opts,signal:life.signal});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canvas=document.createElement('canvas'),btn=document.createElement('button');
 const ctx=canvas.getContext('2d'),ruler=document.createElement('canvas').getContext('2d');
 canvas.dataset.foxAtor='';canvas.setAttribute('aria-hidden','true');
 canvas.width=canvas.height=480;
 canvas.style.cssText='position:fixed;left:0;top:0;pointer-events:none;z-index:2147483500;will-change:transform;max-width:none;display:block';
 btn.type='button';btn.setAttribute('aria-label','Fox. Arraste, toque ou mova com as setas.');
 btn.style.cssText='position:fixed;left:0;top:0;z-index:2147483501;background:transparent;padding:0;border:0;border-radius:40%;cursor:grab;touch-action:none;user-select:none;';
 document.body.append(canvas,btn);
 let now=time(),last=now,raf=0,dead=false,nextWalk=now+7,walk=null,nav=null,drag=null;
 let focus=null,hover=null,script=null,blocked=null,home=null,lastMode='',taps=[];
 let anger=0,hit=0,sign=0,stun=0,speech=0,coins=0,coinStart=0,moveX=0,moveY=0;
 let eyeX=0,eyeY=0,eyeAt=0,frameX=0,frameY=0,frameSize=0,phase=0,returned=0;
 let base={},baseSpeed={};
 const p0=cfg.posicao;if(p0&&p0.x>=0&&p0.x<=1&&p0.y>=0&&p0.y<=1)home={x:p0.x,y:p0.y};
 const viewport=()=>{
  const v=window.visualViewport;
  const w=v?.width||innerWidth,h=v?.height||innerHeight;
  const left=v?.offsetLeft||0,top=v?.offsetTop||0;
  const size=min(cfg.tamanho,w<560?116:cfg.tamanho,h*.48,w*.5);
  return {w,h,size,left,top,right:left+w,bottom:top+h};
 };
 function startPoint(v){
  const {w,h,size,left,top}=v;
  const x=home?home.x*w:w-min(145,w*.18);
  const y=home?home.y*h:h-min(199,max(128,h*.255));
  return {x:left+clamp(x,size*.43,w-size*.43),y:top+clamp(y,size*.48,h-size*.48)}
 }
 const savePoint=(x,y)=>{const v=viewport();home={x:(x-v.left)/v.w,y:(y-v.top)/v.h}};
 function falar(ms=760){speech=time()+ms/1000}
 function comprar(){if(reduced.matches)return;sign=stun=anger=hit=0;coinStart=time();coins=coinStart+3;walk=null}
 function andar(dir=-1){
  if(reduced.matches||drag||nav)return;
  const v=viewport(),a=startPoint(v);
  const span=min(v.w*.4,v.size*1.8),d=dir<0?-1:1;
  let x=clamp(a.x+span*d,v.left+.5*v.size,v.right-.5*v.size);
  if(abs(x-a.x)<v.size*.54)x=clamp(a.x-span*d,v.left+.5*v.size,v.right-.5*v.size);
  walk={t:time(),delta:x-a.x};nextWalk=time()+cfg.intervalo
 }
 function cancelNav(){
  if(nav){clearTimeout(nav.timer);nav=null}
 }
 // A única ação real de navegação é o callback recebido da página.
 function trocar(tab,commit,opts={}){
  if(dead)return;
  cancelNav();walk=null;coins=0;script=null;hover=null;nextWalk=time()+7;
  taps=[];sign=stun=anger=hit=speech=0;blocked=null;base={};baseSpeed={};
  if(reduced.matches||!visible(tab)||document.hidden){commit();return}
  const st={t:time(),tab,x:frameX,y:frameY,done:false};
  nav=st;
  st.fire=()=>{
   if(dead||nav!==st||st.done)return;
   st.done=true;clearTimeout(st.timer);
   commit();
   if(opts.pedido&&nav===st){coinStart=st.t+.94;coins=coinStart+3}
  };
  st.timer=setTimeout(st.fire,540)
 }
 function portal(v,t){
  const u=t-nav.t;
  let r=nav.tab.getBoundingClientRect();
  if(r.width&&r.height)nav.rect=r;
  r=nav.rect||r;
  const size=min(v.size,v.w*.27,146),cx=r.left+r.width/2;
  const top=r.top-v.top>size*.88;
  const flip=cx<v.left+size*.65;
  const tx=cx+(flip?1:-1)*size*.288;
  const ty=top?r.top+9-size*.36:r.bottom-9+size*.418;
  if(u<.24){
   return {name:'portal',x:nav.x,y:nav.y,size:v.size,hard:true,p:{gate:ease(u/.1),zoom:1-ease((u-.055)/.18),phase:u*2}}
  }
  const emerge=ease((u-.24)/.19),out=ease((u-.67)/.23);
  let p={phase:u*2,gate:(1-ease((u-.35)/.16))+out*(1-ease((u-.84)/.1)),zoom:emerge*(1-out),
   press:.001+.999*ease((u-.375)/.165)*(1-ease((u-.61)/.11)),ring:clamp((u-.54)/.18),fromTop:top,gaze:1,look:top?1:-1};
  return {name:'clicar',x:tx,y:ty,size,hard:true,flip,p}
 }
 function tap(){
  const t=time();if(t<sign)return;
  taps=taps.filter(n=>t-n<2);taps.push(t);hit=t+.09;anger=t+.48;
  if(taps.length>=5){sign=t+3.2;stun=0;taps=[]}
 }
 on(btn,'pointerdown',e=>{
  if(drag||e.button!==0||nav)return;
  walk=null;coins=0;hover=null;focus=null;script=null;
  btn.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,originalX:frameX,originalY:frameY,dx:0,dy:0,dir:0,dist:0,t:time(),turns:[]}
 });
 on(window,'pointermove',e=>{
  const t=time();eyeAt=t;eyeX=e.clientX;eyeY=e.clientY;
  const d=drag;if(!d||e.pointerId!==d.id)return;
  let dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(Math.hypot(dx,dy)<(d.moved?1:6))return;
  let dt=max(.008,t-d.t);moveX=clamp(dx/dt/670,-1,1);moveY=clamp(dy/dt/670,-1,1);
  d.t=t;d.x=e.clientX;d.y=e.clientY;d.dx+=dx;d.dy+=dy;d.moved=true;
  savePoint(d.originalX+d.dx,d.originalY+d.dy);
  let axis=abs(dx)>abs(dy)?Math.sign(dx):2*Math.sign(dy);
  if(axis!==d.axis){d.dist=0;d.axis=axis}
  d.dist+=max(abs(dx),abs(dy));
  if(d.dist>=18&&axis!==d.dir){
   if(axis===-d.dir)d.turns.push(t);
   d.turns=d.turns.filter(n=>t-n<1.3);d.dir=axis;
   if(d.turns.length>=4){d.shaken=true;stun=t+2.2}
  }
 });
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(drag.shaken)stun=time()+2.2;
  if(!drag.moved&&e.type==='pointerup')tap();
  if(drag.moved&&home)cfg.aoSoltar?.({...home});
  drag=null;nextWalk=time()+cfg.intervalo
 }
 for(const k of ['pointerup','pointercancel','lostpointercapture'])on(btn,k,release);
 on(btn,'click',e=>{if(!e.detail)tap()});
 on(btn,'keydown',e=>{
  let d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(d){e.preventDefault();walk=null;savePoint(frameX+16*d[0],frameY+16*d[1]);cfg.aoSoltar?.({...home})}
 });
 // Só os controles de texto explicitamente marcados aceitam desenho.
 function safe(el){
  if(!el?.matches?.(cfg.campos)||el.disabled||el.readOnly||el.closest('[data-fox-privado]'))return false;
  if(!(el instanceof HTMLTextAreaElement||el instanceof HTMLInputElement&&el.type==='text'))return false;
  return !/pass|senha|token|credit|cc-|card|otp|one-time|cvc|cpf|c[oó]digo/i.test([el.autocomplete,el.name,el.id].join(' '))
 }
 on(document,'focusin',e=>{
  focus=safe(e.target)?e.target:null;
  if(focus)coins=0;
  script=null;walk=null
 });
 on(document,'focusout',e=>{if(focus===e.target){focus=null;script=null}});
 on(document,'pointerover',e=>{if(e.pointerType==='mouse'&&safe(e.target))hover=e.target});
 on(document,'pointerout',e=>{if(hover===e.target)hover=null});
 function pencil(el,del=false){
  if(!safe(el))return;
  focus=el;
  const i=el.selectionStart??0;
  const abstract=el.dataset.foxEscrita==='tracos';
  const word=abstract?'∿'.repeat(min(3,i)):Array.from(el.value.slice(max(0,i-10),i)).slice(-4).join('');
  const ink=del?(script?.after||word||' '):word;
  const letters=Array.from(ink);
  ruler.font='italic bold 59px "Segoe Print", "Comic Sans MS", Arial, sans-serif';
  const start=clamp(ruler.measureText(letters.slice(0,-1).join('')).width/max(1,ruler.measureText(ink).width));
  script={t:time(),del,word:ink,after:word,start};
  walk=null;coins=0
 }
 on(document,'input',e=>{
  if(e.target.matches?.(cfg.chat)){falar();return}
  if(!e.isComposing)pencil(e.target,e.inputType?.startsWith('delete'))
 });
 on(document,'compositionend',e=>pencil(e.target));
 function caret(el,r){
  const css=getComputedStyle(el),pad=parseFloat(css.paddingLeft)||0;
  if(el.dataset.foxEscrita==='tracos')return r.left+pad+min(r.width*.74,(el.selectionStart??0)*8);
  ruler.font=css.font||css.fontSize+' '+css.fontFamily;
  const text=el.value.slice(0,el.selectionStart??0).split('\n').pop();
  let width=ruler.measureText(text).width;
  if(el instanceof HTMLTextAreaElement)width%=max(1,el.clientWidth-pad*2);
  return clamp(r.left+width+pad-el.scrollLeft,r.left+6,r.right-6)
 }
 // Site-Foxcat: quanto o Fox (centro x,y, tamanho s) cobriria de outros controles e áreas a evitar.
 // Sair da tela ou ficar sob o topo fixo (62 px) conta como cobrir muito.
 const CONTROLES='input,textarea,button,select,a,[data-fox-reserva]';
 function cobre(v,x,y,s,el){
  const L=x-s*.3,R=x+s*.3,T=y-s*.42,B=y+s*.42;
  let area=0;
  if(L<v.left||R>v.right||T<v.top+62||B>v.bottom)area+=1e6;
  for(const e of document.querySelectorAll(CONTROLES+(cfg.evitar?','+cfg.evitar:''))){
   if(e===el||e===btn||el?.contains(e)||e.contains?.(el))continue;
   const z=e.getBoundingClientRect();
   if(!z.width||z.bottom<T||z.top>B||z.right<L||z.left>R)continue;
   area+=max(0,min(R,z.right)-max(L,z.left))*max(0,min(B,z.bottom)-max(T,z.top))*(e.matches(cfg.evitar||'x-nada')?4:1);
  }
  return area
 }
 // Site-Foxcat: entre as opções, a que cobre menos (no empate, a primeira da lista).
 function melhor(v,opcoes,s,el){
  let escolha=opcoes[0],menor=Infinity;
  for(const o of opcoes){const c=cobre(v,o.x,o.y,s,el);if(c<menor-1){menor=c;escolha=o}}
  return escolha
 }
 // Site-Foxcat: parado ou jogando notas, sai de cima das áreas marcadas com data-fox-evitar.
 function desviar(v,pt){
  if(!cfg.evitar)return pt;
  const s=v.size;
  for(const e of document.querySelectorAll(cfg.evitar)){
   if(!visible(e))continue;
   const r=e.getBoundingClientRect();
   if(!(pt.x+s*.3>r.left&&pt.x-s*.3<r.right&&pt.y+s*.42>r.top&&pt.y-s*.42<r.bottom))continue;
   return melhor(v,[{x:pt.x,y:r.top-s*.46-4},{x:pt.x,y:r.bottom+s*.46+4},{x:r.right+s*.34+4,y:pt.y},{x:r.left-s*.34-4,y:pt.y},
    {x:pt.x,y:pt.y}],s,null)
  }
  return pt
 }
 function atField(el,v,t){
  const r=el.getBoundingClientRect(),a=script?t-script.t:10;
  let size=min(v.size*.87,140,r.width*1.12),x=r.right-size*.36;
  if(a<1.35){
   const del=script.del,q=ease(a/(del ? .24 : .19));
   const above=r.top-v.top>size*.96+14||r.top-v.top>v.bottom-r.bottom;
   const cx=caret(el,r)+size*.1;
   // Site-Foxcat: acima ou abaixo da caixa (o original escolhia só pelo espaço), ou ao lado, onde cobrir menos
   const cima={x:cx,y:r.top-size*.5-16},baixo={x:cx,y:r.bottom+size*.5+4};
   const lugar=melhor(v,[above?cima:baixo,above?baixo:cima,{x:r.right+size*.36,y:r.top+r.height/2},{x:r.left-size*.36,y:r.top+r.height/2}],size,el);
   const p={write:1,phase:script.t+min(.32,a),word:del&&q===1?script.after:script.word,
    progress:del&&q<1?mix(1,script.start,q):mix(script.start,1,q),erase:del&&q<1};
   return {name:del?'apagar':'escrever',x:lugar.x,y:lugar.y,size,p}
  }
  script=null;
  // Prefere a borda inferior. Em formulários densos deixa o corpo atrás da caixa.
  // Site-Foxcat: pendurado embaixo, na borda de cima ou ao lado da caixa, onde cobrir menos controles.
  const lado=r.left-v.left>v.right-r.right?{x:r.left-size*.36,y:r.top+r.height/2,p:{look:1,gaze:1}}:{x:r.right+size*.36,y:r.top+r.height/2,p:{look:1,gaze:-1}};
  const lugar=melhor(v,[{x,y:r.bottom+.42*size,p:{hang:1}},{x,y:r.top-.12*size,p:{ledge:1,look:1}},lado],size,el);
  return {name:'pendurar',size,x:lugar.x,y:lugar.y,p:lugar.p}
 }
 function detect(v,pt,t){
  const overlap=(r)=>pt.x+v.size*.31>r.left&&pt.x-v.size*.31<r.right&&pt.y+v.size*.4>r.top&&pt.y-v.size*.4<r.bottom;
  const els=Array.from(document.querySelectorAll(cfg.paineis)).filter(visible);
  const el=els.reverse().find(node=>overlap(node.getBoundingClientRect()));
  if(!el){blocked=null;return}
  if(el!==blocked?.el)blocked={el,t,begin:pt.y};
  const r=el.getBoundingClientRect(),elapsed=t-blocked.t;
  const anger=ease((elapsed-cfg.bravoApos)/.25);
  const size=min(v.size*.84,137),left=r.left-v.left>v.right-r.right;
  const edge=left?r.left:r.right;
  if(max(r.left-v.left,v.right-r.right)<size*.62){
   const x=clamp(r.right-size*.52,v.left+size*.4,v.right-size*.4);
   if(r.top>v.top+size*.58)return {name:anger?'bravo':'escalar',x,y:r.top-size*.12,size,p:{ledge:1,scramble:1,phase:elapsed,anger,look:1}};
   return {name:anger?'bravo':'escalar',x,y:r.top+size*.42,size:min(size,80),p:{climb:1,anger}}
  }
  let k=elapsed%3.3,low=min(r.bottom-size*.51,max(blocked.begin,r.top+size*.93)),high=r.top+size*.42;
  let y=mix(low,high,ease(k/1.95)*(1-ease((k-2.49)/.81)));
  return {name:anger?'bravo':'escalar',x:edge+(left?-1:1)*size*.294,y,size,p:{climb:1,anger,gaze:left?1:-1,look:-1,phase:elapsed}}
 }
 function scene(v,t){
  let pt=startPoint(v);
  if(nav){
   if(t-nav.t>=.54)nav.fire();
   if(nav&&t-nav.t<.94)return portal(v,t);
   nav=null;frameSize=0;returned=t
  }
  const p={x:0,y:0,grab:0,anger:0,board:0,speak:0,dizzy:0,hit:0,gaze:0,look:0};
  if(t-eyeAt<4){p.gaze=clamp((eyeX-pt.x)/200,-1,1);p.look=clamp((eyeY-pt.y)/180,-1,1)}
  let name='repouso';
  if(t<sign){name='placa';p.anger=1;p.board=+(sign-t<3.04)}
  else if(t<stun){name='tonto';p.dizzy=1}
  else if(drag?.moved){
   name='arrastar';p.grab=1;
   if(t-drag.t<.08){p.x=moveX;p.y=moveY}
  }else if(t<anger){name='irritado';p.anger=1;p.hit=+(t<hit)}
  else if(!drag){
   if(!walk&&t>=nextWalk&&!focus&&!hover&&!blocked&&t>=coins&&t>=speech&&cfg.intervalo>0&&!reduced.matches)andar();
   if(walk){
    const u=(t-walk.t)/1.86;
    if(u>=2)walk=null;
    else{
     const amount=(1-cos(u*PI))*.5;
     pt.x+=walk.delta*amount;p.walk=Math.sign(walk.delta)*clamp(sin(u*PI)*2.8,-1,1);
     p.phase=phase;name=p.walk<0?'andar-esquerda':'andar-direita'
    }
   }
   pt=desviar(v,pt); // Site-Foxcat
   let stuck=detect(v,pt,t);
   if(t<coins&&t>=coinStart){
    return {x:stuck?.x??pt.x,y:stuck?.y??pt.y,name:'notas',size:stuck?v.size*.85:v.size*1.17,
     p:{money:min(ease((t-coinStart)/.22),ease((coins-t)/.3)),phase:t-coinStart,speak:.42}}
   }
   if(stuck){if(walk)savePoint(pt.x,pt.y);walk=null;stuck.p.speak=t<speech ? .63 : 0;return stuck}
   const field=focus||hover;
   if(field&&safe(field)&&visible(field)&&!reduced.matches){walk=null;return atField(field,v,t)}
   if(t<speech){name='fala';p.speak=1;walk=null;p.walk=0}
  }
  return {...pt,name,p,size:v.size,hard:!!drag,base:true}
 }
 function loop(){
  if(dead)return;
  const t=time(),dt=clamp(t-last,0,.05),v=viewport();last=t;
  phase+=dt*1.52;
  const sc=scene(v,t);
  if(dead)return;
  const still=reduced.matches,u=sc.hard||!frameSize||still?1:1-Math.exp(-dt*18);
  const size=frameSize=mix(frameSize,sc.size,u);
  const special=sc.name==='clicar';
  frameX=mix(frameX,special?sc.x:clamp(sc.x,v.left+size*.4,v.right-size*.4),u);
  frameY=mix(frameY,special?sc.y:clamp(sc.y,v.top+size*.47,v.bottom-size*.47),u);
  const dest=sc.p;
  if(sc.base){
   const sub=Math.ceil(dt*150)||1;
   for(const k of ['x','y','grab','anger','board','speak','dizzy','hit','gaze','look','walk']){
    let value=base[k]||0,speed=baseSpeed[k]||0,w=k==='hit'?45:22;
    for(let i=0;i<sub;i++){
      speed+=((dest[k]||0)-value)*w*w*dt/sub-1.72*w*speed*dt/sub;
      value+=speed*dt/sub
    }
    base[k]=value;baseSpeed[k]=speed;dest[k]=value
   }
  }else {base={};baseSpeed={}}
  canvas.style.width=canvas.style.height=size+'px';
  canvas.style.transform='translate3d('+(frameX-size/2)+'px,'+(frameY-size/2)+'px,0)'+(sc.flip?' scaleX(-1)':'');
  const under=document.elementsFromPoint(frameX,frameY).some(el=>el!==btn&&el.matches('a,button,input,textarea,select,video,[role="button"],[data-fox-reserva]'));
  const clickable=!!drag||sc.base&&!focus&&!hover&&!blocked&&!under;
  btn.style.pointerEvents=clickable?'auto':'none';btn.tabIndex=clickable?0:-1;
  btn.style.width=size*.53+'px';btn.style.height=size*.72+'px';
  btn.style.transform='translate3d('+(frameX-size*.265)+'px,'+(frameY-size*.36)+'px,0)';
  if(returned&&t-returned<.19&&!nav)dest.zoom=ease((t-returned)/.19);
  if(still){dest.phase=.24;dest.walk=0;dest.gate=0;dest.zoom=1}
  FoxArte.pose(ctx,still ? .25 : t,dest);
  if(lastMode!==sc.name){lastMode=sc.name;canvas.dataset.foxAtor=sc.name;cfg.aoMudar?.(sc.name)}
  if(!dead)raf=requestAnimationFrame(loop)
 }
 function destruir(){
  dead=true;cancelNav();life.abort();cancelAnimationFrame(raf);btn.remove();canvas.remove();script=null;blocked=null
 }
 on(document,'visibilitychange',()=>{if(document.hidden){nav?.fire();script=null;hover=null;walk=null}});
 loop();
 return {trocar,falar,comprar,andar,destruir,cancelarTroca:cancelNav,
  voltar(){walk=null;home=null;nextWalk=time()+cfg.intervalo;cfg.aoSoltar?.(null)},
  get estado(){return lastMode}}
}
root.FoxFlua={montar}
})(globalThis);

