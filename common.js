/* Anton Trufanov. Shared navigation and the approved portfolio archive. */
const AT=(()=>{
const root=document.documentElement,V=+root.dataset.page;
const $=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>Array.from(r.querySelectorAll(q));
const home=$('#front'),catalog=$('#archive'),story=$('#case'),bio=$('#bio'),zoom=$('#zoom'),wipe=$('#wipe'),pointer=$('#pointer');
const motion=matchMedia('(prefers-reduced-motion:reduce)'),hover=matchMedia('(hover:hover) and (pointer:fine)');
const nn=n=>String(n).padStart(2,'0'),mod=(n,m)=>(n%m+m)%m,clip=(x,a,b)=>Math.min(b,Math.max(a,x));
const get=id=>projects.find(p=>p.id===Number(id));
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const attrs=i=>`href="#work/${get(i).slug}" data-project="${i}" aria-label="${esc(get(i).name+' — '+get(i).kind)}"`;

const cats=[...new Set(projects.map(w=>w.category))];
const prefix=new URL('.',document.currentScript.src).href;
const file=path=>prefix+'art/'+path;
const src=n=>file(n+'.webp'),ratio=n=>dimensions[n][0]/dimensions[n][1], cover=id=>get(id).cover;
const pic=(n,caption='',lazy=false,thumb=false)=>`<img data-n="${n}" ${backdrops[n]?`style="background-color:${backdrops[n]}"`:""} width="${dimensions[n][0]}" height="${dimensions[n][1]}" src="${thumb?prefix+'thumb/'+n+'.webp':src(n)}" alt="${esc(caption)}" draggable="false" decoding="async" ${lazy?'loading="lazy"':''}>`;
const video=(n=198,auto=true)=>`<video poster="${src(n)}" playsinline loop muted ${auto&&!motion.matches?'autoplay':'preload="none"'} src="${file('promade.mp4')}" aria-label="PROMADE. Квадротубус с поворотными секциями"></video>`;
const iconSet={
 arrow:'<path d="M2 12h19m-8.5-8.5L21 12l-8.5 8.5"/>',close:'<path d="M4 4l16 16M4 20L20 4"/>',
 grid:'<path fill="currentColor" stroke="none" d="M2 2h8.7v8.7H2zm11.3 0H22v8.7h-8.7zM2 13.3h8.7V22H2zm11.3 0H22V22h-8.7z"/>',
 list:'<path d="M1 4h22M1 12h22M1 20h22"/>',plus:'<path d="M2 12h20M12 2v20"/>',minus:'<path d="M2 12h20"/>',focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><circle cx="12" cy="12" r="2.8"/>',
 pause:'<path stroke-width="4" d="M8 4v16m8-16v16"/>',play:'<path fill="currentColor" stroke="none" d="M5 2v20l16-10Z"/>',
 reset:'<path d="M20 10a8.5 8.5 0 1 1-3-5L20 8m0-6v6h-6"/>',
 expand:'<path d="M2 9V2h7m6 20h7v-7M3 3l18 18"/>'
}
const icon=(key='arrow',c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${iconSet[key]}</svg>`;
const arrow=(c='')=>icon('arrow',c),go=()=>arrow('ne');
const circle=(action,txt,key,cl='')=>`<button type="button" class="round" data-${action} aria-label="${txt}" title="${txt}">${icon(key,cl)}</button>`;

function changeText(t){
 return `<span class="shuffle" aria-hidden="true">${t.split(' ').map((word,j)=>'<span class="word">'+Array.from(word).map((ch,k)=>`<i style="--n:${(k+3*j)%18}" data-char="${esc(ch)}">${esc(ch)}</i>`).join('')+'</span>').join(' ')}</span>`
}
const animated=(pause=motion.matches)=>`<img class="anim" draggable="false" alt="" src="${file(pause?'fixed.webp':'a.gif')}">`;
const signature=()=>`<a class="signature" href="#home" data-home aria-label="Anton Trufanov, на главную"><img src="${file('mark.webp')}" alt="" draggable="false"><span>TRUFANOV<br>ANTON</span></a>`;
const mail='antondis@rambler.ru';
const email=(t='Написать')=>`<a class="mail" aria-label="${t}" href="mailto:${mail}">${changeText(t)}${go()}</a>`;
const about=(t='Об авторе')=>`<button data-about aria-label="${t}" class="about">${changeText(t)}</button>`;
const index=(t='Работы')=>`<a href="#all" data-all class="all" aria-label="${t}, ${projects.length}">${changeText(t)}<sup>${projects.length}</sup></a>`;
const back=t=>`<button class="back" aria-label="${t}" data-back>${arrow('left')}${changeText(t)}</button>`;
const mast=(archive=false)=>`<header class="subhead">${signature()}<nav aria-label="Меню">${back(archive||!fromArchive?'К карте':'К работам')}${archive?about():fromArchive?`<a href="#home" data-home aria-label="Карта">${changeText('Карта')}</a>`:index()}${email()}</nav></header>`;
function showInfo(){
 bio.innerHTML=`<header>${animated()}${circle('close','Закрыть','close')}</header><h2 id="about-name">Anton Trufanov</h2><p>Графический дизайнер из Москвы. 14 лет в дизайне.</p><p>Разрабатываю айдентику и упаковку, рисую леттеринг. Оформляю печатные издания и пространства. Готовлю макеты к печати, в том числе под вырубку, фольгу и выборочный лак.</p><footer>${email(mail)}<a href="https://www.behance.net/Trufanov_Anton" target="_blank" rel="noopener">Behance ${go()}</a></footer>`;
 bio.showModal()
}
function drag(el,handlers,mode='pan-y pinch-zoom'){
 let down,skipUntil=0;
 el.style.touchAction=mode;el.addEventListener('dragstart',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('[data-skip]'))return;
  down={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,orig:e.target,at:performance.now(),dx:0,dy:0};
  handlers.start?.(down,e)
 });
 function move(e){
  if(!down||e.pointerId!==down.id)return;
  down.dx=e.clientX-down.x;down.dy=e.clientY-down.y;
  if(!down.moved){
   if(Math.abs(down.dx)+Math.abs(down.dy)<7)return;
   if(e.pointerType==='touch'&&mode.includes('pan-y')&&Math.abs(down.dy)>Math.abs(down.dx))return;
   down.moved=true;el.classList.add('holding');el.setPointerCapture(e.pointerId);hideCursor()
  }
  handlers.move?.(down,e);
 }
 function finish(e){
  if(!down||down.id!==e.pointerId)return;
  if(down.moved){skipUntil=Date.now()+280;el.classList.remove('holding');handlers.done?.(down,e)}
  handlers.end?.(down,e);down=null
 }
 window.addEventListener('pointermove',move,{passive:true});
 window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);
 el.addEventListener('click',e=>{if(e.detail&&Date.now()<skipUntil){e.preventDefault();e.stopImmediatePropagation()}},true)
}
let tip='';
function hideCursor(){pointer.className='';tip=''}
document.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||!hover.matches||motion.matches||bio.open||zoom.open)return;
 const tile=e.target.closest('[data-pointer]');
 if(!tile||e.target.closest('.holding')){if(tip)hideCursor();return}
 const mode=tile.dataset.pointer;
 if(tip!==mode){tip=mode;pointer.innerHTML=mode==='zoom'?icon('plus'):go();pointer.className='on'}
 pointer.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`
});
window.addEventListener('blur',hideCursor);window.addEventListener('scroll',hideCursor,{passive:true});

let filter='Все',display='rows',query='';
const simple=s=>s.normalize('NFKC').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const chosen=()=>projects.filter(w=>(filter==='Все'||w.category===filter)&&simple(query).split(' ').every(word=>simple(w.name+' '+w.kind+' '+w.category).includes(word)));
function archive(){
 catalog.innerHTML=mast(true)+`<div class="ahead"><h1>Работы<sup>${projects.length}</sup></h1>
 <div class="tools"><label class="find"><svg viewBox="0 0 24 24" class="ic"><circle cx="10" cy="10" r="7.4"/><path d="M16 16l6 6"/></svg><input type="search" placeholder="Найти проект" aria-label="Найти проект"></label><div class="display">${circle('grid','Сетка','grid')}${circle('rows','Список','list')}</div></div></div>
 <nav class="filters" aria-label="Направления">${['Все',...cats].map(c=>`<button data-kind="${c}" aria-label="${c}">${changeText(c)}<sup>${c==='Все'?projects.length:projects.filter(p=>p.category===c).length}</sup></button>`).join('')}</nav>
 <div id="arr"></div><footer class="afooter">${email(mail)}<button data-up aria-label="Наверх">${changeText('Наверх')}${arrow('up')}</button></footer>`;
 $('.find input').oninput=e=>{query=e.target.value;arrange()};
 arrange()
}
function arrange(){
 const arr=$('#arr'),list=chosen();arr.className=display;arr.style.height='';hideCursor();
 all('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===filter));
 $('[data-grid]').setAttribute('aria-pressed',display==='wall');$('[data-rows]').setAttribute('aria-pressed',display==='rows');
 if(!list.length){arr.innerHTML=`<div class="empty"><p>По этому запросу работ нет.</p><button data-reset>Сбросить фильтры ${icon('reset')}</button></div>`;
 $('[data-reset]').onclick=()=>{filter='Все';query='';$('.find input').value='';arrange()};return}
 arr.innerHTML=list.map((w,i)=>{
   const n=w.cover;
   return `<a ${attrs(w.id)} class="unit" style="--wait:${Math.min(8,i)*18}ms">
   <span class="mat" style="--ratio:${ratio(n)}">${pic(n,'',true,true)}</span>
   <small>${nn(w.id)}</small><b>${changeText(w.name)}</b><span class="kind">${display==='wall'?changeText(w.kind):esc(w.kind)}</span>${go()}</a>`;
 }).join('')
 masonry()
}
function masonry(){
 if(catalog.hidden||display!=='wall')return;
 const list=$('#arr'),cards=all('.unit',list);
 if(!cards.length)return;
 const css=getComputedStyle(list),count=Number(css.getPropertyValue('--cols')),pad=parseFloat(css.paddingLeft),gap=parseFloat(css.columnGap);
 const heights=new Array(count).fill(pad),cw=(list.clientWidth-2*pad-(count-1)*gap)/count;
 list.style.setProperty('--tile',cw+'px');
 const measures=cards.map(card=>card.offsetHeight);
 cards.forEach((card,j)=>{
  const col=heights.indexOf(Math.min(...heights));
  card.style.left=(pad+col*(cw+gap))+'px';card.style.top=heights[col]+'px';
  heights[col]+=measures[j]+Math.max(34,gap*1.95)
 });
 list.style.height=(Math.max(...heights)+pad-Math.max(34,gap*1.95))+'px';
}
let current=null,shown=0,initialTitle=document.title,plugins={},opened=false;
function videos(area){
 all('[data-movie]',area).forEach(btn=>{
  const v=btn.closest('.movie').querySelector('video');
  function sync(){btn.title=v.paused?'Воспроизвести видео':'Пауза';btn.setAttribute('aria-label',btn.title);btn.innerHTML=icon(v.paused?'play':'pause')}
  btn.onclick=()=>v.paused?v.play().catch(sync):v.pause();
  ['play','pause','ended'].forEach(n=>v.addEventListener(n,sync));sync()
 });
}

let fromArchive=false;
const widthLimit=n=>Math.max(1,Math.floor(dimensions[n][0]/Math.max(1,Math.min(2,devicePixelRatio||1))));
function shot(w,n,i){
 const note=w.captions[i]||'';
 return `<figure style="--limit:${widthLimit(n)}px"><button class="photo" data-shot="${i}" aria-label="Увеличить изображение ${i+1}" data-pointer="zoom">${pic(n,note||w.name+' · '+(i+1),i>1)}</button>${note?`<figcaption>${esc(note)}</figcaption>`:''}</figure>`
}
function film(){
 return `<div class="movie">${video(198,true)}${circle('movie','Воспроизвести видео','play')}</div>`
}
function gallery(w){
 const p=w.pics;
 const frames=p.map((n,i)=>shot(w,n,i));
 if(w.slug==='promade'&&p.length>=2)return '<div class="launch">'+film()+frames[0]+frames[1]+'</div>'+frames.slice(2).join('');
 return frames.join('')
}
// Keep source order. Select one, two or three items per row; no thumbnail is enlarged.
function layoutGallery(){
 if(!current||story.hidden)return;
 const title=$('.caseTitle h1',story);
 if(title && title.clientWidth){
  title.style.removeProperty('font-size');
  const face=getComputedStyle(title), canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  ctx.font=face.fontStyle+' '+face.fontWeight+' '+face.fontSize+' '+face.fontFamily;
  const scale=Math.min(1,...title.textContent.split(/[ -]/).map(word=>title.clientWidth*.975/Math.max(1,ctx.measureText(word).width+parseFloat(face.letterSpacing)*Math.max(word.length-1,0))));
  if(scale<1)title.style.fontSize=(parseFloat(face.fontSize)*scale)+'px'
 }
 const narrative=$('.narrative',story);narrative.classList.toggle('pinText',narrative.offsetHeight<innerHeight-54);
 const box=$('.spread',story);
 if(!box||!box.clientWidth)return;
 let width=box.clientWidth;
 const gap=parseFloat(getComputedStyle(box).columnGap)||14,small=width<550;
 const group=$('.launch',box);
 if(group){
  const maxMovie=Math.floor(800/Math.max(1,Math.min(2,devicePixelRatio||1)));
  group.classList.toggle('paired',!small);
  $('.movie',group).style.maxWidth=maxMovie+'px';
  if(!small){
   const side=ratio(current.pics[0]),sum=1/(16/9)+1/ratio(current.pics[1]);
   const vidWidth=Math.floor(Math.min(maxMovie,(width-gap*(1+side))/(1+side*sum)));
   const poster=Math.floor(side*(sum*vidWidth+gap));
   width=poster+gap+vidWidth;
   group.style.gridTemplateColumns=poster+'px '+vidWidth+'px';
  }
 }
 const figs=all('figure',box).filter(el=>!el.closest('.launch'));
 if(!figs.length)return;
 const series=current.pics.slice(group?2:0);
 const hTarget=small?width*.88:Math.min(width*.65,innerHeight*.64,594);
 const ratios=series.map(ratio),maxima=series.map(widthLimit);
 const size=figs.length,d=[...Array(size+1).fill(Infinity)],plan=[]; d[size]=0;
 for(let i=size-1;i>=0;i--){
  let sum=0,hLimit=Infinity;
  for(let j=i;j<Math.min(size,i+(small?1:3));j++){
   let r=ratios[j],k=j-i+1;
   sum+=r;hLimit=Math.min(hLimit,maxima[j]/r);
   let height=Math.min(hLimit,(width-(k-1)*gap)/sum,Math.max(540,innerHeight*.84));
   const fill=(height*sum+(k-1)*gap)/width;
   const target=i===0&&!small?hTarget*1.12:hTarget*.88;
   const score=(Math.log(height/target)**2)*1.1+1.5*(1-fill)**2+.10+(i===0&&k>1&&ratios[0]>=1.2?.63:0)+(k>1&&height<205?.7:0)+d[j+1];
   if(score<d[i]){d[i]=score;plan[i]={k,height}}
  }
 }
 let i=0;
 while(i<size){
  let {k,height}=plan[i];
  for(let z=i;z<i+k;z++){
   const el=figs[z];el.style.setProperty('--limit',maxima[z]+'px');
   el.style.width=Math.max(1,Math.floor(ratios[z]*height))+'px';
   el.style.marginInlineStart=z===i?'auto':'0';el.style.marginInlineEnd=z===i+k-1?'auto':'0';
   
  }i+=k
 }
 // The wrappers isolate incomplete rows, so small images never borrow space from the next group.
 const markers=plan.map(x=>x.k).join('-');
 if(box.dataset.arranged!==markers){
  const frag=document.createDocumentFragment();let cursor=0;
  while(cursor<size){const row=document.createElement('div');row.className='line';
   const end=cursor+plan[cursor].k;while(cursor<end)row.appendChild(figs[cursor++]);frag.appendChild(row)
  }
  all('.line',box).forEach(e=>e.remove());box.appendChild(frag);box.dataset.arranged=markers
 }
}
function detail(w){
 const seq=fromArchive&&chosen().includes(w)&&chosen().length>1?chosen():projects;
 const next=seq[(seq.indexOf(w)+1)%seq.length];
 const name=w.name;
 const size=5.45;
 const info=`<div class="brief">${w.task?`<section><h3>Задача</h3><p>${esc(w.task)}</p></section>`:''}${w.solution?`<section><h3>Решение</h3><p>${esc(w.solution)}</p></section>`:''}${w.credit.length?`<section class="credit"><h3>Над проектом работали</h3>${w.credit.map(x=>`<p>${esc(x)}</p>`).join('')}</section>`:''}</div>`;
 story.innerHTML=mast()+`<div class="caseBody"><aside class="narrative"><div class="caseTitle" style="--size:${size}vw;--small:${Math.min(12.1,size*2.55)}vw"><div class="caseMeta"><small>${nn(w.id)} &nbsp; / &nbsp; ${esc(w.category)}</small><span>${nn(w.pics.length)} ${icon('grid')}</span></div><h1>${esc(name)}</h1><h2>${esc(w.kind)}</h2></div>${info}</aside>
 <div class="spread">${gallery(w)}</div></div>
 <footer class="endcase">${back(fromArchive?'К работам':'К карте')}<a class="next" ${attrs(next.id)}><div>${pic(next.cover,'',true,true)}</div><span>Следующий проект<b>${esc(next.name)}</b><em>${esc(next.kind)}</em></span>${arrow()}</a></footer>`;
 videos(story);layoutGallery()
}
function photo(i){
 if(!current)return;
 shown=mod(i,current.pics.length);const w=current,n=w.pics[shown];
 if(!zoom.open){
  zoom.innerHTML=`<header><span></span><div class="photoTools">${circle('full','Показать в исходном размере','plus')}${circle('close','Закрыть просмотр','close')}</div></header><div class="actual" tabindex="0" role="group" aria-label="Изображение"></div><footer>${circle('previous','Предыдущее изображение','arrow','left')}<span></span>${circle('following','Следующее изображение','arrow')}</footer>`;
  zoom.showModal();
 }
 $('.actual',zoom).innerHTML=pic(n,w.captions[shown]||w.name);
 zoomScale(false);
 $('header span',zoom).textContent=w.name+(w.captions[shown]?' · '+w.captions[shown]:'');
 $('footer span',zoom).textContent=nn(shown+1)+' / '+nn(w.pics.length);
 all('footer button',zoom).forEach(el=>el.disabled=w.pics.length<=1)
}
function zoomScale(expand){
 if(!current||!zoom.open)return;
 const box=$('.actual',zoom),img=$('img',box),n=current.pics[shown],toggle=$('[data-full]',zoom);
 const full=dimensions[n][0],fit=Math.max(1,Math.min(widthLimit(n),box.clientWidth,Math.floor(box.clientHeight*ratio(n))));
 const more=full-fit>2;
 expand=Boolean(expand&&more);
 zoom.classList.toggle('expanded',expand);box.classList.toggle('fixed',!more);
 toggle.hidden=!more;toggle.title=expand?'Вписать в экран':'Показать в исходном размере';
 toggle.setAttribute('aria-label',toggle.title);toggle.innerHTML=icon(expand?'minus':'plus');
 img.style.width=(expand?full:fit)+'px';
 img.style.aspectRatio=ratio(n);
 img.style.marginBlockStart=expand?Math.max(0,(box.clientHeight-full/ratio(n))*.5)+'px':'0px';
 box.scrollLeft=expand?(box.scrollWidth-box.clientWidth)/2:0;box.scrollTop=0;
}
function toggleView(){
 if($('.actual',zoom).classList.contains('fixed'))zoom.close();
 else zoomScale(!zoom.classList.contains('expanded'))
}
drag(zoom,{done:(d,e)=>{if(e.pointerType!=='touch'&&!zoom.classList.contains('expanded')&&Math.abs(d.dx)>36)photo(shown-Math.sign(d.dx))}},'pan-x pan-y pinch-zoom');
let swiped=null;
zoom.addEventListener('touchstart',e=>{swiped=!zoom.classList.contains('expanded')&&e.touches.length===1?e.touches[0]:null},{passive:true});
zoom.addEventListener('touchend',e=>{
 if(!swiped||!e.changedTouches.length||zoom.classList.contains('expanded'))return;
 const t=e.changedTouches[0],x=t.clientX-swiped.clientX,y=t.clientY-swiped.clientY;swiped=null;
 if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.3)photo(shown-Math.sign(x))
},{passive:true});
[bio,zoom].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
let previousFocus=null,refFolder='home',remember={home:0,all:0},realPage='home';
function paint(animate=true){
 const hash=location.hash.slice(1),w=projects.find(w=>'work/'+w.slug===hash),screen=w?'work':hash==='all'?'all':'home';
 if(bio.open)bio.close();if(zoom.open)zoom.close();
 hideCursor();
 if(realPage!=='work')remember[realPage]=scrollY;
 if(w&&realPage!=='work')refFolder=history.state?.from==='all'||(!history.state?.inside&&realPage==='all')?'all':'home';
 fromArchive=refFolder==='all';
 if(!home.hidden&&screen!=='home')plugins.leave?.();
 home.hidden=screen!=='home';catalog.hidden=screen!=='all';story.hidden=screen!=='work';
 root.dataset.screen=screen;
 realPage=screen;current=w||null;
 if(screen==='all'){if(!catalog.firstElementChild)archive();else masonry()}
 if(screen==='work')detail(w);else story.replaceChildren();
 if(screen==='home')plugins.enter?.();
 document.title=w?w.name+' · '+w.kind+' — Anton Trufanov':initialTitle;

 window.scrollTo(0,screen==='work'?0:remember[screen]);
 if(animate&&!motion.matches){
  const target=screen==='work'?story:screen==='all'?catalog:home;
  target.animate([{opacity:.15,transform:'translateY(11px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.16,.78,.21,1)'});
 }
 if(screen==='home'&&previousFocus&&previousFocus.isConnected&&previousFocus.closest('#front'))previousFocus.focus({preventScroll:true});
}
function nav(hash,replace=false){
 if(location.hash==='#'+hash&&opened){window.scrollTo({top:0,behavior:motion.matches?'auto':'smooth'});return}
 const state={from:realPage==='work'?refFolder:realPage,inside:true};
 if(realPage==='work'&&hash==='all'){
  if(refFolder==='all'&&history.state?.inside){history.back();return}
  replace=true;
 }
 try{history[replace?'replaceState':'pushState'](state,'','#'+hash);paint()}catch(err){if(err.name==='SecurityError'){location.hash=hash}else throw err}
}
function open(id){nav('work/'+get(id).slug,realPage==='work')}
function backTo(){
 if(realPage==='home')return;
 if(history.state?.inside&&history.state.from!=='work'&&(realPage==='work'?refFolder===history.state.from:history.state.from==='home'))history.back();
 else nav(realPage==='work'?refFolder:'home',true)
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('popstate',()=>paint());
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const b=e.target.closest('a,button,.actual');if(!b)return;
 const d=b.dataset;
 if('about'in d)showInfo();
 else if('close'in d)b.closest('dialog').close();
 else if('full'in d||b.classList.contains('actual'))toggleView();
 else if('shot'in d)photo(+d.shot);
 else if('previous'in d)photo(shown-1);
 else if('following'in d)photo(shown+1);
 else if('back'in d){e.preventDefault();backTo()}
 else if('up'in d)window.scrollTo({top:0,behavior:motion.matches?'auto':'smooth'});
 else if('grid'in d||'rows'in d){display='grid'in d?'wall':'rows';arrange()}
 else if('kind'in d){filter=d.kind;arrange()}
 else if('all'in d||'project'in d||'home'in d){
  e.preventDefault();if(!home.hidden)previousFocus=b;
  if('all'in d)nav('all');else if('project'in d)open(+d.project);
  else{remember.home=0;nav('home')}
 }
});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||bio.open||e.target.matches('select,input,textarea'))return;
 const step=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(zoom.open){if(e.key==='Enter'&&e.target.classList.contains('actual')){toggleView();e.preventDefault();return}if(step){photo(shown+step);e.preventDefault()}return}
 if(realPage==='home'){plugins.key?.(e,step);return}
 if(e.key==='Escape'){backTo();return}
 if(current&&step){e.preventDefault();const list=fromArchive&&chosen().includes(current)?chosen():projects;open(list[mod(list.indexOf(current)+step,list.length)].id)}
});
function init(config={}){
 plugins=config;opened=true;paint(false);
 window.addEventListener('resize',()=>{if(!home.hidden)plugins.resize?.();else if(current){layoutGallery();if(zoom.open)zoomScale(false)}else masonry()});
}
return {V,$,all,home,root,nn,mod,clip,get,cats,esc,attrs,src,pic,video,signature,changeText,animated,cover,ratio,icon,arrow,go,circle,mail,email,about,index,drag,init,open,nav,motion,hover,film,videos}
})();


