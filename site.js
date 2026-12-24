// Mobile menu
const btn=document.querySelector('.menu'), links=document.getElementById('links');
const setMenu=o=>{links.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
links.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Gentle fade-in as sections come into view
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

// Greeting switcher on the home page
document.querySelectorAll('[data-hello]').forEach(b=>b.addEventListener('click',()=>{
  const h=document.getElementById('hello');h.textContent=b.dataset.hello;h.lang=b.dataset.lang;
  document.querySelectorAll('[data-hello]').forEach(x=>x.setAttribute('aria-pressed',x===b));
}));

// Challenge checklist: progress stays on the visitor's own device
const boxes=[...document.querySelectorAll('[data-step]')];
if(boxes.length){
  let saved=[];try{saved=JSON.parse(localStorage.getItem('challenge1'))||[]}catch(e){}
  const bar=document.getElementById('bar'),count=document.getElementById('count');
  const update=()=>{const done=boxes.filter(b=>b.checked).length;bar.value=done;count.textContent=done+' of '+boxes.length+' steps done';
    try{localStorage.setItem('challenge1',JSON.stringify(boxes.map(b=>b.checked)))}catch(e){}};
  boxes.forEach((b,i)=>{b.checked=!!saved[i];b.addEventListener('change',update)});update();
}

// Pause button for the moving ticker
document.querySelector('.ticker button')?.addEventListener('click',e=>{
  const off=e.target.closest('.ticker').classList.toggle('paused');
  e.target.textContent=off?'Play':'Pause';
});

// Communities dropdown: hover on desktop, tap on touch screens
const dd=document.querySelector('.dd');
if(dd){
  const top=dd.querySelector('.dd-top'),rows=[...dd.querySelectorAll('.has')];
  const set=(el,b,o)=>{el.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  const closeRows=keep=>rows.forEach(r=>{if(r!==keep)set(r,r.firstElementChild,false)});
  top.addEventListener('click',e=>{
    const touch=matchMedia('(hover: none), (max-width: 1060px)').matches;
    if(touch&&!dd.classList.contains('open')){e.preventDefault();e.stopPropagation();set(dd,top,true)}
  });
  rows.forEach(r=>r.firstElementChild.addEventListener('click',()=>{closeRows(r);set(r,r.firstElementChild,!r.classList.contains('open'))}));
  const closeAll=()=>{set(dd,top,false);closeRows()};
  addEventListener('click',e=>{if(!dd.contains(e.target))closeAll()});
  addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();if(dd.contains(document.activeElement))document.activeElement.blur()}});
}

// Footer logo and name appear as if typed (skipped for reduced motion)
const sign=document.querySelector('footer .logo');
if(sign&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const img=sign.querySelector('img'),name=sign.textContent.trim();
  const word=document.createElement('span');word.className='typed';word.setAttribute('aria-hidden','true');
  const letters=[...name].map(c=>{const l=document.createElement('span');l.textContent=c;word.appendChild(l);return l});
  const spoken=document.createElement('span');spoken.className='sr';spoken.textContent=name;
  sign.replaceChildren(img,word,spoken);sign.classList.add('typing');
  new IntersectionObserver((es,io)=>{
    if(!es[0].isIntersecting)return;io.disconnect();
    setTimeout(()=>img.classList.add('on'),150);
    letters.forEach((l,i)=>setTimeout(()=>{l.classList.add('on');if(i)letters[i-1].classList.remove('caret');l.classList.add('caret')},600+i*160));
  },{threshold:1}).observe(sign);
}

// Installable app and offline reading
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
