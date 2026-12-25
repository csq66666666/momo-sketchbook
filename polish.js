(()=>{const bar=document.createElement('div');bar.id='ink-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
const upd=()=>{const h=document.documentElement;const max=h.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`};addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
const foot=document.querySelector('footer');if(foot&&!foot.querySelector('.foot-big')){const d=document.createElement('div');d.className='foot-big';d.setAttribute('aria-hidden','true');d.textContent='CSQ666';foot.prepend(d);
const nav=document.createElement('nav');nav.className='foot-nav';nav.innerHTML='<a href="works.html">作品</a><a href="notes.html">随笔</a><a href="media.html">影像</a><a href="garden.html">数字花园</a><a href="wall.html">留言墙</a><a href="about.html">关于我</a>';foot.append(nav)}
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
document.querySelectorAll('.project,.portfolio>a,.tool-grid>a,.repo-grid>a,.entries>a,.pins>a').forEach(el=>{
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--tx',(x*6).toFixed(2)+'deg');el.style.setProperty('--ty',(-y*6).toFixed(2)+'deg');el.classList.add('tilting')});
el.addEventListener('pointerleave',()=>el.classList.remove('tilting'))})}
const prose=document.querySelector('.prose');if(prose&&location.pathname.includes('note-')){const b=document.createElement('button');b.className='copy-link';b.textContent='复制这篇链接';b.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);b.textContent='已复制 ✓'}catch(e){b.textContent=location.href}setTimeout(()=>b.textContent='复制这篇链接',2200)};prose.after(b)}
const flip=document.querySelector('[data-random-note]');if(flip)flip.onclick=()=>{const list=[...document.querySelectorAll('.entries a,.list a')].map(a=>a.getAttribute('href')).filter(Boolean);const pool=list.length?list:['notes.html','media.html','garden.html','works.html'];location.href=pool[Math.floor(Math.random()*pool.length)]};
})();
