const car=document.querySelector('.car'),slides=[...car.querySelectorAll('.slide')],cap=document.getElementById('cap'),n=slides.length;
let cur=0,seen=false;
function draw(){
  const w=slides[0].offsetWidth;
  slides.forEach((s,i)=>{
    let d=((i-cur)%n+n)%n; if(d>n/2)d-=n;
    const a=Math.abs(d),v=s.firstElementChild;
    // quem dá a volta pelo fundo não atravessa a tela
    s.style.transition=Math.abs(d-(+s.dataset.d||0))>2?'none':'';
    s.dataset.d=d;
    s.style.transform=`translateX(${d*w*.8}px) scale(${a?a>1?.68:.82:1})`;
    s.style.filter=a?'blur(5px) brightness(.85)':'none';
    s.style.opacity=a>2?0:a>1?.45:1;
    s.style.zIndex=10-a;
    v.muted=true;
    if(!a&&seen)v.play().catch(()=>{});else v.pause();
  });
  const t=slides[cur].dataset.t;
  if(cap.textContent!==t){cap.textContent=t;cap.classList.remove('troca');void cap.offsetWidth;cap.classList.add('troca')}
}
const go=k=>{cur=(cur+k+n)%n;draw()};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);
slides.forEach((s,i)=>s.onclick=()=>{if(i!==cur){cur=i;draw()}});
let x=null,y=0;
car.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY});
car.addEventListener('pointerup',e=>{if(x===null)return;const dx=e.clientX-x;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.clientY-y))go(dx<0?1:-1);x=null});
car.addEventListener('pointercancel',()=>x=null);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;draw()},{threshold:.2}).observe(car);
addEventListener('resize',draw);draw();

const lb=document.getElementById('lb');
document.querySelectorAll('.ph').forEach(b=>b.onclick=()=>{const i=lb.querySelector('img');i.src=b.querySelector('img').src;i.alt=b.dataset.t;lb.querySelector('p').textContent=b.dataset.t;lb.showModal()});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

