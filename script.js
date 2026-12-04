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

// Highlight current section in the menu
const links=[...nav.querySelectorAll('a')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>spy.observe(s));

// Testimonial carousel
const qs=document.querySelector('#quotes'),qc=document.querySelector('#quote-ctrl'),qp=document.querySelector('#q-prev'),qn=document.querySelector('#q-next');
if(qs&&qc){
  qc.hidden=false;
  const step=()=>{const c=qs.querySelector('blockquote');return c.getBoundingClientRect().width+18};
  const upd=()=>{qp.disabled=qs.scrollLeft<=2;qn.disabled=qs.scrollLeft+qs.clientWidth>=qs.scrollWidth-2};
  qp.addEventListener('click',()=>qs.scrollBy({left:-step()*(qs.clientWidth>700?2:1)}));
  qn.addEventListener('click',()=>qs.scrollBy({left:step()*(qs.clientWidth>700?2:1)}));
  qs.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  qs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){qn.click();e.preventDefault()}if(e.key==='ArrowLeft'){qp.click();e.preventDefault()}});
}

// SEO: fill in absolute URLs from wherever the site is hosted (GitHub Pages, custom domain, etc.)
(function(){
  try{
    const base=location.origin+location.pathname.replace(/index\.html$/,'');
    const img=new URL('assets/img/cory-goldstein.jpg',base).href;
    const set=(sel,attr,val)=>{const e=document.querySelector(sel);if(e)e.setAttribute(attr,val)};
    set('link[rel=canonical]','href',base);set('meta[property="og:url"]','content',base);
    set('meta[property="og:image"]','content',img);set('meta[name="twitter:image"]','content',img);
    const ld=document.getElementById('ld-json');
    if(ld){const j=JSON.parse(ld.textContent);
      j['@graph'][0].url=base;j['@graph'][1].url=base;j['@graph'][1].image=img;
      ld.textContent=JSON.stringify(j);}
  }catch(e){}
})();
