// Mega menus: hovering or focusing a topic swaps the preview photo and text.
document.querySelectorAll('.mega').forEach(m=>{
  const img=m.querySelector('.mega-pv img'),b=m.querySelector('.mega-pv b'),s=m.querySelector('.mega-pv span');
  m.querySelectorAll('ul a').forEach(a=>{
    a.onmouseenter=a.onfocus=()=>{m.querySelector('a.on')?.classList.remove('on');a.classList.add('on');img.src=a.dataset.img;b.textContent=a.textContent;s.textContent=a.dataset.d};
    a.addEventListener('click',()=>a.blur());
  });
  [...m.querySelectorAll('ul a')].forEach(a=>{const i=new Image();i.src=a.dataset.img}); // warm the cache so swaps are instant
});

// Mobile menu: the button opens the nav links as a panel; a link click or Escape closes it.
document.querySelectorAll('.menu-btn').forEach(b=>{
  const n=b.closest('nav'),set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.onclick=()=>set(!n.classList.contains('open'));
  n.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('keydown',e=>{if(e.key=='Escape')set(false)});
});
// Mobile menu sub-lists
document.querySelectorAll('.sub-btn').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.parentNode.classList.toggle('open')));
