(()=>{
const {$,all,home,get,titleMarkup,normalId,attrs,pic,nn,mod,clip,esc,signature,changeText,circle,go,icon,email,index,about,cover,ratio,init,drag,motion}=AT;
const edition=+document.documentElement.dataset.layout||1;
const dx=310,dy=284;
let width=0,height=0,scale=1,base=1,priorScale=-1,ww=0,hh=0,originX=0,originY=0,focusX=0,focusY=0,frame=0,glide=0,wheel=0,left,top,active,returning=false,previousFormat;
const nodes=[],flights=new Set();
/* Cyclic columns. Each track uses the same gutter calculation across the seam.
   [width, offset of first centre, ...shelves], each shelf is [id,width,alignment] or a pair. */
const artDirection=[
 {name:'Wide',covers:{2:18,5:243,11:257,8:483},main:[3,11,130,1,2,4,8],h:1415,g:62,tracks:[
  [237,-145,[-1,233],[12,184,.55],[15,194,-.8],[20,211,.9],[6,157,-.56]],
  [385,-21,[11,371],[4,351,.72],[[10,146],[21,108]],[17,272,-.86]],
  [474,-146,[3,463],[[22,169],[-2,218]],[1,474],[[18,147],[23,206]]],
  [289,-160,[130,289],[9,254],[8,244,.86],[-3,218,-.94],[16,237,.8]],
  [363,-55,[2,362],[13,281,.8],[-4,217,-.87],[24,301],[25,196,.34]],
  [339,25,[7,305,.96],[19,272,-.9],[14,325],[-5,226,-.68],[5,282,.82]]
 ]},
];
const art=artDirection[0],plate=id=>art.covers[id]||cover(id);
const pocketTracks=[[
 [248,-351,[-1,225],[12,195,.77],[6,151,-.83],[9,224,.85],[20,209,-.75],[8,221,.67],[15,184,-1],[5,230,.6]],
 [341,-309,[11,328],[130,331,-.8],[4,328],[-2,225,.94],[10,183,-.7],[17,269,.88],[16,295,-.88]],
 [389,-163,[3,383],[18,168,-.7],[13,290,1],[-3,247,-.68],[22,196,1],[7,293,-.88],[14,302,.72],[19,291,-.9]],
 [358,-60,[1,343],[-4,230,-.9],[21,145,.78],[23,219,-.67],[24,261,.88],[25,206,-.82],[-5,214,.85],[2,352]]
 ],
];
function weave(width,height){
 const aspect=width/height;
 const small=aspect<.83,portrait=aspect>=.83&&aspect<1.57;
 const tracks=small?pocketTracks[0]:art.tracks;
 const gutter=small?47:art.g,show=small?2:portrait?3:4;
 const span=tracks.slice(0,show).reduce((s,[w])=>s+w+gutter,0);
 const px=width/(span+(small?16:30));
 const fit=height/(small?1144:portrait?696:668);
 const k=Math.max(px*.77,Math.min(px,fit)),wide=Math.min(1.23,px/k);
 
 const minSpace=small?104:78;
 const lanes=tracks.map(([cw,first,...shelves])=>{
  let fixed=0;
  const rows=shelves.map(line=>{
   const data=Array.isArray(line[0])?line:[line];
   const row=data.map(([id,w,align=0])=>({id,w,align,h:id<0?w:w/ratio(plate(id))}));
   const h=Math.max(...row.map(n=>n.h));fixed+=h;
   return {row,h}
  });
  return {cw,first,rows,fixed}
 });
 const H=Math.max(small?2340:art.h,...lanes.map(l=>l.fixed+minSpace*l.rows.length));
 const W=tracks.reduce((s,[cw])=>s+(cw+gutter)*wide,0);
 const centerX=span*wide/2,centerY=H/2,boxes=[];
 let cursor=0;
 for(const {cw,first,rows,fixed} of lanes){
  const x=cursor+(cw+gutter)*wide/2;
  const gap=(H-fixed)/rows.length;
  let y=H/2+first-rows[0].h/2;
  // On low-height displays keep captions of the central pair out of the footer.
  const safe=height/k*.5-(24/k+15);
  const correction=rows[1].row.length===2 ? Math.min(Math.max(0,gap-minSpace),Math.max(0,first+rows[0].h*.5+gap+rows[1].h-safe)) : 0;
  const phoneCorrection=small ? Math.min(Math.max(0,gap-89),Math.max(0,(first+rows[0].h/2+2*gap+rows[1].h+rows[2].h-safe)/2)) : 0;
  for(const [index,{row,h}] of rows.entries()){
   let offset=x-(row.reduce((s,n)=>s+n.w,0)+(row.length-1)*gutter*.87)/2;
   row.forEach(n=>{
    const X=row.length===1?x+n.align*(cw-n.w)/2:offset+n.w/2;
    boxes.push({...n,x:X,y:mod(y+h/2,H),gap});
    offset+=n.w+gutter*.87
   });
   y+=h+gap+(index===0?-correction:correction/(rows.length-1))+(index<2?-phoneCorrection:phoneCorrection*2/(rows.length-2))
  }
  cursor+=(cw+gutter)*wide
 }
 return {boxes,W,H,centerX,centerY,k,small}
}


home.innerHTML=`<section class="atlas">
<header class="aNav"><h1>${signature()}</h1><nav aria-label="Меню">${index('Работы')}${about()}${email()}</nav></header>
<div id="field" tabindex="0" aria-label="Карта проектов. Перетаскивайте поле и буквы или используйте стрелки"><div class="aCloud"></div></div>
<div class="dock"><div class="aZoom">${circle('minus','Отдалить','minus')}<button data-default aria-label="Начальный масштаб" title="Вернуть масштаб">100%</button>${circle('plus','Приблизить','plus')}${circle('center','Вернуть исходное расположение','focus')}</div>
<span class="hint"><span>Перетаскивай поле и буквы</span><span>Двигай карту и меняй масштаб</span></span><button class="map" aria-label="Перейти к точке на мини-карте"></button></div>
</section>`;
const field=$('#field'),cloud=$('.aCloud'),mini=$('.map');
const order=[...art.main,...Array.from({length:25},(_,i)=>i+1).filter(id=>!art.main.includes(id)),-1,-2,-3,-4,-5];
for(const id of order){
 const work=id>0?get(id):null,n=work?plate(id):null,major=art.main.includes(id);
 const el=document.createElement(work?'a':'button');
 el.className='pin '+(work?(major?'prime':'minor'):'aLetter');
 if(work){
  el.dataset.project=id;el.href='#work/'+work.slug;el.setAttribute('aria-label',work.name+' — '+work.kind);
  const legend=id===130?'Avito Infopack':work.name;
  el.innerHTML=`<span class="flight"><span class="glass">${pic(n,'',false,true)}</span><span class="aLegend${legend.length>13?' long':''}"><small>${normalId(id)}</small><span class="letterLabel">${major?titleMarkup(legend,true):changeText(legend)}</span>${major?`<em>${esc(work.category)}</em>`:''}${go()}</span></span>`;
  el.querySelector('img').fetchPriority=major?'high':'low'
 }else{
  el.setAttribute('aria-label','Переместить букву. Нажмите, чтобы приостановить или продолжить анимацию');
  el.innerHTML='<span class="flight"><span class="anim glyph" aria-hidden="true"></span></span>';
  el.style.setProperty('--phase',([0,-500,-1000,-1400,-1900][-id-1])+'ms');
  el.style.setProperty('--turn',[-9,13,7,-12,10][-id-1]+'deg');
  el.setAttribute('aria-pressed',motion.matches);
  el.onclick=()=>{el.classList.remove('caught');el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true')}
 }
 const pin={el,id,x:0,y:0,ox:0,oy:0,flight:el.firstElementChild,legend:$('.aLegend',el),label:$('.letterLabel',el)};
 el.addEventListener('focus',()=>{
  if(!el.matches(':focus-visible')||returning)return;
  if(pin.px-pin.w*base*scale*.5>0&&pin.px+pin.w*base*scale*.5<width&&pin.py-pin.h*base*scale*.5>0&&pin.py+pin.h*base*scale*.5+25<height)return;
  to(focusX+near(pin.x-focusX,ww),focusY+near(pin.y-focusY,hh),scale)
 });
 nodes.push(pin);cloud.appendChild(el)
}
mini.innerHTML=nodes.map(({id})=>`<i class="${id<0?'shape':''}"></i>`).join('')+Array.from({length:9},()=>'<b></b>').join('');
const windows=all('.map b'),dots=all('.map i'),near=(v,s)=>mod(v+s/2,s)-s/2;
const pct=$('[data-default]'),plus=$('[data-plus]'),minus=$('[data-minus]');
function place(){
 const {boxes,W,H,centerX,centerY,k,small}=weave(width,height);
 const reset=previousFormat!==small;
 focusX=centerX+(reset?0:(focusX-originX)*W/ww);
 focusY=centerY+(reset?0:(focusY-originY)*H/hh);
 previousFormat=small;originX=centerX;originY=centerY;ww=W;hh=H;base=k;priorScale=-1;
 nodes.forEach((node,j)=>{
  const {x,y,w,h}=boxes.find(q=>q.id===node.id);
  node.x=x+(reset?0:node.x-node.ox);node.y=y+(reset?0:node.y-node.oy);node.ox=x;node.oy=y;node.w=w;node.h=h;
  const dot=dots[j];dot.style.left=mod(node.x,ww)/ww*100+'%';dot.style.top=mod(node.y,hh)/hh*100+'%';
  dot.style.width=(w*.56/ww*100)+'%';dot.style.height=(h*.55/hh*100)+'%'
 });
 mini.style.aspectRatio=String(clip(ww/hh,1.10,1.74))
}
// Measure only after the font is available or the map changes size.
function typeFit(){
 if(home.hidden||!width)return;
 const group=nodes.filter(q=>q.label);
 for(const {legend} of group){
  legend.style.removeProperty('--fit');
  legend.style.removeProperty('--caption-em')
 }
 const fits=group.map(({label,el})=>{
  const word=label.firstElementChild;
  const natural=Math.max(1,word.offsetWidth);
  if(!el.classList.contains('prime'))return {fit:Math.min(1,(label.clientWidth-1)/natural)};
  return {em:(natural+.5)/parseFloat(getComputedStyle(word).fontSize),fit:Math.min(1,(label.clientWidth-2)/natural)}
 });
 group.forEach(({legend},i)=>{
  const {fit,em}=fits[i];
  if(em)legend.style.setProperty('--caption-em',em.toFixed(4));
  legend.style.setProperty('--fit',Math.max(.28,fit).toFixed(4))
 })
}
function draw(){
 if(!width||home.hidden)return;
 const z=base*scale,sizing=z!==priorScale;
 nodes.forEach((n,j)=>{
  const {el,id,x,y,w,h}=n;
  const px=n.px=width/2+near(x-focusX,ww)*z,py=n.py=height/2+near(y-focusY,hh)*z;
  if(sizing){
   el.style.width=w*z+'px';el.style.height=h*z+'px';
   if(id>0)el.style.setProperty('--card-width',(w*z)+'px')
  }
  el.style.transform=`translate3d(${(px-w*z/2).toFixed(2)}px,${(py-h*z/2).toFixed(2)}px,0)`;
  if(id<0){
   dots[j].style.left=mod(x,ww)/ww*100+'%';dots[j].style.top=mod(y,hh)/hh*100+'%';
   el.classList.toggle('beyond',px< -w*z||py< -h*z||px>width+w*z||py>height+h*z);
  }
  const overlap=Math.min((width-px)/(z*w)+.5,(height-py)/(z*h)+.5,px/(z*w)+.5,py/(z*h)+.5);
  const edge=clip((overlap-.343)/.39,0,1);
  const fade=edge*edge*(3-2*edge);
  if(fade!==n.fade){if((fade<.22)!==(n.fade<.22))el.classList.toggle('is-faded',fade<.22);n.flight.style.opacity=fade===1?'':fade.toFixed(2);n.fade=fade}
 });
 priorScale=z;
 cloud.style.backgroundPosition=(-focusX*z+width*.5)+'px '+(-focusY*z+height*.5)+'px';
 cloud.style.backgroundSize=(29*z)+'px '+(29*z)+'px';
 const mw=100*width/z/ww,mh=100*height/z/hh,mx=100*mod(focusX,ww)/ww,my=100*mod(focusY,hh)/hh;
 windows.forEach((node,k)=>{node.style.cssText=`left:${mx-mw/2+(k%3-1)*100}%;top:${my-mh/2+(Math.floor(k/3)-1)*100}%;width:${mw}%;height:${mh}%`});
 if(sizing){pct.textContent=Math.round(scale*100)+'%';minus.disabled=scale<=.781;plus.disabled=scale>=1.699}
}
function still(){
 for(const a of flights)a.cancel();
 flights.clear();cloud.classList.remove('gather')
}
function lift(el,frames,opts){
 const a=el.animate(frames,{fill:'backwards',...opts});
 flights.add(a);a.onfinish=()=>{flights.delete(a);if(!flights.size)cloud.classList.remove('gather')}
}
function gather(skip=0,first=false){
 if(home.hidden||motion.matches)return;
 still();cloud.classList.add('gather');
 const visible=nodes.filter(n=>n.fade>0);
 visible.forEach((n,i)=>{
  const {flight,id,px,py,legend}=n,isLetter=id<0,hero=art.main.includes(id),anchor=skip===id;
  const vx=(px-width/2)/width,vy=(py-height/2)/height;
  const polarity=i%2?1:-1;
  let angle=Math.atan2(vy,vx)+polarity*(.08+(i%3)*.052);
  if(Math.abs(vx)+Math.abs(vy)<.17)angle=(edition===2?1:-1)*Math.PI*.5+.22;
  const s=Math.sin(angle),c=Math.cos(angle),r=Math.min(.72/Math.max(.01,Math.abs(c)),.8/Math.max(.01,Math.abs(s)));
  const x=width*(r*c-vx),y=height*(r*s-vy);
  const delay=first?(hero?50:0)+i%5*41:(hero?38:0)+i%4*31;
  const duration=(first?1050:810)+(i%3)*38;
  const rot=polarity*(isLetter?33:6+(i%4)*2),depth=isLetter?1.48:((i+edition)%3? .57:1.34);
  if(!anchor)lift(flight,[
   {transform:`perspective(1400px) translate3d(${x}px,${y}px,0) rotateY(${c*-28}deg) rotateX(${s*22}deg) rotateZ(${rot}deg) scale(${depth})`,opacity:0,offset:0},
   {transform:`perspective(1400px) translate3d(${x*.21}px,${y*.21}px,0) rotateY(${c*-6}deg) rotateX(${s*5}deg) rotateZ(${rot*.18}deg) scale(${1+(depth-1)*.18})`,opacity:n.fade,offset:.69},
   {transform:'perspective(1400px) translate3d(0,0,0) rotateY(0deg) rotateX(0deg) rotateZ(0deg) scale(1)',opacity:n.fade,offset:1}
  ],{delay,duration,easing:'cubic-bezier(.17,.77,.18,1)'});
  if(legend)lift(legend,[{opacity:0,transform:'translate3d(0,13px,0)',clipPath:'inset(0 0 100% 0)'},{opacity:1,transform:'none',clipPath:'inset(-20% -8% -25% -5%)'}],{delay:delay+duration*.49,duration:470,easing:'cubic-bezier(.16,.76,.17,1)'})
 });
 if(!flights.size)cloud.classList.remove('gather')
}
function resize(){
 const w=field.clientWidth,h=field.clientHeight;if(!w||!h)return;
 if(w!==width||h!==height){still();width=w;height=h;place()}
 draw();typeFit()
}
let firstVisit=true;
function enter(skip=0){
 returning=true;resize();gather(firstVisit&&document.querySelector(".pin.caught")?-1:skip,firstVisit);firstVisit=false;
 queueMicrotask(()=>returning=false)
}
document.fonts?.ready.then(typeFit);
function stop(){still();cancelAnimationFrame(frame);cancelAnimationFrame(glide);cancelAnimationFrame(wheel);wheel=0}
function to(x,y,k){
 stop();const a=focusX,b=focusY,c=scale,t0=performance.now(),dur=motion.matches?0:520;
 const update=t=>{
  const m=dur?1-(1-clip((t-t0)/dur,0,1))**4:1;
  focusX=a+(x-a)*m;focusY=b+(y-b)*m;scale=c+(k-c)*m;draw();
  if(m<1)frame=requestAnimationFrame(update);else typeFit()
 };frame=requestAnimationFrame(update)
}
function zoom(s){to(focusX,focusY,clip(s,.78,1.7))}
plus.onclick=()=>zoom(scale+.22);minus.onclick=()=>zoom(scale-.22);pct.onclick=()=>zoom(1);
$('[data-center]').onclick=()=>{
 const centered=Math.abs(near(originX-focusX,ww))+Math.abs(near(originY-focusY,hh))<1.5&&Math.abs(scale-1)<.03;
 nodes.forEach(n=>{n.x=n.ox;n.y=n.oy});
 if(centered){stop();draw();gather()}else to(focusX+near(originX-focusX,ww),focusY+near(originY-focusY,hh),1)
};

mini.onclick=e=>{const b=mini.getBoundingClientRect();const px=e.detail?(e.clientX-b.left)/b.width:.5,py=e.detail?(e.clientY-b.top)/b.height:.5;
 to(focusX+mod(px*ww-focusX+ww/2,ww)-ww/2,focusY+mod(py*hh-focusY+hh/2,hh)-hh/2,scale)};
let dx0,dy0,vx,vy,since;
const cancelDrag=drag(field,{
 start(d){stop();active=nodes.find(t=>t.id<0&&t.el===d.orig.closest('.aLetter'));left=active?active.x:focusX;top=active?active.y:focusY;vx=vy=dx0=dy0=0;since=performance.now()},
 move(d){
  const z=base*scale;
  if(active){active.x=left+d.dx/z;active.y=top+d.dy/z}
  else{
   focusX=left-d.dx/z;focusY=top-d.dy/z;
   const t=performance.now(),dt=Math.max(6,t-since);vx=.55*vx+.45*(d.dx-dx0)/dt;vy=.55*vy+.45*(d.dy-dy0)/dt;dx0=d.dx;dy0=d.dy;since=t
  }
  draw()
 },
 done(){if(active||motion.matches||performance.now()-since>90)return;
  let last=performance.now();
  function step(t){const dt=Math.min(40,t-last);last=t;vx*=Math.exp(-dt/125);vy*=Math.exp(-dt/125);focusX-=vx*dt/(scale*base);focusY-=vy*dt/(scale*base);draw();if(Math.abs(vx)+Math.abs(vy)>.03)glide=requestAnimationFrame(step)}
  glide=requestAnimationFrame(step)
 }
},'none');

// Keep the point between the fingers anchored while zooming the map.
let pinch=null;
function fingerPair(e){
 const [a,b]=e.touches,r=field.getBoundingClientRect();
 return {x:(a.clientX+b.clientX)*.5-r.left-width*.5,y:(a.clientY+b.clientY)*.5-r.top-height*.5,
   gap:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
}
field.addEventListener('touchstart',e=>{
 if(e.touches.length!==2||home.hidden||!width)return;
 stop();cancelDrag();active=null;
 const p=fingerPair(e);
 pinch={start:p.gap,k:scale,x:focusX+p.x/(base*scale),y:focusY+p.y/(base*scale)};
},{passive:true});
field.addEventListener('touchmove',e=>{
 if(!pinch||e.touches.length!==2)return;
 if(e.cancelable)e.preventDefault();
 const p=fingerPair(e);
 scale=clip(pinch.k*p.gap/pinch.start,.78,1.7);
 focusX=pinch.x-p.x/(base*scale);focusY=pinch.y-p.y/(base*scale);
 draw();
},{passive:false});
for(const kind of ['touchend','touchcancel'])field.addEventListener(kind,e=>{
 if(!pinch)return;
 cancelDrag();
 if(!e.touches.length||kind==='touchcancel'){pinch=null;typeFit()}
},{passive:true});

let wx=0,wy=0,then=0;
field.addEventListener('wheel',e=>{
 e.preventDefault();
 if(e.ctrlKey){zoom(scale-Math.sign(e.deltaY)*.12);return}
 const multiplier=e.deltaMode===1?18:e.deltaMode===2?height:1;
 const offX=(e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX)*multiplier/(scale*base),offY=(e.shiftKey&&!e.deltaX?0:e.deltaY)*multiplier/(scale*base);
 if(motion.matches){focusX+=offX;focusY+=offY;draw();return}
 if(!wheel){
  stop();wx=focusX;wy=focusY;then=performance.now();
  const tick=t=>{
   const f=1-Math.exp(-clip(t-then,4,60)/63);then=t;focusX+=(wx-focusX)*f;focusY+=(wy-focusY)*f;
   if(Math.abs(wx-focusX)+Math.abs(wy-focusY)<.18){wheel=0;focusX=wx;focusY=wy}
   else wheel=requestAnimationFrame(tick);draw()
  };wheel=requestAnimationFrame(tick)
 }
 wx+=offX;wy+=offY
},{passive:false});

// Percentage follows the assets needed by the opening view; allow the 24 original frames one pass.
function opening(ready){
 if(location.hash || motion.matches || !Element.prototype.animate){ready();return}
 const root=document.documentElement,layer=document.createElement('div');
 root.classList.add('opening');home.inert=true;
 layer.className='curtain';layer.setAttribute('aria-label','Загрузка портфолио');
 layer.innerHTML=`<div class="inset"><button class="catch" aria-label="Поймать букву" aria-pressed="false"><span aria-hidden="true"></span></button><div class="meter" role="progressbar" aria-label="Загрузка" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b>0</b><span>%</span></div><span aria-hidden="true" class="rail"><i></i></span></div><button class="jump">Пропустить ${icon('arrow')}</button>`;
 document.body.append(layer);
 const target=layer.querySelector('.catch'),glyph=target.firstChild,meter=layer.querySelector('.meter');
 let pos='',picked=false,settled=0,finished=false,end=0,shown=-1,phase=0;
 function preload(url){const image=new Image();image.src=url;return image.decode?image.decode():new Promise(done=>image.onload=image.onerror=done)}
 const sheet=preload(AT.file('trufanov.webp'));
 const queue=[sheet,preload(AT.file('portrait.webp')),...nodes.filter(n=>n.id>0).map(n=>n.el.querySelector('img').decode?.())];
 if(document.fonts)queue.push(document.fonts.load('400 18px Onest','Авито'),document.fonts.load('700 40px "Roboto Flex"','АБВ'));
 queue.forEach(job=>Promise.resolve(job).catch(()=>{}).then(()=>settled++));
 const start=performance.now();let began=0;
 const unveil=()=>{
  if(finished)return;finished=true;
  document.removeEventListener('keydown',keys,true);const rect=glyph.getBoundingClientRect(),pin=nodes.find(n=>n.id===-1);
  layer.style.pointerEvents='none';
  if(picked){pin.el.classList.add('caught');pin.el.style.setProperty('--caught',pos);pin.el.setAttribute('aria-pressed','true')}
  root.classList.remove('opening');home.inert=false;ready();
  if(picked&&pin.fade>.5){
   const flight=pin.flight,unit=pin.el.getBoundingClientRect(),f=rect.width/(unit.width*1.38);
   const x=rect.left+rect.width*.5-unit.left-unit.width*.5,y=rect.top+rect.height*.5-unit.top-unit.height*.5;
   glyph.style.visibility='hidden';
   const clone=glyph.cloneNode(false);clone.className='keepGlyph';document.body.append(clone);
   Object.assign(clone.style,{position:'fixed',inset:'auto',top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',height:rect.height+'px',backgroundPosition:pos,visibility:'visible'});
   const fly=clone.animate([{transform:'none'},{transform:`translate(${-x}px,${-y}px) scale(${1/f}) rotate(-9deg)`}],{duration:890,easing:'cubic-bezier(.56,0,.12,1)',fill:'both'});
   flight.style.visibility='hidden';const done=()=>{flight.style.visibility='';clone.remove()};
   fly.finished.then(done,done);
  }
  const a=layer.animate([{opacity:1},{opacity:0}],{duration:340,easing:'ease-in-out',fill:'both'});
  a.finished.then(()=>layer.remove(),()=>layer.remove())
 };
 const keys=e=>{if(e.key==='Escape'){e.preventDefault();unveil()}};
 document.addEventListener('keydown',keys,true);
 layer.querySelector('.jump').onclick=unveil;
 const take=()=>{
  if(finished||picked||!began)return;
  picked=true;pos=glyph.style.backgroundPosition;target.setAttribute('aria-pressed','true');
  glyph.animate([{transform:'scale(1)'},{transform:'scale(.82)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:400});
 };
 target.onpointerdown=e=>{if(e.button===0)take()};target.onclick=take;
 sheet.then(()=>{began=performance.now()},()=>{began=performance.now()});
 const tick=now=>{
  if(finished)return;
  if(!began&&now-start>1000)began=now;
  const elapsed=began?Math.max(0,now-began):0;
  if(!picked){phase=Math.floor(elapsed/100)%24;glyph.style.backgroundPosition=(phase%5*25)+'% '+(Math.floor(phase/5)*25)+'%'}
  const pct=Math.min(100,Math.floor(Math.min(now-start>6300?1:settled/queue.length,elapsed/2430)*100));
  if(shown!==pct){shown=pct;meter.firstChild.textContent=pct;meter.setAttribute('aria-valuenow',pct);layer.style.setProperty('--progress',String(pct/100))}
  if(pct===100&&!end)end=now+155;
  if((end&&now>=end)||now-start>6600){unveil();return}
  requestAnimationFrame(tick)
 };
 requestAnimationFrame(tick)
}


opening(()=>init({enter,fit:typeFit,resize,leave:stop,key(e,d){
 if(e.target.closest('.aLetter')&&(d||['ArrowUp','ArrowDown'].includes(e.key))){
   const item=nodes.find(n=>n.el===e.target.closest('.aLetter'));e.preventDefault();
   item.x+=d*20;item.y+=d?0:e.key==='ArrowUp'?-20:20;draw();return
 }
 if(e.key==='+'||e.key==='=')zoom(scale+.22);else if(e.key==='-')zoom(scale-.22);
 else if(d||['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();to(focusX+d*dx,focusY+(!d?(e.key==='ArrowUp'?-1:1)*dy:0),scale)}
}}));
})();

