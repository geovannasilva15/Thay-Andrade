const works=[
 {title:'Melissa',category:'marcas produtos',type:'Colaboração',image:'21',alt:'Montagem de registros de colaboração com Melissa'},
 {title:'Usaflex',category:'marcas produtos',type:'Colaboração',image:'22',alt:'Thay em uma loja Usaflex'},
 {title:'Azul Calçados',category:'marcas produtos',type:'Colaboração',image:'20',alt:'Thay demonstrando calçados na loja Azul'},
 {title:'Looks e acessórios',category:'moda produtos',type:'Moda & lifestyle',image:'35',alt:'Montagem de looks e acessórios'},
 {title:'Editorial de moda',category:'moda',type:'Moda & lifestyle',image:'32',alt:'Ensaio com roupas e acessórios em ambiente externo'},
 {title:'Estilo no cotidiano',category:'moda',type:'Moda & lifestyle',image:'34',alt:'Registros de diferentes looks'},
 {title:'Moda e experiências',category:'moda',type:'Lifestyle',image:'33',alt:'Registros de looks em ambientes variados'},
 {title:'Calçados e eventos',category:'moda produtos',type:'Produtos',image:'36',alt:'Montagem de calçados e registros de eventos'}
];
const gallery=document.querySelector('#gallery'),dialog=document.querySelector('#lightbox');
let active='all',visible=works,current=0,trigger;
function render(){visible=active==='all'?works:works.filter(w=>w.category.split(' ').includes(active));gallery.replaceChildren();visible.forEach((w,i)=>{const b=document.createElement('button');b.className='work';b.type='button';b.setAttribute('aria-label','Ampliar '+w.title);b.innerHTML='<div class="work-photo"><img loading="lazy" src="assets/photo-'+w.image+'.webp" alt="'+w.alt+'"></div><div class="work-desc"><h3>'+w.title+'</h3><span>'+w.type+'</span></div>';b.addEventListener('click',()=>{trigger=b;current=i;updateDialog();dialog.showModal()});gallery.append(b)})}
function updateDialog(){const w=visible[current];document.querySelector('#photo-title').textContent=w.title;const img=document.querySelector('#photo-full');img.src='assets/photo-'+w.image+'.webp';img.alt=w.alt;document.querySelector('#photo-count').textContent=(current+1)+' de '+visible.length}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render()}));
document.querySelector('#close').addEventListener('click',()=>dialog.close());document.querySelector('#prev').addEventListener('click',()=>{current=(current+visible.length-1)%visible.length;updateDialog()});document.querySelector('#next').addEventListener('click',()=>{current=(current+1)%visible.length;updateDialog()});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')document.querySelector('#next').click();if(e.key==='ArrowLeft')document.querySelector('#prev').click()});
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#proposal').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const text='Olá, Thay! Tudo bem? Meu nome/marca é '+f.get('name')+'. Tenho interesse em uma parceria de '+f.get('type')+'.\n\nSobre o projeto: '+f.get('message')+(f.get('deadline')?'\nPrazo: '+f.get('deadline'):'')+'\n\nPodemos conversar?';window.open('https://wa.me/5511982393740?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')});render();


// O carrossel repete o grupo sem duplicar os elementos para leitores de tela.
const brandTrack=document.querySelector('#brand-track');
const brandGroup=document.querySelector('#brand-group');
const motionButton=document.querySelector('#brand-motion');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
// A segunda faixa já está presente no HTML para que a animação não dependa de JavaScript.
function setMotion(paused){
  brandTrack.classList.toggle('paused',paused);
  brandTrack.classList.toggle('motion-opt-in',!paused);
  motionButton.setAttribute('aria-pressed',String(paused));
  motionButton.textContent=paused?'Retomar movimento':'Pausar movimento';
}
setMotion(reduceMotion.matches);
motionButton.hidden=false;
motionButton.addEventListener('click',()=>setMotion(motionButton.getAttribute('aria-pressed')!=='true'));
reduceMotion.addEventListener?.('change',e=>setMotion(e.matches));

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const targets=document.querySelectorAll('.about-image,.about-copy,.section-head,.niche-grid article,.service-grid article,.video-section,.contact-layout>div,.proposal');
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.12});
  targets.forEach((target,index)=>{target.classList.add('reveal-on-scroll');target.style.setProperty('--reveal-delay',(index%4)*55+'ms');observer.observe(target)});
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
