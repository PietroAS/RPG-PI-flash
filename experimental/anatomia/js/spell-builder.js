import { initSpellEditor } from './spell-editor.js';
import { initGrimoire } from './grimoire.js';
import { spells } from './data/spells.js';
import { state } from './state.js';
import { getAtributo as attr, atualMana, totalMana, totalPA, atualPA, renovarPA, exaustao, encerrarProtecao } from './calculations.js';
import { atualizarTudo } from './ui.js';
import { discounts, calcularMagia } from './magic-cost.js';

const host=document.createElement('div');
const turnsButton=document.createElement('button');
turnsButton.type='button';
turnsButton.className='btn';
turnsButton.textContent='Turnos';
turnsButton.setAttribute('aria-expanded','false');
document.querySelector('[data-arc]').after(turnsButton);
document.querySelector('.topbar').after(host);
const layout=document.createElement('style');
layout.textContent=`@media screen and (min-width:1024px){
  body.turns-open{margin-right:var(--turns-width);max-width:calc(100% - var(--turns-width));box-sizing:border-box}
  body.turns-open .barra-status{width:calc(100% - var(--turns-width));box-sizing:border-box}
}
body{--turns-width:310px}
@media print{.turns-host{display:none}}`;
host.className='turns-host';
document.head.append(layout);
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
const styles=`<style>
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
`;
const spellFields=combat=>`<section><div class="grid"><label>Nome<input id="name" maxlength="80" placeholder="Ex. Lança de Ar"></label>
<label>Escola opcional<input id="school" maxlength="80"></label>
${combat ? `${select('mode','Conjuração',{free:'Livre · 2 PA',known:'Memorizada · 1 PA',adjust:'Ajuste por vantagem · 1 PA',book:'Grimório · 2 PA'})}` : ''}
</div>
<p>Elementos</p><div class="row">${elements.map((x,i)=>check('el'+i,x)).join('')}</div>
${combat ? '<small>Combine elementos dominados ao improvisar. Ajustes numéricos em feitiços memorizados exigem Metamagia ou Especialista. Os tempos especiais prevalecem.</small>' : ''}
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
`;
const positives=[
  ['damage','Dano','Fibonacci','1 de dano base. A potência adicional custa mana pela sequência de Fibonacci.','powerLevel'],
  ['heal','Cura','0','Descreva a cura e ajuste o custo em Outros efeitos.'],
  ['utility','Utilidade','0','Descreva o efeito e combine o custo com o mestre.'],
  ['control','Controle','+1 a +5','Escolha a intensidade e descreva a condição aplicada.'],
  ['base','Outros efeitos','Variável','Mana adicional acordada com o mestre.'],
  ['duration','Duração','+2/unidade','Cada unidade equivale a 1 turno ou 5 minutos fora de combate.'],
  ['targets','Alvos extras','+1/alvo','Quantidade de alvos além do primeiro.'],
  ['area','Área','+3/zona','Número de zonas atingidas.'],
  ['range','Alcance','+1/zona','Zonas adicionais de alcance.'],
  ['power','Poderosa','+3','Dobra o dano e exige dois turnos de conjuração.'],
  ['fast','Rápida','+2','Custa 0 PA e reduz o dano à metade. Defina o intervalo entre usos.','interval'],
  ['channel','Canalizar','+2','Acumule mana entre turnos. Consome todos os PA e reduz o movimento em uma zona.'],
  ['select','Seletiva','+2','Escolha quem será afetado dentro da área.'],
  ['affinity','Afinidade avançada','0','Dobra o dano. Use se tiver a vantagem correspondente.'],
  ['huge','Colossal','+1.000/efeito','Descreva cada efeito, como +500 de dano, área de 10 km² ou duração permanente.']
];
const groups=[
  ['Elementos',elements.map((name,i)=>['el'+i,name,'',''])],
  ['Modificadores positivos',positives],
  ['Modificadores negativos',discounts.map((entry,i)=>['n'+i,...entry])]
];
const freeStyles=`<style>
#workspace{display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1.2fr);gap:16px;margin-bottom:16px}
#workspace>*{min-width:0}
#catalog details{margin:0 0 8px;padding:0;overflow:hidden}
#catalog summary{padding:13px;background:var(--cor-fundo)}
#catalog summary span{float:right;font-variant-numeric:tabular-nums}
.choice{display:flex;align-items:center;justify-content:space-between;text-align:left;width:100%;border:0;border-top:1px solid var(--cor-fundo);border-radius:0;padding:9px 12px;gap:6px}
.choice:hover{background:var(--cor-fundo);outline-offset:-2px}
.choice b{white-space:nowrap;font-size:.88em}
.choice b{color:#12604c;background:#d7f5eb;padding:2px 7px;border-radius:6px}
.negative b{background:#ffe6de;color:#8d351c}
#selection{background:var(--cor-fundo);border-radius:12px;padding:14px;align-self:start;position:sticky;top:108px;max-height:52dvh;overflow:auto}
#selection h3{font-size:1em;margin:0}
#cards article{background:var(--cor-ficha);border-radius:9px;margin-top:9px;padding:10px;border-left:4px solid #459c86}
#cards article.negative{border-color:#d88865}
#cards article.element{display:inline-flex;align-items:center;gap:8px;border-color:#8883cf;margin-right:6px;padding:5px 9px}
#cards button{padding:2px 8px;font-size:18px;line-height:1.4}
#cards label{font-size:.92em}
#cards input,#cards select{font-size:16px}
#empty[hidden],#tools[hidden],#identity[hidden],#cards article[hidden],#cards [hidden],.choice[hidden]{display:none}
#identity{margin:12px 0}
#description{resize:vertical;min-height:65px}
#total{display:flex;flex-wrap:wrap;gap:6px}
#total span{border-radius:7px;padding:5px 9px;color:#17253c;background:#cde5ff;font-weight:700}
#total .action{background:#e4dcff}#total .hit{background:#ffc6bc}#total .effect{background:#ffe39d}
#costs,#effects{font-size:.92em;overflow-wrap:anywhere}
#effects{color:#ffe39d}#notice{font-weight:600}
#overview{margin-top:12px}
#overview button{font-size:.93em}
@media(max-width:680px){
 #workspace{grid-template-columns:1fr;gap:4px}
 #selection{position:static;max-height:none}
 #catalog details[open] .choices{max-height:32dvh;overflow:auto}
 header,footer{position:static}
 #overview{gap:6px}
}
</style>`;
root.innerHTML=`
${styles}${freeStyles}
<style>
#turns{background:var(--cor-ficha);color:var(--cor-texto);font:15px/1.45 system-ui;border:1px solid var(--cor-borda);border-radius:12px;overflow:auto;overflow-wrap:anywhere;margin:0 0 16px}
#turns header{padding:12px;background:#242347}
#turns main{padding:14px}
#turns .grid{grid-template-columns:1fr 1fr;margin:12px 0}
#turns .grid label{min-width:0}
#turns .row{gap:8px}
#turn{font-size:1.2em}
#history,#progress{margin:12px 0 0}
#resetTurns{margin-top:16px;width:100%}
#resources,#manaDetails{background:#dceeff;color:#163858;border-radius:8px;padding:10px;margin-bottom:12px;font-variant-numeric:tabular-nums}
#manaDetails b{display:block}
#addSpell{background:#22674f;color:white;font-weight:bold}
@media(min-width:1024px){
 #turns{position:fixed;inset:0 0 0 auto;width:var(--turns-width);margin:0;border-radius:0;z-index:1001}
}
</style>
<aside id="turns" aria-label="Simulador de turnos" hidden>
<header class="row spread"><h2>Simulador de turnos</h2><button id="hideTurns" aria-label="Fechar turnos">×</button></header>
<main><div id="resources"></div>
<div class="row spread"><b id="turn"></b><button class="primary" id="next">Próximo turno</button></div>
<div id="charge" hidden><p id="progress"></p><progress id="meter"></progress>
<small>Após sofrer dano, supere o ataque com Mente + Inteligência ou Espírito + Sabedoria. Empate interrompe.</small><div class="grid">${number('attack','Ataque recebido')}${number('test','Total de INT ou SAB')}</div>
<div class="row"><button id="check">Testar concentração</button><button id="cancel">Interromper</button></div></div>
<small role="status" id="history"></small>
<button type="button" id="resetTurns">Resetar turnos</button>
</main></aside>
<dialog>
<header><div class="row spread"><h2>✦ Magia Livre</h2><div class="row"><button id="options" aria-expanded="false" aria-controls="tools">Detalhes e Atributos</button><button id="close">Fechar</button></div></div><div id="bars"></div></header>
<main>
<div id="tools" hidden>
<div id="manaDetails" class="grid"><div>Mana atual<b id="currentMana"></b></div><div>Mana máxima<b id="maxMana"></b></div></div>
<details id="settings"><summary>Ficha mágica · especialização e vantagens</summary>
${select('spec','Especialização para mana',{'':'Nenhuma',forca:'Força',agilidade:'Agilidade',destreza:'Destreza',resistencias:'Resistências',vitalidade:'Vitalidade',sabedoria:'Sabedoria',inteligencia:'Inteligência',carisma:'Carisma',percepcao:'Percepção'})}
<div class="row">${check('expand','Mana Expandida')}${check('regen','Regeneração de Energia')}${check('reduce','Magia Eficiente −1')}${check('zeroCost','Conjuração Gratuita · mínimo 0')}</div>
<p>Domínio Elemental · 5 pontos por elemento</p><div class="row">${elements.map((x,i)=>check('dom'+i,x)).join('')}</div>
<small>Marque apenas vantagens adquiridas. O controle de pontos e os requisitos de classe ficam com a mesa.</small>
</details>
<div class="row"><select id="load" aria-label="Minhas magias e modelos"></select><button id="new">Nova magia</button></div>
</div>
<form>
<div id="source">${spellFields(true)}</div>
<div class="grid" id="identity" hidden></div>
<div id="workspace">
  <div id="catalog"></div>
  <aside id="selection"><h3>Seleção atual</h3>
    <small id="empty">Escolha um elemento e um efeito para começar.</small>
    <div id="cards"></div>
  </aside>
</div>
<div id="descriptionBox"></div>
<div id="overview" class="row spread"><b>Resumo da magia</b>
  <div class="row"><button type="button" id="transfer">Usar no construtor</button>
  <button type="button" id="addSpell">Adicionar ao Grimório</button></div>
</div>
<p id="costs"></p>
</form>
</main>
<footer><div class="row spread"><div id="total" aria-live="polite"></div><button class="primary" id="cast">Conjurar</button></div>
<div id="effects"></div><div role="status" id="notice"></div></footer>
</dialog>`;
const dialog=root.querySelector('dialog'),form=root.querySelector('form');
// Os campos são os mesmos do construtor. Só os controles ativos ficam visíveis.
const source=$('source');
const picks=[];
function setupCatalog(){
  const input=id=>source.querySelector('#'+id);
  for(const id of ['name','school','mode'])$('identity').append(input(id).parentElement);
  input('description').parentElement.firstChild.textContent='Descrição da magia';
  $('descriptionBox').append(input('description').parentElement);
  for(const [index,[title,items]] of groups.entries()){
    const section=document.createElement('details');
    section.innerHTML='<summary>'+title+' <span></span></summary><div class="choices"></div>';
    $('catalog').append(section);
    for(const [key,name,price,help,extra] of items){
      const field=input(key),toggle=field.type==='checkbox';
      const label=field.parentElement;
      const button=document.createElement('button');
      button.type='button';
      button.className='choice'+(index===2?' negative':'');
      button.innerHTML='<span>'+name+'</span>'+(price?'<b>'+price+'</b>':'');
      section.lastElementChild.append(button);
      const card=document.createElement('article');
      card.className=['element','positive','negative'][index];
      card.innerHTML='<div class="row spread"><strong>'+name+'</strong><button type="button" aria-label="Remover '+name+'">×</button></div>';
      const remove=card.querySelector('button');
      if(help)card.insertAdjacentHTML('beforeend','<small><b>'+price+'</b> · '+help+'</small>');
      label.hidden=toggle;
      if(!toggle && field.type==='number')field.min=1;
      card.append(label);
      const secondary=extra&&input(extra);
      if(secondary){
        secondary.min=1;
        card.append(secondary.parentElement);
      }
      if(!index)card.insertAdjacentHTML('beforeend','<small></small>');
      $('cards').append(card);
      const pick={key,name,field,card,button,index};
      picks.push(pick);
      button.onclick=()=>{
        if(toggle)field.checked=true;
        else if(field.tagName==='SELECT')field.selectedIndex=1;
        else field.value=1;
        $('cards').append(card);
        note('');refresh();
        const focus=secondary||(!toggle?field:remove);
        focus.focus({preventScroll:true});
        if(matchMedia('(max-width:680px)').matches)section.open=false;
        card.scrollIntoView({block:'nearest'});
      };
      remove.onclick=()=>{
        if(toggle)field.checked=false;
        else field.value=0;
        if(secondary)secondary.value=1;
        note('');refresh();
        (section.open?button:section.firstElementChild).focus({preventScroll:true});
      };
    }
  }
  source.remove();
}
setupCatalog();
function showPicks(m){
  for(const {key,field,card,button,index} of picks){
    const active=!!m[key]||field.type==='number'&&field.value==='';
    if(active&&card.hidden)$('cards').append(card);
    card.hidden=!active;
    button.hidden=active;
    field.disabled=!active;
    if(!index)card.querySelector('small').textContent=arc()['dom'+key.slice(2)]?'Domínio ativo':'Sem domínio';
  }
  for(const section of $('catalog').children){
    const all=[...section.querySelectorAll('button')];
    section.querySelector('summary span').textContent=all.filter(b=>b.hidden).length+' / '+all.length;
  }
  $('empty').hidden=picks.some(x=>!x.card.hidden);
}
const fields=[...form.querySelectorAll('input,select,textarea')];
const config=[...$('settings').querySelectorAll('input,select')];
const read=e=>e.type==='checkbox'?e.checked:e.type==='number'||e.id==='control'||/^n\d+$/.test(e.id)?Number(e.value):e.value;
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
  $('currentMana').textContent=atualMana();
  $('maxMana').textContent=totalMana();
  $('resources').textContent='Mana '+atualMana()+'/'+totalMana()+' · PA '+atualPA()+'/'+totalPA()+' · Regen. +'+regen();
  $('turn').textContent='Turno '+(a.turn||1);
  $('history').textContent=a.history||'';
  $('charge').hidden=!q;
  if(q){
    $('progress').textContent=q.name+' · '+q.paid+'/'+q.cost+' mana · '+q.elapsed+(q.elapsed===1?' turno':' turnos')+(q.turns>1?' (mín. '+q.turns+')':'')+' · '+(q.fixed?'Imóvel':'Movimento −1 zona');
    $('meter').max=q.cost||q.turns;
    $('meter').value=q.cost?q.paid:q.elapsed;
  }
  const m=draft(),c=calcularMagia(m,a);
  $('interval').parentElement.hidden=!m.fast; $('interval').disabled=!m.fast;
  $('powerLevel').parentElement.hidden=!m.damage; $('powerLevel').disabled=!m.damage;
  showPicks(m);
  $('costs').textContent=Object.entries(c.costs).filter(([,v])=>v).map(([k,v])=>(k==='Tipos'?'Tipos adicionais':k)+' '+(v>0?'+':'')+v).join(' · ')||'Sem adicionais';
  const wait=m.channel&&c.mana>atualMana()?(regen()?1+Math.ceil((c.mana-Math.max(0,atualMana()))/regen()):Infinity):1;
  $('total').replaceChildren();
  function badge(value,kind=''){
    const tag=document.createElement('span');
    tag.className=kind;
    tag.textContent=value;
    $('total').append(tag);
  }
  badge(Number.isSafeInteger(c.mana)?c.mana+' mana':'Mana inválida');
  badge(c.full?'Todos os PA':c.pa+' PA','action');
  if(m.damage)badge('Dano '+c.damage+' · Crítico '+2*c.damage,'hit');
  if(c.full)badge(isFinite(wait)?Math.max(wait,c.turns)+' turno(s)':'Sem regeneração','effect');
  $('effects').textContent=[
    elements.filter((_,i)=>m['el'+i]).join(' + '),
    m.heal?'Cura':'',m.utility?'Utilidade':'',
    m.control?'Controle '+$('control').selectedOptions[0].textContent.split(' +')[0]:'',
    m.duration?m.duration+' turno(s) ou '+5*m.duration+' min':'',
    m.targets?'+'+m.targets+' alvo(s)':'',m.area?'Área de '+m.area+' zona(s)':'',
    m.range?'Alcance +'+m.range+' zona(s)':'',
    ...picks.filter(p=>m[p.key]&&p.index===2).map(p=>p.name),
    c.error
  ].filter(Boolean).join(' · ');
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
function updateOptions(id){
  $('load').replaceChildren(new Option('Nova magia',''),...list().map(x=>new Option((x.memory?'Memória · ':'Grimório · ')+x.data.name,x.id)));
  const models=document.createElement('optgroup');
  models.label='Modelos de magia';
  for(const spell of spells) models.append(new Option(spell.name,'model:'+spell.id));
  $('load').append(models);
  $('load').value=id;
}
function rebuild(id=''){
  updateOptions(id);
  load();
}
function load(){
  form.reset();
  for(const section of $('catalog').children)section.open=false;
  const x=selected();
  if(x) fields.forEach(e=>write(e,x.data[e.id]));
  const template=spells.find(spell=>'model:'+spell.id===$('load').value);
  if(template && !x){
    const data={...draft(),damage:false,...template};
    elements.forEach((name,i)=>{data['el'+i]=template.elements.includes(name)});
    fields.forEach(e=>write(e,data[e.id]));
  }
  note('');refresh();
}
function sync(){
  config.forEach(e=>write(e,arc()[e.id]));
  rebuild();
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
  } else log(q.name+' em preparação. Avance pelo painel Turnos da ficha.');
}
function cast(){
  const a=arc(),m=draft(),c=calcularMagia(m,a),x=selected();
  if(a.charge||c.error||!form.reportValidity())return;
  if(m.fast&&!m.interval)return note('Defina o intervalo de Rápida.');
  if(m.mode==='free'){
    const chosen=elements.filter((_,i)=>m['el'+i]);
    if(!chosen.length||elements.some((_,i)=>m['el'+i]&&!a['dom'+i]))return note('Escolha um elemento e marque os domínios correspondentes em Detalhes e Atributos → Ficha mágica.');
  }
  if(['known','adjust'].includes(m.mode)){
    if(!x?.memory||used()>limit())return note('Selecione um feitiço memorizado dentro do limite da ficha.');
    const changed=fields.some(e=>{
      const k=e.id;
      if(['mode','name','affinity'].includes(k)||m[k]===x.data[k]||(/^n\d+$/.test(k)&&Number(x.data[k])===m[k]))return false;
      return m.mode==='known'||typeof m[k]!=='number'||!x.data[k]||k.startsWith('n')||k==='huge';
    });
    if(changed)return note('Configuração alterada. Use Ajuste para valores existentes ou improvise com Magia Livre.');
  }
  if(!m.channel&&atualMana()<c.mana)return note('Mana insuficiente. Canalizar permite acumular mana.');
  if(exaustao())return note('Sem ações por exaustão.');
  if(c.full?(atualPA()<totalPA()||totalPA()<=0):atualPA()<c.pa)return note('PA insuficientes neste turno.');
  const name=m.name.trim()||'Magia livre';
  const key='spell:'+name.toLowerCase();
  const wait=(a.ready?.[key]||0)-(a.turn||1);
  if(wait>0)return note('Aguarde '+wait+' turno(s) para reutilizar esta magia.');
  const delay=Math.max(m.n10,m.fast?m.interval:0);
  if(delay&&!m.name.trim()){toolsOpen(true);$('name').focus();return note('Dê um nome à magia para contar o intervalo.')}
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
  else log('Concentração mantida.');
};
$('cancel').onclick=stop;
$('resetTurns').onclick=()=>{
  const a=arc();
  const warning=a.charge?' A conjuração em andamento será interrompida.':'';
  if(!confirm('Voltar ao turno 1 e limpar exaustão, proteções concedidas e recargas das magias?'+warning+' Mana e PA permanecem como estão.'))return;
  if(exaustao()){ delete a.exaustao; delete a.turnoExausto; state.gasto.pa=totalPA(); }
  encerrarProtecao();
  a.turn=1;
  delete a.ready;
  delete a.charge;
  $('attack').value=$('test').value='';
  log('Turno 1 · Contagem reiniciada.');
};
$('next').onclick=()=>{
  const a=arc();
  a.turn=(a.turn||1)+1;
  renovarPA();
  spend(Math.min(regen(),Math.max(0,totalMana()-atualMana()))*-1);
  if(exaustao())return log('Turno '+a.turn+' · Exaustão. Sem ações neste turno.');
  if(a.charge)advanceCharge();else log('Turno '+a.turn+' · Recursos atualizados.');
};
document.addEventListener("combate-proximo-turno",()=>$("next").click());
$('cast').onclick=cast;
$('load').onchange=load;
$('new').onclick=()=>rebuild();
config.forEach(e=>e.onchange=()=>{arc()[e.id]=read(e);note('');atualizarTudo()});
form.onsubmit=e=>e.preventDefault();
form.oninput=()=>{note('');refresh()};
function showTurns(open){
  $('turns').hidden=!open;
  document.body.classList.toggle('turns-open',open);
  turnsButton.setAttribute('aria-expanded',String(open));
  if(open){
    refresh();
    if(!matchMedia('(min-width:1024px)').matches)$('turns').scrollIntoView({block:'start'});
  }else turnsButton.focus({preventScroll:true});
}
turnsButton.onclick=()=>showTurns($('turns').hidden);
$('hideTurns').onclick=()=>showTurns(false);
function toolsOpen(open){
  $('tools').hidden=$('identity').hidden=!open;
  $('options').setAttribute('aria-expanded',String(open));
  if(open)dialog.scrollTop=0;
}
$('options').onclick=()=>toolsOpen($('tools').hidden);
$('close').onclick=()=>dialog.close();
document.querySelectorAll('[data-arc]').forEach(e=>e.onclick=()=>{toolsOpen(false);
  for(const section of $('catalog').children)section.open=false;
  dialog.showModal();dialog.scrollTop=0;refresh()});
document.addEventListener('arc-update',refresh);
document.addEventListener('arc-reload',sync);
document.addEventListener('DOMContentLoaded',sync);

const editor=initSpellEditor({
  dialog, styles, fieldsMarkup:spellFields(false), official, list, read, write,
  changed(id){
    atualizarTudo();
    rebuild(id);
  }
});
$('addSpell').onclick=()=>{
  const m=draft();
  const cost=calcularMagia(m,arc());
  if(cost.error)return note(cost.error);
  if(!form.reportValidity())return;
  m.name=m.name.trim();
  const duplicate=list().some(x=>!official.some(o=>o.id===x.id)&&
    x.data.name.localeCompare(m.name,'pt-BR',{sensitivity:'accent'})===0);
  if(!m.name||duplicate){
    toolsOpen(true);
    $('name').select();
    $('name').focus();
    return note(duplicate?'Já existe uma magia com esse nome. Escolha outro nome.':'Informe o nome e clique novamente em Adicionar ao Grimório.');
  }
  const id=crypto.randomUUID();
  arc().list=[...list(),{id,memory:false,data:{...m,mode:'free'}}];
  atualizarTudo();
  updateOptions($('load').value);
  note(m.name+' adicionada ao Grimório.');
};
$('transfer').onclick=()=>editor.open('',draft());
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
  edit(x){ editor.open(x.id); }
});
