{
const b=document.getElementById('mobile-menu-btn'),m=document.getElementById('mobile-menu');
const menu=v=>{m.classList.toggle('hidden',!v);document.getElementById('icon-open').classList.toggle('hidden',v);document.getElementById('icon-close').classList.toggle('hidden',!v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Fermer le menu':'Ouvrir le menu')};
b.addEventListener('click',()=>menu(m.classList.contains('hidden')));
for(const a of m.querySelectorAll('a'))a.addEventListener('click',()=>menu(false));
}
