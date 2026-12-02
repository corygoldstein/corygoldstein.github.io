const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
const setNav=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',String(o))};
toggle.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
document.querySelector('#year').textContent=new Date().getFullYear();
// Publication filters
const chips=document.querySelectorAll('.chip'),items=document.querySelectorAll('.pub');
chips.forEach(c=>c.addEventListener('click',()=>{
  chips.forEach(x=>x.setAttribute('aria-pressed',String(x===c)));
  const f=c.dataset.filter;
  items.forEach(p=>p.hidden=!(f==='all'||p.dataset.type===f));
}));
