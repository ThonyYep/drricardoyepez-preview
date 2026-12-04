// Mega menus: hovering or focusing a topic swaps the preview photo and text.
document.querySelectorAll('.mega').forEach(m=>{
  const img=m.querySelector('.mega-pv img'),b=m.querySelector('.mega-pv b'),s=m.querySelector('.mega-pv span');
  m.querySelectorAll('ul a').forEach(a=>{
    a.onmouseenter=a.onfocus=()=>{m.querySelector('a.on')?.classList.remove('on');a.classList.add('on');img.src=a.dataset.img;b.textContent=a.textContent;s.textContent=a.dataset.d};
    a.addEventListener('click',()=>a.blur());
  });
  const warm=()=>m.querySelectorAll('ul a').forEach(a=>{new Image().src=a.dataset.img}); // ponytail: warm on first hover/focus, not on page load (saved ~1.3 MB)
  m.parentNode.addEventListener('pointerenter',warm,{once:true});m.parentNode.addEventListener('focusin',warm,{once:true});
});

// Mobile menu: the button opens the nav links as a panel; a link click or Escape closes it.
document.querySelectorAll('.menu-btn').forEach(b=>{
  const n=b.closest('nav'),set=o=>{if(!o&&n.classList.contains('open')){n.classList.add('closing');setTimeout(()=>n.classList.remove('closing'),350)}n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  n.querySelectorAll('.links>*').forEach((k,i)=>k.style.setProperty('--i',i));
  b.onclick=()=>set(!n.classList.contains('open'));
  n.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('keydown',e=>{if(e.key=='Escape')set(false)});
});
// Mobile menu sub-lists
document.querySelectorAll('.sub-btn').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.parentNode.classList.toggle('open')));
// Sticky nav
document.querySelectorAll('nav.top').forEach(n=>{
  const ph=document.createElement('div');n.before(ph);
  const on=()=>{
    const s=n.classList.contains('stuck'),r=(s?ph:n).getBoundingClientRect(),want=r.top<8;
    if(want&&!s){ph.style.margin=getComputedStyle(n).margin;ph.style.height=n.offsetHeight+'px'}
    if(want){n.style.setProperty('--nl',r.left+'px');n.style.setProperty('--nr',document.documentElement.clientWidth-r.right+'px')}
    else ph.style.cssText='';
    n.classList.toggle('stuck',want);
  };
  addEventListener('scroll',on,{passive:true});addEventListener('resize',on);requestAnimationFrame(on);
});

// WhatsApp widget (all pages)
{
const wa=document.getElementById('wa');
if(wa){
const fab=wa.querySelector('.wa-fab'),msg=document.getElementById('wa-msg');
const setOpen=o=>{wa.classList.toggle('open',o);fab.setAttribute('aria-expanded',o);o?setTimeout(()=>msg.focus(),300):fab.focus()};
fab.onclick=()=>setOpen(true);
wa.querySelector('.wa-x').onclick=()=>setOpen(false);
document.addEventListener('keydown',e=>e.key==='Escape'&&wa.classList.contains('open')&&setOpen(false));
document.addEventListener('click',e=>wa.classList.contains('open')&&!wa.contains(e.target)&&setOpen(false));
// WhatsApp never lets a site send for the user: this opens the chat with the message filled in, one tap to send.
wa.querySelectorAll('.wa-chips button').forEach(b=>b.onclick=()=>{msg.value=b.dataset.msg;msg.focus()});
wa.querySelector('form').onsubmit=e=>{e.preventDefault();window.open('https://wa.me/593958626637?text='+encodeURIComponent(msg.value.trim()),'_blank','noopener');msg.value='';setOpen(false)};
}
}
// ponytail: open the procedure named in the URL hash (nav, chips and home tiles link to #slug)
const openHash=()=>{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName=='DETAILS'){d.open=true;d.scrollIntoView({behavior:'instant'})}};
addEventListener('hashchange',openHash);addEventListener('load',openHash);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');setTimeout(()=>{t.classList.remove('rv','in');t.style.removeProperty('--d')},1200)}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('section.s > * > *').forEach(el=>{
    const d=getComputedStyle(el).display,list=(/grid|flex/.test(d)||el.matches('ul,ol'))&&el.children.length>2;
    (list?[...el.children]:[el]).forEach((k,i)=>{k.classList.add('rv');k.style.setProperty('--d',(i%4)*90+'ms');io.observe(k)});
  });
}

// Procedure accordions open and close with a height animation instead of a jump.
document.querySelectorAll('details.proc').forEach(d=>{
  const s=d.querySelector('summary');let anim;
  s.addEventListener('click',e=>{
    if(matchMedia('(prefers-reduced-motion:reduce)').matches||!d.animate)return;
    e.preventDefault();
    const from=d.offsetHeight,closing=d.open&&!d.classList.contains('closing');
    anim?.cancel();
    if(!closing){d.classList.remove('closing');d.open=true}
    const to=closing?s.offsetHeight+2:d.scrollHeight+2; // +2: details border
    if(closing)d.classList.add('closing');
    d.style.overflow='hidden';
    anim=d.animate({height:[from+'px',to+'px']},{duration:closing?300:450,easing:'cubic-bezier(.32,.72,0,1)'});
    anim.onfinish=()=>{if(closing)d.open=false;d.classList.remove('closing');d.style.overflow='';anim=null};
  });
});
// WhatsApp button stays hidden over the hero and fades in once the hero's bottom edge rises above mid-screen.
{const wa=document.getElementById('wa'),hs=document.querySelector('.hero-shell');
if(wa&&hs){const t=()=>wa.classList.toggle('on',hs.getBoundingClientRect().bottom<=innerHeight/2);t();addEventListener('scroll',t,{passive:true});addEventListener('resize',t)}}
