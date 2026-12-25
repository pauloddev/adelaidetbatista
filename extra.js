// agendamento em 5 passos: nada é obrigatório
const form=document.getElementById('f'),telas=[...form.querySelectorAll('.passo')],barras=[...form.querySelectorAll('.prog i')];
const [volta,segue,envia,ja]=['#volta','#segue','#envia','.ja'].map(s=>form.querySelector(s));
const seta=volta.querySelector('svg').outerHTML.replace('<svg ','<svg style="rotate:180deg" ');
let p=0;
function mensagem(){
  const d={};
  new FormData(form).forEach((v,k)=>{v=v.trim();if(v)(d[k]=d[k]||[]).push(v)});
  const linhas=Object.entries(d).map(([k,v])=>`${k}: ${v.join(', ')}`);
  return 'Olá, Adelaide, vim pela sua linkpage e gostaria de tratar sobre um imóvel.'+(linhas.length?'\n\n'+linhas.join('\n'):'');
}
function atualiza(){
  const tem=[...telas[p].querySelectorAll('input')].some(i=>i.type==='checkbox'?i.checked:i.value.trim());
  segue.innerHTML=(tem?'Continuar':'Pular')+seta;
  form.querySelector('#previa').textContent=mensagem();
  const b=form.Bairro.value.trim();
  form.querySelectorAll('.tag').forEach(t=>t.setAttribute('aria-pressed',t.textContent.trim()===b));
}
function mostra(n){
  form.classList.toggle('voltando',n<p);p=n;
  telas.forEach((t,i)=>t.classList.toggle('ativo',i===p));
  barras.forEach((b,i)=>b.classList.toggle('cheio',i<=p));
  form.querySelector('.conta').textContent=`Passo ${p+1} de ${telas.length}`;
  const fim=p===telas.length-1;
  volta.disabled=!p;segue.hidden=fim;envia.hidden=!fim;ja.hidden=fim;
  atualiza();
}
volta.onclick=()=>mostra(p-1);segue.onclick=()=>mostra(p+1);
form.querySelectorAll('.tag').forEach(t=>t.onclick=()=>{form.Bairro.value=t.getAttribute('aria-pressed')==='true'?'':t.textContent.trim();atualiza()});
form.addEventListener('input',atualiza);form.addEventListener('change',atualiza);
form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&p<telas.length-1){e.preventDefault();mostra(p+1)}});
form.addEventListener('submit',e=>{e.preventDefault();location.href='https://wa.me/5583987542383?text='+encodeURIComponent(mensagem())});
mostra(0);

// atendimento: status e semana no horário de João Pessoa
const nomes=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const agenda=document.querySelector('.agenda'),dias=[...agenda.querySelectorAll('.semana button')];
function agora(){
  const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Fortaleza'}));
  return {dia:d.getDay(),h:d.getHours()+d.getMinutes()/60};
}
function escolhe(d){
  const util=d>0&&d<6,{dia,h}=agora(),marca=agenda.querySelector('.faixa b');
  dias.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===d));
  agenda.querySelector('#dia').textContent=nomes[d]+(d===dia?' · hoje':'');
  agenda.querySelector('#hora').textContent=util?'Atendimento das 09h às 18h':'Fechado';
  agenda.querySelector('.faixa i').style.transform=`scaleX(${util?1:0})`;
  marca.style.display=d===dia&&util&&h>=9&&h<18?'block':'none';
  marca.style.left=(h-9)/9*100+'%';
}
dias.forEach(b=>b.onclick=()=>escolhe(+b.dataset.d));
const {dia,h}=agora(),aberto=dia>0&&dia<6&&h>=9&&h<18;
agenda.classList.toggle('aberto',aberto);
agenda.querySelector('#st').textContent=aberto?'Em horário de atendimento':'Fora do horário agora';
escolhe(dia);
