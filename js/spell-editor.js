import { state } from './state.js';
import { calcularMagia, discounts } from './magic-cost.js';
import { baixar, modulo, slug, trecho } from './trait-export.js?v=tamanho69';

export function initSpellEditor({dialog,styles,fieldsMarkup,official,list,read,write,changed}){
  const host=document.getElementById('editorMagias');
  const section=host.closest('details');
  const panel=host.closest('dialog');
  const root=host.attachShadow({mode:'open'});
  const $=id=>root.getElementById(id);
  root.innerHTML=`${styles}
    <style>
      :host{display:block;max-width:960px;margin:1rem auto;line-height:1.45}
      #pick{flex:1 1 260px;min-width:0}
      button{background:#23664e;color:white;font-weight:bold}
      #delete{background:#932f33}
      footer{background:var(--cor-ficha);color:inherit;padding:10px 0;border-top:1px solid var(--cor-borda)}
      #message{display:block;margin-top:6px;font-weight:bold}
      #estimate{overflow-wrap:anywhere}
      [hidden]{display:none}
      @media(max-width:500px){.grid{grid-template-columns:1fr}}
    </style>
    <div class="row">
      <label id="pick">Magias e modelos<select id="library"></select></label>
      <button id="new">Nova magia</button><button id="duplicate">Duplicar</button>
      <button id="delete" hidden>Excluir</button>
    </div>
    <small id="hint"></small>
    <form>
      ${fieldsMarkup}
      <details open><summary>Composição do custo</summary><p id="estimate"></p></details>
      <details><summary>Exportar magia</summary>
        <p>Exporte a versão atual sem salvar. O TXT contém o trecho para inserir na lista de spells.js.</p>
        <div class="row">
          <button type="button" id="copy">Copiar código</button>
          <button type="button" id="js">Baixar .JS</button>
          <button type="button" id="txt">Baixar .TXT</button>
        </div>
        <textarea id="manual" readonly hidden rows="6" aria-label="Código para copiar"></textarea>
      </details>
      <footer>
        <div class="row spread"><b id="preview"></b><button type="submit">Salvar no Grimório</button></div>
        <output id="message" role="status"></output>
      </footer>
    </form>`;
  const form=root.querySelector('form');
  const fields=[...form.querySelectorAll('input,select,textarea:not([readonly])')];
  const picker=$('library');
  const message=t=>{ $('manual').hidden=true; $('message').textContent=t };
  const find=id=>list().find(x=>x.id===id);
  const model=id=>official.find(x=>x.id===id);
  const draft=()=>Object.fromEntries(fields.map(e=>[e.id,read(e)]));
  const defaults={...draft(),damage:true};
  const submit=form.querySelector('button[type=submit]');
  let id='',dirty=false;

  function options(){
    picker.replaceChildren(new Option('Nova magia',''));
    for(const [label,items] of [['Do personagem',list().filter(x=>!model(x.id))],['Modelos oficiais',official]]){
      const group=document.createElement('optgroup');
      group.label=label;
      for(const x of items)group.append(new Option(x.data.name,x.id));
      if(items.length)picker.append(group);
    }
    picker.value=id;
  }
  function preview(){
    const m=draft(),c=calcularMagia({...m,mode:'known'},state.arc);
    for(const [key,show] of [['interval',m.fast],['powerLevel',m.damage]]){
      $(key).disabled=!show;
      $(key).parentElement.hidden=!show;
    }
    $('time').textContent=m.duration?m.duration+' turno(s) ou '+m.duration*5+' min fora de combate':'Efeito instantâneo';
    $('neg').textContent='Modificadores negativos · '+discounts.filter((_,i)=>m['n'+i]).length+' de 25';
    $('estimate').textContent=Object.entries(c.costs).filter(([,v])=>v)
      .map(([k,v])=>k+' '+(v>0?'+':'')+v).join(' · ')||'Sem adicionais';
    $('preview').textContent=c.error||[
      c.mana+' mana',c.full?'Todos os PA':c.pa+' PA ao memorizar',
      m.damage?'Dano '+c.damage+' · Crítico '+2*c.damage:'',
      c.turns>1?c.turns+' turnos mínimos':'',m.channel?'Canalizável':''
    ].filter(Boolean).join(' · ');
  }
  function load(next='',data){
    id=next;
    options();
    const template=model(id);
    const values={...defaults,...(data||template?.data||find(id)?.data)};
    fields.forEach(e=>write(e,values[e.id]));
    $('delete').hidden=!id||!!template;
    submit.textContent=template?'Salvar cópia':id?'Salvar alterações':'Salvar no Grimório';
    $('hint').textContent=template?'Modelo oficial. Salvar cria uma cópia e preserva o original.':
      id?'As alterações também atualizam a magia se ela estiver memorizada.':'Crie uma magia ou escolha um modelo. Gerencie a memória e os favoritos no Grimório.';
    dirty=!!data;
    message('');preview();
  }
  const discard=()=>!dirty||confirm('Descartar as alterações ainda não salvas?');
  picker.onchange=()=>{if(discard())load(picker.value);else picker.value=id};
  $('new').onclick=()=>{if(discard()){load();$('name').focus()}};
  $('duplicate').onclick=()=>{
    const m=draft();
    load('',{...m,name:m.name?m.name+' (cópia)':''});
    $('name').select();
  };
  $('delete').onclick=()=>{
    const x=find(id);
    if(!x||model(id)||!confirm('Excluir '+x.data.name+' do Grimório e da memória?'))return;
    state.arc.list=list().filter(y=>y!==x);
    state.arc.pins=state.arc.pins?.filter(key=>key!==id);
    load();changed('');message('Magia excluída.');
  };
  form.oninput=()=>{dirty=true;message('');preview()};
  function validatedDraft(){
    if(!form.reportValidity())return;
    const m=draft();
    m.name=m.name.trim();
    if(!m.name){message('Informe o nome da magia.');$('name').focus();return}
    if(m.fast&&!m.interval)return message('Defina o intervalo de Rápida.');
    const c=calcularMagia(m,state.arc);
    if(c.error)return message(c.error);
    return m;
  }
  for(const action of ['copy','js','txt'])$(action).onclick=async()=>{
    const m=validatedDraft();
    if(!m)return;
    const base=slug(m.name);
    let key=base;
    for(let i=2;model('official:'+key);i++)key=base+'-'+i;
    const data={id:key,name:m.name,elements:[]};
    for(const field of fields){
      const k=field.id;
      if(/^el\d+$/.test(k)){
        if(m[k])data.elements.push(field.parentElement.textContent.trim());
      }else if(m[k]!==defaults[k]||k==='damage'||k==='powerLevel')data[k]=m[k];
    }
    const items=[{file:'spells',data}];
    const code=trecho(items);
    if(action!=='copy'){
      const filename=key+'.'+action;
      baixar(filename,action==='js'?modulo(items):code);
      return message('Download solicitado · '+filename);
    }
    try{
      await navigator.clipboard.writeText(code);
      message('Código copiado.');
    }catch{
      message('Copie o código selecionado.');
      $('manual').value=code;
      $('manual').hidden=false;
      $('manual').select();
    }
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const original=model(id),x=original?null:find(id);
    const m=validatedDraft();
    if(!m)return;
    if(original&&m.name===original.data.name)m.name+=' (cópia)';
    if(list().some(y=>y!==x&&!model(y.id)&&y.data.name.localeCompare(m.name,'pt-BR',{sensitivity:'accent'})===0))
      return message('Já existe uma magia com esse nome. Escolha outro nome.');
    m.mode=x?.memory?'known':x?.data.mode==='book'?'book':'free';
    const item={id:x?.id||crypto.randomUUID(),memory:!!x?.memory,data:m};
    state.arc.list=x?list().map(y=>y===x?item:y):[...list(),item];
    load(item.id);changed(item.id);
    message(x?'Alterações salvas.':'Magia salva no Grimório.');
  };
  document.addEventListener('arc-reload',()=>load());
  document.addEventListener('DOMContentLoaded',()=>load());
  section.addEventListener('toggle',()=>{if(section.open){options();preview()}});
  return {open(next,data){
    if(!discard())return;
    load(next,data);
    if(dialog.open)dialog.close();
    if(!panel.open)panel.showModal();
    section.open=true;
    requestAnimationFrame(()=>section.scrollIntoView({block:'start'}));
  }};
}
