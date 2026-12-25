// entradas suaves ao rolar (Web Animations API: não briga com as transições do CSS)
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease='cubic-bezier(.23,1,.32,1)';
const alvos=document.querySelectorAll('.hero .wrap>*:not(.social),.social a,.head>*:not(i),.head>i,.ph,.car,.ctrl,.steps li,form#f,.agenda,main .btn.line,footer .wrap>*');
if('IntersectionObserver' in window&&Element.prototype.animate){
  const io=new IntersectionObserver(es=>{
    es.filter(e=>e.isIntersecting).forEach((e,i)=>{
      const el=e.target,midia=el.matches('.ph,.arch');
      const de={opacity:0},ate={opacity:1};
      if(!calmo){de.translate='0 26px';ate.translate='0 0';de.filter='blur(6px)';ate.filter='blur(0)';
        if(midia){de.clipPath='inset(12% 8% 12% 8% round 24px)';ate.clipPath='inset(0% 0% 0% 0% round 0px)'}}
      el.animate([de,ate],{duration:midia?900:700,delay:Math.min(i,7)*70,easing:ease,fill:'backwards'});
      el.classList.remove('pre');io.unobserve(el);
    });
  },{rootMargin:'0px 0px -6% 0px'});
  alvos.forEach(el=>{el.classList.add('pre');io.observe(el)});
}
const linhas=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('section,footer').forEach(s=>linhas.observe(s));
// jornada: a linha dourada acompanha a rolagem e acende cada passo
const passos=[...document.querySelectorAll('.steps li')];
let fila=false;
function jornada(){
  fila=false;const gatilho=innerHeight*.74;
  passos.forEach(li=>{const r=li.getBoundingClientRect(),antes=li.previousElementSibling?52:0;
    li.style.setProperty('--p',Math.max(0,Math.min(1,(gatilho-r.top)/52)));
    li.classList.toggle('on',r.top+antes+40<gatilho)});
}
addEventListener('scroll',()=>{if(!fila){fila=true;requestAnimationFrame(jornada)}},{passive:true});
addEventListener('resize',jornada);jornada();
