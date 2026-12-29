(()=>{
const {$,all,home,get,attrs,pic,nn,mod,clip,esc,signature,changeText,circle,go,icon,email,index,about,cover,ratio,init,drag,motion}=AT;
const table=[
 [11,20,14,-1,18,16],
 [17,9,8,25,6,19],
 [23,-2,3,12,4,13],
 [10,22,-3,1,2,15],
 [-4,7,24,5,-5,21]
];
const dx=330,dy=255,ww=dx*6,hh=dy*5;
const originX=2.48*dx,originY=2.65*dy;
let focusX=originX,focusY=originY,scale=1,width,height,base,left,top,active,frame=0,glide=0,priorScale=-1;
home.innerHTML=`<section class="atlas">
<header class="aNav"><h1>${signature()}</h1><nav aria-label="Меню">${index('Работы')}${about()}${email()}</nav></header>
<div id="field" tabindex="0" aria-label="Поле проектов. Перетаскивайте мышью или двигайтесь стрелками">
<div class="aCloud"></div></div>
<div class="dock"><div class="aZoom">${circle('minus','Отдалить','minus')}<button data-default aria-label="Начальный масштаб" title="Вернуть масштаб">100%</button>${circle('plus','Приблизить','plus')}${circle('center','Вернуть исходное расположение','focus')}</div><span class="hint">Перетаскивай поле и буквы</span><button class="map" aria-label="Перейти к точке на мини-карте"></button></div>
</section>`;
const field=$('#field'),cloud=$('.aCloud'),mini=$('.map');
const nodes=[];
table.forEach((row,r)=>row.forEach((id,c)=>{
 const work=id>0?get(id):null,n=work?cover(id):null;
 const x=dx*(.5+c)+[10,-12,0,12,-6,-12][r]+[0,-6,4,-9,0,8][c];
 const y=dy*(r+.5)+[8,-62,-6,46,-38,8][c]+[0,-6,1,-3,6][r];
 const factor=.91+((r*7+c*11)%7)*.028;
 const ar=n?ratio(n):1,w=n?Math.min(276*factor,187*ar*factor):200,h=n?w/ar:200;
 const el=document.createElement(work?'a':'button');el.className='pin'+(work?'':' aLetter');el.style.animationDelay=(c*31+r*29)+'ms';
 if(work){
  el.dataset.project=id;el.href='#work/'+work.slug;el.setAttribute('aria-label',work.name+' — '+work.kind);
  el.innerHTML=`<span class="glass">${pic(n,'',false,true)}</span><span class="aLegend${(work.label||work.name).length>13?' long':''}"><small>${nn(id)}</small><span>${changeText(work.label||work.name)}</span>${go()}</span>`;
  el.addEventListener('focus',()=>{if(!el.matches(':focus-visible'))return;focusX=x;focusY=y;draw()})
 }else{
  el.setAttribute('aria-label','Переместить букву. Нажмите, чтобы приостановить или продолжить анимацию');el.innerHTML='<span class="anim glyph" aria-hidden="true"></span>';el.style.setProperty('--phase',([0,-500,-1000,-1400,-1900][-id-1])+'ms');el.style.setProperty('--turn',(id*31%42+21)+'deg');
  el.setAttribute('aria-pressed',motion.matches);
  el.onclick=()=>{const paused=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',paused)}
  el.addEventListener('focus',()=>{if(!el.matches(':focus-visible'))return;const pin=nodes.find(n=>n.el===el);focusX=pin.x;focusY=pin.y;draw()})
 }
 nodes.push({el,x,y,ox:x,oy:y,w,h,id});cloud.appendChild(el)
}));
mini.innerHTML=nodes.map(({x,y,id})=>`<i style="left:${100*x/ww}%;top:${100*y/hh}%" class="${id<0?'shape':''}"></i>`).join('')+Array.from({length:9},()=>'<b></b>').join('');
const windows=all('.map b'),dots=all('.map i');
function draw(){
 if(!width||home.hidden)return;
 const zoom=scale*base;
 nodes.forEach((node,j)=>{
  let {el,x,y,w,h,id}=node;
  const px=width/2+(mod(x-focusX+ww/2,ww)-ww/2)*zoom,py=height/2+(mod(y-focusY+hh/2,hh)-hh/2)*zoom;
  if(zoom!==priorScale){
   el.style.width=w*zoom+'px';el.style.height=h*zoom+'px';
    if(id>0)el.style.setProperty('--card-width',(w*zoom)+'px');
  }
  el.style.transform=`translate3d(${px.toFixed(2)}px,${py.toFixed(2)}px,0) translate(-50%,-50%)`;
  if(id<0){dots[j].style.left=mod(x,ww)/ww*100+'%';dots[j].style.top=mod(y,hh)/hh*100+'%'}
 });
 priorScale=zoom;
 cloud.style.backgroundPosition=(-focusX*zoom+width*.5)+'px '+(-focusY*zoom+height*.5)+'px';
 cloud.style.backgroundSize=(28*zoom)+'px '+(28*zoom)+'px';
 const mw=100*width/zoom/ww,mh=100*height/zoom/hh,mx=100*mod(focusX,ww)/ww,my=100*mod(focusY,hh)/hh;
 windows.forEach((node,k)=>{node.style.cssText=`left:${mx-mw/2+(k%3-1)*100}%;top:${my-mh/2+(Math.floor(k/3)-1)*100}%;width:${mw}%;height:${mh}%`});
 $('[data-default]').textContent=Math.round(scale*100)+'%';
 $('[data-minus]').disabled=scale<=.781;$('[data-plus]').disabled=scale>=1.699;
}
function resize(){
 width=field.clientWidth;height=field.clientHeight;
 base=Math.max(width/1210,height/805,Math.min(width/800,.87));draw()
}
function stop(){cancelAnimationFrame(frame);cancelAnimationFrame(glide)}
function to(x,y,k){
 stop();const a=focusX,b=focusY,c=scale,t0=performance.now();
 const dur=motion.matches?0:420;
 function update(t){const m=dur?1-(1-clip((t-t0)/dur,0,1))**3:1;focusX=a+(x-a)*m;focusY=b+(y-b)*m;scale=c+(k-c)*m;draw();if(m<1)frame=requestAnimationFrame(update)}
 frame=requestAnimationFrame(update)
}
function zoom(s){to(focusX,focusY,clip(s,.78,1.7))}
$('[data-plus]').onclick=()=>zoom(scale+.22);$('[data-minus]').onclick=()=>zoom(scale-.22);$('[data-default]').onclick=()=>zoom(1);
$('[data-center]').onclick=()=>{nodes.forEach(n=>{n.x=n.ox;n.y=n.oy});to(mod(focusX,ww)-focusX===0?originX:Math.floor(focusX/ww)*ww+originX,Math.floor(focusY/hh)*hh+originY,1)};
mini.onclick=e=>{const b=mini.getBoundingClientRect();const px=e.detail?(e.clientX-b.left)/b.width:.5,py=e.detail?(e.clientY-b.top)/b.height:.5;
 to(focusX+mod(px*ww-focusX+ww/2,ww)-ww/2,focusY+mod(py*hh-focusY+hh/2,hh)-hh/2,scale)};
let dx0,dy0,vx,vy,since;
drag(field,{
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
field.addEventListener('wheel',e=>{
 if(e.ctrlKey){e.preventDefault();zoom(scale-Math.sign(e.deltaY)*.12);return;}e.preventDefault();stop();focusX+=e.deltaX/(scale*base);focusY+=e.deltaY/(scale*base);draw()
},{passive:false});
init({enter:resize,resize,leave:stop,key(e,d){
 if(e.target.closest('.aLetter')&&(d||['ArrowUp','ArrowDown'].includes(e.key))){
   const item=nodes.find(n=>n.el===e.target.closest('.aLetter'));e.preventDefault();
   item.x+=d*20;item.y+=d?0:e.key==='ArrowUp'?-20:20;draw();return
 }
 if(e.key==='+'||e.key==='=')zoom(scale+.22);else if(e.key==='-')zoom(scale-.22);
 else if(d||['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();to(focusX+d*dx,focusY+(!d?(e.key==='ArrowUp'?-1:1)*dy:0),scale)}
}});
})();

