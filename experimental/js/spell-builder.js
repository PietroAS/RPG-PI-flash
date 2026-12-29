import { initGrimoire } from './grimoire.js';
import { spells } from './data/spells.js';
import { state } from './state.js';
import { getAtributo as attr, atualMana, totalMana, totalPA, atualPA } from './calculations.js';
import { atualizarTudo } from './ui.js';
import { discounts, calcularMagia } from './magic-cost.js';

const host=document.createElement('div');
document.body.append(host);
const root=host.attachShadow({mode:'open'});
const $=id=>root.getElementById(id);
const elements=['Terra','Fogo','Água','Ar','Raio','Vida','Arcana','Luz','Sombra','Morte'];
const check=(k,title)=>`<label><input id="${k}" type="checkbox"> ${title}</label>`;
const number=(k,title,value=0,max=100000)=>`<label>${title}<input type="number" min="0" max="${max}" value="${value}" id="${k}" required></label>`;
const select=(k,title,opts)=>`<label>${title}<select id="${k}">${Object.entries(opts).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`;
const variants={
  4:['Uma mão','Duas mãos'],6:['','−1 PA','−2 PA','Turno inteiro'],
  11:['4 usos','3 usos','2 usos','1 uso'],12:['Leve','Moderada','Severa'],
  13:['Categoria','Espécie','Indivíduo'],21:['Trajetória','Área anunciada']
};
function penalty([name,price,description],i){
  const id='n'+i;
  const options={0:'Sem desconto'};
  variants[i]?.forEach((x,j)=>{if(x) options[j+1]=x+' (−'+(j+1)+')'});
  const field=i===15?number(id,"Vulnerabilidade · turnos (X)"):i===23?number(id,"Dissipação Fácil · X"):variants[i]?select(id,name,options):price==='Variável'?number(id,name+' · desconto'):
    price.includes('/')?number(id,name+' ('+price+')'):check(id,name+' ('+price+')');
  return '<div>'+field+'<small>'+description+'</small></div>';
}
root.innerHTML=`
<style>
*{box-sizing:border-box}dialog{background:var(--cor-ficha);color:var(--cor-texto);width:min(950px,97vw);max-width:98vw;max-height:94dvh;border:none;border-radius:16px;padding:0;overflow:auto;font:15px/1.4 system-ui}
dialog::backdrop{background:#10152bcc}header,footer{position:sticky;z-index:1;padding:12px 18px;background:#242347;color:#fff}
header{top:0}footer{bottom:0;background:#183a42}main{padding:16px}h2{font-size:18px;margin:0}p{margin:6px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:12px}
.row{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px}.spread{justify-content:space-between}
section,details{border:1px solid var(--cor-borda);border-radius:10px;margin:10px 0;padding:12px}
summary,label,button{cursor:pointer}summary,b{font-weight:650}summary{padding:3px 0}small{display:block;opacity:.85;margin:5px 0}
input,button,select,textarea{font:inherit;border-radius:7px;border:1px solid var(--cor-borda);padding:7px;background:var(--cor-ficha);color:var(--cor-texto)}
input:not([type=checkbox]),select,textarea{display:block;width:100%;margin-top:4px}input[type=checkbox]{accent-color:#14705c}
button:hover{outline:2px solid #7ecabc}.primary{background:#96efcd;color:#10332c;font-weight:bold;border:none}
button:disabled{opacity:.55;cursor:default}#notice{color:#ffe7a9}progress{width:100%;accent-color:#168967}
#costs{overflow-wrap:anywhere}#bars{font-variant-numeric:tabular-nums}#load{max-width:100%}
@media(max-width:560px){main,header,footer{padding:9px}.grid{grid-template-columns:1fr 1fr;gap:9px}dialog{font-size:13px}.grid>*{min-width:0}footer{position:static}}
</style>
<dialog>
<header><div class="row spread"><h2>✦ Magia Livre · Experimental</h2><button id="close">Fechar</button></div><div id="bars"></div></header>
<main>
<small>Área de teste independente. Ajuste sua ficha antes de conjurar. Os dados ficam neste navegador.</small>
<details id="settings"><summary>Ficha mágica · especialização e vantagens</summary>
${select('spec','Especialização para mana',{'':'Nenhuma',forca:'Força',agilidade:'Agilidade',destreza:'Destreza',resistencias:'Resistências',vitalidade:'Vitalidade',sabedoria:'Sabedoria',inteligencia:'Inteligência',carisma:'Carisma',percepcao:'Percepção'})}
<div class="row">${check('expand','Mana Expandida')}${check('regen','Regeneração de Energia')}${check('reduce','Magia Eficiente −1')}${check('zeroCost','Conjuração Gratuita · mínimo 0')}</div>
<p>Domínio Elemental · 5 pontos por elemento</p><div class="row">${elements.map((x,i)=>check('dom'+i,x)).join('')}</div>
<small>Marque apenas vantagens adquiridas. O controle de pontos e os requisitos de classe ficam com a mesa.</small>
</details>
<section><div class="row spread"><b id="turn"></b><button id="next">Próximo turno</button></div>
<div id="charge" hidden><p id="progress"></p><progress id="meter"></progress>
<small>Após sofrer dano, supere o ataque com Mente + Inteligência ou Espírito + Sabedoria. Empate interrompe.</small><div class="grid">${number('attack','Ataque recebido')}${number('test','Total de INT ou SAB')}</div>
<div class="row"><button id="check">Testar concentração</button><button id="cancel">Interromper</button></div></div>
<small id="history"></small></section>
<div class="row"><select id="load" aria-label="Minhas magias e modelos"></select><button id="new">Nova magia</button><button id="copy">Duplicar</button><button id="remove">Excluir</button></div>
<form>
<section><div class="grid"><label>Nome<input id="name" maxlength="80" placeholder="Ex. Lança de Ar"></label>
<label>Escola opcional<input id="school" maxlength="80"></label>
${select('mode','Conjuração',{free:'Livre · 2 PA',known:'Memorizada · 1 PA',adjust:'Ajuste por vantagem · 1 PA',book:'Grimório · 2 PA'})}
</div>
<p>Elementos</p><div class="row">${elements.map((x,i)=>check('el'+i,x)).join('')}</div>
<small>Combine elementos dominados ao improvisar. Ajustes numéricos em feitiços memorizados exigem Metamagia ou Especialista. Os tempos especiais prevalecem.</small>
<label>Efeitos e condições<textarea id="description" rows="2" placeholder="Teste, resistência, preparação, efeitos colossais…"></textarea></label>
</section>
<section><div class="row">${check('damage','Dano')}${check('heal','Cura')}${check('utility','Utilidade')}</div>
<div class="grid">
${number('powerLevel','Potência · dano',1,76)}
${number('base','Mana de outros efeitos')}
${select('control','Controle',['Nenhum','Leve +1','Moderado +2','Forte +3','Severo +4','Absoluto +5'])}
${number('duration','Duração · +2/unidade')}
${number('targets','Alvos extras · +1')}
${number('area','Área · +3/zona')}
${number('range','Alcance extra · +1/zona')}
${number('huge','Colossal · +1.000/efeito')}
</div><small id="time"></small>
<div class="row">${check('power','Poderosa +3')}${check('fast','Rápida +2')}${check('channel','Canalizar +2')}${check('select','Seletiva +2')}${check('affinity','Afinidade avançada ×2')}</div>
${number('interval','Intervalo de Rápida (turnos)',1)}
<small>O primeiro ponto de dano é gratuito. O custo mínimo é 1 de mana ou 0 com Conjuração Gratuita. Colossal permite área quilométrica de 10 km², duração permanente ou +500 de dano por aquisição. Defina com o mestre a mana de efeitos sem preço tabelado. Registre efeitos colossais na descrição.</small></section>
<details><summary id="neg">Descontos</summary><p>Cada restrição real conta uma vez. Não acumule condições incompatíveis. O custo mínimo é 1 de mana ou 0 com Conjuração Gratuita.</p>
<div class="grid">${discounts.map(penalty).join('')}</div></details>
<div class="row"><button type="button" id="favorite">Salvar no Grimório</button><button type="button" id="memory">Memorizar</button></div>
<small>Salvar mantém a memorização atual. Gerencie favoritos no Grimório. Use Duplicar para criar outra versão.</small>
<details open><summary>Composição do custo</summary><p id="costs"></p></details>
<small>Resolva na mesa dano, defesa, crítico, efeitos, condições, componentes e limites por descanso. A recarga automática usa o nome do feitiço. Avançar o turno recupera PA e regenera mana. Ajuste exceções nos controles da ficha.</small>
</form>
</main>
<footer><div class="row spread"><b id="total"></b><button class="primary" id="cast">Conjurar</button></div><div role="status" id="notice"></div></footer>
</dialog>`;
const dialog=root.querySelector('dialog'),form=root.querySelector('form');
const fields=[...form.querySelectorAll('input,select,textarea')];
const config=[...$('settings').querySelectorAll('input,select')];
const read=e=>e.type==='checkbox'?e.checked:e.type==='number'||e.id==='control'?Number(e.value):e.value;
const write=(e,v)=>{if(e.type==='checkbox') e.checked=!!v;else e.value=typeof v==='boolean'?Number(v):v??''};
const draft=()=>Object.fromEntries(fields.map(e=>[e.id,read(e)]));
const official=spells.map(spell=>{
  const data={...draft(),damage:false,...spell};
  elements.forEach((name,i)=>{data['el'+i]=spell.elements.includes(name)});
  return {id:'official:'+spell.id,data,memory:false};
});
const arc=()=>state.arc;
const list=()=>arc().list||[];
const selected=()=>list().find(x=>x.id===$('load').value);
const limit=()=>attr('mente')+2*attr('inteligencia');
const regen=()=>attr('espirito')*(arc().regen?2:1);
const used=()=>list().filter(x=>x.memory).length;
const note=t=>$('notice').textContent=t;
function refresh(){
  const a=arc(),q=a.charge;
  const bars=`Mana ${atualMana()}/${totalMana()} · +${regen()}/rodada · PA ${atualPA()}/${totalPA()} · Memória ${used()}/${limit()}`;
  document.getElementById('arcSummary').textContent=bars;
  $('bars').textContent=bars;
  $('turn').textContent='Turno '+(a.turn||1);
  $('history').textContent=a.history||'';
  $('charge').hidden=!q;
  if(q){
    $('progress').textContent=q.name+' · '+q.paid+'/'+q.cost+' mana · '+q.elapsed+' turno(s) de '+q.turns+' mínimos · '+(q.fixed?'Imóvel':'Movimento −1 zona');
    $('meter').max=q.cost||q.turns;
    $('meter').value=q.cost?q.paid:q.elapsed;
  }
  const m=draft(),c=calcularMagia(m,a);
  $('interval').parentElement.hidden=!m.fast; $('interval').disabled=!m.fast;
  $('powerLevel').parentElement.hidden=!m.damage; $('powerLevel').disabled=!m.damage;
  $('time').textContent=m.duration?m.duration+' turno(s) ou '+5*m.duration+' min fora de combate':'Efeito instantâneo';
  $('neg').textContent='Modificadores negativos · '+discounts.filter((_,i)=>m['n'+i]).length+' de 25';
  $('costs').textContent=Object.entries(c.costs).filter(([,v])=>v).map(([k,v])=>k+' '+(v>0?'+':'')+v).join(' · ')||'Sem adicionais';
  const wait=m.channel&&c.mana>atualMana()?(regen()?1+Math.ceil((c.mana-Math.max(0,atualMana()))/regen()):Infinity):1;
  $('total').textContent=c.error||[c.mana+' mana',c.full?'Todos os PA':c.pa+' PA',m.damage?'Dano '+c.damage+' · Crítico '+2*c.damage:'',c.full?(isFinite(wait)?Math.max(wait,c.turns)+' turno(s)':'Sem regeneração'):''].filter(Boolean).join(' · ');
  $('costs').textContent += [
    m.n14?'Autolesiva: metade do dano causado':'',
    m.n15?'Defesa com desvantagem por '+m.n15+' turno(s)':'',
    m.n17?'Recuo de 1 zona':'',
    m.n22?'Sustentação: pagamento periódico manual':'',
    m.n23?'Resistir à anulação: −'+2*m.n23:''
  ].filter(Boolean).map(t=>' · '+t).join('');
  $('cast').disabled=!!q||!!c.error;
  $('cast').textContent=q?'Em conjuração':c.full?'Iniciar':'Conjurar';
}
function rebuild(id=''){
  $('load').replaceChildren(new Option('Nova magia',''),...list().map(x=>new Option((x.memory?'Memória · ':'Grimório · ')+x.data.name,x.id)));
  const models=document.createElement('optgroup');
  models.label='Modelos de magia';
  for(const spell of spells) models.append(new Option(spell.name,'model:'+spell.id));
  $('load').append(models);
  $('load').value=id;
  load();
}
function load(){
  form.reset();
  $('damage').checked=true;
  const x=selected();
  if(x) fields.forEach(e=>write(e,x.data[e.id]));
  const template=spells.find(spell=>'model:'+spell.id===$('load').value);
  if(template && !x){
    const data={...draft(),damage:false,...template};
    elements.forEach((name,i)=>{data['el'+i]=template.elements.includes(name)});
    fields.forEach(e=>write(e,data[e.id]));
  }
  $('remove').disabled=!x||x.id.startsWith('official:');
  note(template?'Modelo editável. Salvar cria uma cópia na ficha.':'');refresh();
}
function sync(){
  config.forEach(e=>write(e,arc()[e.id]));
  rebuild();
}
function save(memory){
  const m=draft(),x=selected(),c=calcularMagia(m,arc());
  m.name=m.name.trim();
  if(x?.id.startsWith('official:'))return note('Use Duplicar para personalizar esta magia oficial.');
  if(x?.memory)memory=true;
  if(!form.reportValidity()||c.error) return note(c.error||'Confira os números.');
  if(!m.name) return note('Informe o nome da magia.');
  if(memory&&!x?.memory&&used()>=limit())return note('Memória cheia. Confira Mente e Inteligência.');
  if(list().some(y=>y!==x&&!y.id.startsWith('official:')&&y.data.name.toLowerCase()===m.name.toLowerCase()))return note('Esse nome já existe.');
  const item={id:x?.id||crypto.randomUUID(),memory,data:{...m,mode:memory?'known':m.mode==='book'?'book':'free'}};
  arc().list=[...list().filter(y=>y!==x),item];
  atualizarTudo();rebuild(item.id);note(memory?'Magia memorizada.':'Salva no Grimório.');
}
function spend(n){state.gasto.mana=Number(state.gasto.mana||0)+n}
function log(t){arc().history=t;atualizarTudo();note(t)}
function cooldown(key,delay){
  if(delay>0){
    const a=arc();
    a.ready??={};
    a.ready[key]=(a.turn||1)+delay+1;
  }
}
function advanceCharge(){
  const q=arc().charge;
  state.gasto.pa=totalPA();
  const amount=Math.min(q.cost-q.paid,Math.max(0,atualMana()));
  spend(amount);q.paid+=amount;q.elapsed++;
  if(q.paid>=q.cost&&q.elapsed>=q.turns){
    cooldown(q.key,q.delay);
    delete arc().charge;
    log(q.name+' liberada. '+q.result);
  } else log(q.name+' em preparação. Avance o turno para continuar.');
}
function cast(){
  const a=arc(),m=draft(),c=calcularMagia(m,a),x=selected();
  if(a.charge||c.error||!form.reportValidity())return;
  if(m.fast&&!m.interval)return note('Defina o intervalo de Rápida.');
  if(m.mode==='free'){
    const chosen=elements.filter((_,i)=>m['el'+i]);
    if(!chosen.length||elements.some((_,i)=>m['el'+i]&&!a['dom'+i]))return note('Escolha um elemento e marque os domínios correspondentes em Ficha mágica.');
  }
  if(['known','adjust'].includes(m.mode)){
    if(!x?.memory||used()>limit())return note('Selecione um feitiço memorizado dentro do limite da ficha.');
    const changed=fields.some(e=>{
      const k=e.id;
      if(['mode','name','affinity'].includes(k)||m[k]===x.data[k]||([15,23].some(i=>k==="n"+i)&&Number(x.data[k])===m[k]))return false;
      return m.mode==='known'||typeof m[k]!=='number'||!x.data[k]||k.startsWith('n')||k==='huge';
    });
    if(changed)return note('Configuração alterada. Use Ajuste para valores existentes ou improvise com Magia Livre.');
  }
  if(!m.channel&&atualMana()<c.mana)return note('Mana insuficiente. Canalizar permite acumular mana.');
  if(c.full?(atualPA()<totalPA()||totalPA()<=0):atualPA()<c.pa)return note('PA insuficientes neste turno.');
  const name=m.name.trim()||'Magia livre';
  const key='spell:'+name.toLowerCase();
  const wait=(a.ready?.[key]||0)-(a.turn||1);
  if(wait>0)return note('Aguarde '+wait+' turno(s) para reutilizar esta magia.');
  const delay=Math.max(m.n10,m.fast?m.interval:0);
  if(delay&&!m.name.trim())return note('Dê um nome à magia para contar o intervalo.');
  const result=c.mana+' mana'+(m.damage?' · Dano '+c.damage:'');
  if(c.full){
    $('attack').value=$('test').value='';
    a.charge={name,cost:c.mana,turns:c.turns,elapsed:0,paid:0,fixed:m.n2,fragile:m.n5,result,key,delay};
    advanceCharge();
  }else{
    cooldown(key,delay);
    spend(c.mana); state.gasto.pa=Number(state.gasto.pa||0)+c.pa;
    log(name+' • '+result+' · '+c.pa+' PA');
  }
}
function stop(){
  delete arc().charge;
  log('Interrompida. Ajuste eventual devolução de mana na ficha conforme a mesa.');
}
$('check').onclick=()=>{
  if(!$('attack').reportValidity()||!$('test').reportValidity())return;
  if(arc().charge.fragile||read($('test'))<=read($('attack')))stop();
  else note('Concentração mantida.');
};
$('cancel').onclick=stop;
$('next').onclick=()=>{
  const a=arc();
  a.turn=(a.turn||1)+1;
  state.gasto.pa=0;
  spend(Math.min(regen(),Math.max(0,totalMana()-atualMana()))*-1);
  if(a.charge)advanceCharge();else log('Turno '+a.turn+' · Recursos atualizados.');
};
$('cast').onclick=cast;
$('favorite').onclick=()=>save(false);
$('memory').onclick=()=>save(true);
$('remove').onclick=()=>{
  const x=selected();
  if(x&&confirm('Excluir '+x.data.name+'?')){
    arc().pins=arc().pins?.filter(id=>id!==x.id);
    arc().list=list().filter(y=>y!==x);atualizarTudo();rebuild();
  }
};
$('load').onchange=load;
$('new').onclick=()=>rebuild();
$('copy').onclick=()=>{
  $('load').value='';$('name').value+=' (cópia)';$('mode').value='free';$('remove').disabled=true;refresh();
};
config.forEach(e=>e.onchange=()=>{arc()[e.id]=read(e);note('');atualizarTudo()});
form.onsubmit=e=>e.preventDefault();
form.oninput=()=>{note('');refresh()};
$('close').onclick=()=>dialog.close();
document.querySelectorAll('[data-arc]').forEach(e=>e.onclick=()=>{dialog.showModal();refresh()});
document.addEventListener('arc-update',refresh);
document.addEventListener('arc-reload',sync);
document.addEventListener('DOMContentLoaded',sync);

initGrimoire({
  official,elements,list,used,limit,
  commit(){
    const id=$('load').value;
    atualizarTudo();
    const values=draft();
    rebuild(id);
    if(!id||$('load').value===id){
      fields.forEach(e=>write(e,values[e.id]));
      if(selected()?.memory)$('mode').value='known';
      else if(['known','adjust'].includes($('mode').value))$('mode').value='free';
      refresh();
    }
  },
  edit(x,source){
    rebuild(source?'model:'+x.data.id:x.id);
    if(source){
      $('name').value+=' (cópia)';
      note('Ao salvar, o original permanece no Grimório.');
    }
    dialog.showModal();
    dialog.scrollTop=0;
  }
});
