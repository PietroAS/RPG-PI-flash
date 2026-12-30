import { organizar, combina } from "./attack-layout.js?v=lento3";
import { preparar, combate, usados, disponivel, gastar, custoExecucao } from "./free-combat.js?v=lento3";
import { atualPA } from "./calculations.js";
import { atualizarTudo } from "./ui.js";
import { itens } from "./data/itens.js?v=qualidade1";
import { ataquesEspeciais, opcoes, grupos, raridades, calcularGolpe, niveisMirado, obterMirado } from "./data/ataques-especiais.js?v=lento3";
import { slug, trecho, modulo, baixar } from "./trait-export.js?v=tamanho69";

const key="pi-flash.ataques.v1";
const base=[{id:"desarmado",nome:"Desarmado",alcance:"curta",ataques:{normal:0.5,penetrante:0.5,pesado:1}},...itens.filter(i=>i.tipo==="arma")];
const fmt=n=>n.toLocaleString("pt-BR");
const sinal=n=>(n>0?"+":"")+n;
const linhas=lista=>lista.map(([id,nome,n,ajuda])=>
  id==="mirado" ? `<label>Nível de Mirado<select id="mirado">${niveisMirado.map(x=>`<option value="${x.nivel}">${x.nome} · +${x.dado} no acerto · +${x.pa} PA</option>`).join("")}</select></label>` :
  `<label class="check"><input type="checkbox" id="${id}"><span>${nome} (${sinal(n)} PA)<small>${ajuda}</small></span></label>`).join("");
const checks=positivo=>Object.entries(grupos).filter(([,v])=>(v[0][2]>0)===positivo)
  .map(([grupo,v])=>`<details class="grupo"><summary>${grupo} <span></span></summary><div class="grid">${linhas(v)}</div></details>`).join("");
function iniciar(host,livre=false){
  let layout, modoLivre, modelos=ataquesEspeciais;
  const root=host.attachShadow({mode:"open"});
  root.innerHTML=`
    <style>
      :host{display:block;max-width:920px;margin:1rem auto;line-height:1.45}
      *{box-sizing:border-box;min-width:0}
      summary,button{cursor:pointer}
      .grupo{grid-column:1/-1;margin:.12rem 0}
      [hidden]{display:none!important}
      summary,label,strong{font-weight:bold}
      label,small{display:block;margin:.35rem 0}
      small{font-weight:normal}
      select,textarea,input,button{font:inherit;color:inherit;background:var(--cor-ficha,#fff);border:1px solid var(--cor-borda,#999);border-radius:6px;padding:.5rem}
      select,textarea,input:not([type=checkbox]){display:block;width:100%;font-weight:normal}
      .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));gap:.25rem 1rem}
      .check,.row{display:flex;align-items:flex-start;gap:.45rem}
      .row{flex-wrap:wrap;margin:.55rem 0}
      .check input{margin-top:.35rem;flex:none}
      details,fieldset,.box{border:1px solid var(--cor-borda,#aaa);border-radius:8px;padding:.75rem;margin:.75rem 0}
      legend{font-weight:bold}
      .box{border-left:4px solid #298565;overflow-wrap:anywhere}
      #save{background:#23664e;color:white}
      #cost{display:block;font-size:1.1rem}
      pre{white-space:pre-wrap;max-height:15rem;overflow:auto;overflow-wrap:anywhere}
      [hidden]{display:none!important}
    </style>
    <details ${livre?"open":""}><summary>Golpes oficiais <span id="numOficiais"></span></summary>
      <label>Golpe especial<select id="model"></select></label><p id="about"></p>
      <button id="direto" hidden></button> <button id="use">Usar como modelo</button>
      <small id="retorno" role="status"></small>
    </details>
    <details><summary>${livre?"Meus golpes":"Minhas criações"}</summary>
      <label>Ataques salvos<select id="mine"></select></label>
      <div id="tools">
        <div class="row"><button id="edit">${livre?"Carregar golpe":"Editar"}</button><button id="dup">Duplicar</button><button id="del">Excluir</button></div>
        <div class="row"><button id="copy">Copiar código</button><button id="js">Baixar .JS</button><button id="txt">Baixar .TXT</button></div>
        <details id="source"><summary>Ver código salvo</summary><pre id="code"></pre></details>
        <small id="notice" role="status"></small>
      </div>
    </details>
    <form>
      <label>Nome do ataque<input id="nome" required maxlength="90" placeholder="Ex. Corte do vendaval"></label>
      <label>Descrição (opcional)<textarea id="descricao" rows="2"></textarea></label>
      <div class="grid">
        <label>Arma de referência<select id="arma"></select></label>
        <label>Tipo de ataque<select id="modo"><option value="normal">Normal</option><option value="penetrante">Penetrante</option><option value="pesado">Pesado</option></select></label>
      </div>
      <small id="weapon"></small>
      <fieldset><legend>Melhorias</legend><div class="grid">
        <label>Potência (+1 PA por ponto)<input id="dano" type="number" min="0" value="0"></label>
        <label>Alvos adicionais (+1 PA por alvo)<input id="alvos" type="number" min="0" value="0"></label>
        ${checks(true)}
      </div>
      <label id="specRow" hidden>Especialização afetada<select id="especializacao">
        <option value="">Escolha uma especialização</option>
        ${["Força","Agilidade","Destreza","Resistências","Vitalidade","Sabedoria","Inteligência","Carisma","Percepção"].map(n=>'<option value="'+slug(n)+'">'+n+'</option>').join("")}
      </select></label>
      <label>Efeitos extras (+1 PA por efeito)<textarea id="extras" rows="2" placeholder="Efeito combinado com o mestre"></textarea></label>
      <small>Escreva um efeito por linha. Combine os detalhes com o mestre.</small></fieldset>
      <details id="limits"><summary>Limitações e descontos <span id="discount"></span></summary>
        <div class="grid">${checks(false)}
          <label id="envRow" hidden>Condição do terreno<input id="ambiente" placeholder="Ex. Solo encharcado"></label>
          <label>Requer item extra<select id="raridade"><option value="0">Não exige item</option>
          ${raridades.slice(1).map((n,i)=>'<option value="'+(i+1)+'">'+n+' (−'+(i+1)+' PA)</option>').join("")}</select></label>
          <label id="itemRow" hidden>Item necessário<input id="itemExtra" placeholder="Ex. Poção, pedra ou granada"></label>
          <label>Curto<select id="curto"><option value="">Manter alcance</option><option value="sem">Uma zona a menos (0 PA)</option><option value="desconto">Uma zona a menos (−1 PA)</option></select><small>Combine o desconto com o mestre.</small></label>
          <label>Cansativo<input type="number" min="0" value="0" id="cansativo"><small>Quantos PA você perde no próximo turno? Cada PA perdido reduz o custo em 1.</small></label>
        </div>
      </details>
      <p id="legacy" hidden></p>
      <section class="box" aria-live="polite">
        <strong id="cost"></strong><small id="math"></small><p id="damage"></p><div id="rules"></div><strong id="error"></strong>
      </section>
      <small>Cada ponto ensina dois modificadores, positivos ou negativos. Salvar golpes não gasta pontos nem PA.</small>
      <div class="row"><button id="save" type="submit">Salvar golpe</button><button type="button" id="clear">Novo ataque</button></div>
      <div id="msg" role="status"></div>
    </form>`;
  const el=id=>root.getElementById(id), form=root.querySelector("form");
  const read=k=>{
    const dados=livre && k===key ? structuredClone(combate().golpes) : JSON.parse(localStorage.getItem(k)||"[]");
    if(k===key)for(const x of dados){
      if(x.modificadores?.mirado!==true&&!x.modificadores?.lento)continue;
      if(x.modificadores.mirado===true)x.modificadores.mirado=2;
      const arma=x.armaLocal||base.find(i=>i.id===x.arma);
      if(arma)x.pa=calcularGolpe(arma,x.modo,x.modificadores).custo;
    }
    return dados;
  };
  let lista=[], armas=[], atual=null, dirty=false;
  const say=t=>el("msg").textContent=t;
  const selected=()=>lista.find(x=>x.id===el("mine").value);
  const weapon=()=>armas.find(i=>i.id===el("arma").value);
  function refresh(snapshot=weapon()){
    const select=el("arma");
    armas=[...base];
    try{
      for(const i of read("pi-flash.equipamentos.v1").filter(i=>i.tipo==="arma"))
        armas.push({...i,id:"local:"+i.id});
    }catch{say("Não foi possível ler as armas locais.");}
    if(snapshot?.id.startsWith("local:") && !armas.some(i=>i.id===snapshot.id && JSON.stringify(i)===JSON.stringify(snapshot))){
      armas=armas.filter(i=>i.id!==snapshot.id);
      armas.push(snapshot);
    }
    select.replaceChildren(...armas.map(i=>new Option(i.nome+(i.id.startsWith("local:")?" (local)":""),i.id)));
    select.value=snapshot?.id||"desarmado";
  }
  const nums=["dano","alvos","cansativo"];
  function mods(){
    const m={};
    for(const k of nums)if(+el(k).value)m[k]=+el(k).value;
    for(const [k] of opcoes)if(el(k).checked)m[k]=true;
    if(el("mirado").value)m.mirado=Number(el("mirado").value);
    if(el("curto").value)m.curto=el("curto").value;
    const extras=el("extras").value.split("\n").map(x=>x.trim()).filter(Boolean);
    if(extras.length)m.extras=extras;
    if(m.terreno)m.ambiente=el("ambiente").value.trim();
    if(m.debilitar)m.especializacao=el("especializacao").value;
    if(+el("raridade").value){
      m.raridade=+el("raridade").value;
      m.itemExtra=el("itemExtra").value.trim();
    }
    layout?.limpar(m);
    return m;
  }
  function preview(){
    const a=weapon(), modo=el("modo").value, m=mods();
    const r=calcularGolpe(a,modo,m);
    if(layout?.keys().includes("extras")&&!m.extras)r.erros.push("Descreva o efeito extra em Detalhes.");
    el("envRow").hidden=!m.terreno;
    el("itemRow").hidden=!m.raridade;
    el("specRow").hidden=!m.debilitar;
    for(const group of root.querySelectorAll(".grupo")){
      const count=group.querySelectorAll("input:checked").length;
      group.querySelector("summary span").textContent=count?"("+count+")":"";
    }
    el("weapon").textContent="Dano inicial de "+fmt(a.ataques[modo])+". O dano indicado é por acerto. Aplique armadura a cada golpe e resolva efeitos condicionais e bônus da arma na mesa.";
    el("discount").textContent=r.reducoes?"(−"+r.reducoes+" PA)":"";
    el("math").textContent=r.base+" PA de base + "+r.positivos+" de melhorias − "+r.reducoes+" de descontos"+(r.base+r.positivos-r.reducoes<1?" · mínimo de 1 PA":"");
    el("cost").textContent=(r.custo+" PA"+(m.lento?" · todos os PA restantes":""))+" · "+usados(m).length+" modificadores · 0 mana";
    el("damage").textContent=r.erros.length?"":(r.golpes>1?r.golpes+" golpes de ":"Dano de ")+fmt(r.porGolpe)+" · Alvos "+r.alvos+" · Distância "+({curta:"curta",media:"média",longa:"longa",muito_longa:"muito longa"}[r.alcance]);
    el("rules").textContent=[modo==="pesado"?"Desvantagem no acerto.":modo==="penetrante"?"Ignora armadura.":"",...opcoes.filter(([k])=>m[k]).map(x=>x[0]==="mirado"&&r.mirado?("Some "+r.mirado.dado+" ao acerto."):x[3]),m.cansativo?"Perde "+m.cansativo+" PA no próximo turno.":"",m.raridade?"Exige "+m.itemExtra+" ("+raridades[m.raridade]+").":"",m.ambiente||"",m.especializacao||"",m.armaEspecifica?"Arma exigida — "+a.nome+".":"",...(m.extras||[])].filter(Boolean).join(" ");
    el("error").textContent=r.erros.join(" ");
    if(livre)mostrar();
    if(modoLivre?.render(m,r))r.erros.push("Selecione os modificadores necessários.");
    layout?.render(r,m);
    return r;
  }
  const ok=()=>!dirty||confirm("Descartar as alterações ainda não salvas?");
  function open(x,copy=false){
    if(!ok())return;
    form.reset();atual=copy?null:x;dirty=copy;
    refresh(x?.armaLocal||base.find(i=>i.id===x?.arma)||base[0]);
    const m=x?.modificadores||{};
    el("nome").value=x?x.nome+(copy?" (cópia)":""):"";
    el("descricao").value=x?.descricao||"";
    el("modo").value=x?.modo||"normal";
    for(const k of nums)el(k).value=m[k]||0;
    for(const [k] of opcoes)if(k!=="mirado")el(k).checked=!!m[k];
    el("mirado").value=obterMirado(m.mirado)?.nivel??1;
    el("curto").value=m.curto||"";
    el("extras").value=(m.extras||[]).join("\n");
    el("save").textContent=atual?"Salvar alterações":"Salvar golpe";
    for(const k of ["ambiente","especializacao","itemExtra","raridade"])el(k).value=m[k]||(k==="raridade"?"0":"");
    for(const g of root.querySelectorAll(".grupo"))g.open=!!g.querySelector("input:checked");
    const aviso=el("legacy");
    aviso.hidden=!(x?.pa && !x.versao && (m.rapido||m.area||m.suicida));
    aviso.textContent="Golpe antigo. Golpe Rápido agora dá um ataque pela metade (−1 PA), Varredura custa +2 PA e Suicida −4 PA. Revise antes de salvar. Para dois ataques de dano integral, use Golpe adicional.";
    layout?.reset(m);
    el("limits").open=preview().reducoes>0||!!m.curto;
    say("");el("nome").focus({preventScroll:true});
  }
  form.oninput=e=>{
    if(["model","filtro"].includes(e.target.id))return;
    if(e.target.id!=="busca")dirty=true;
    say("");preview();
  };
  const model=()=>modelos[el("model").selectedIndex];
  let locais=[];
  function filtrar(){
    const ids=livre?combate().aprendidos:[];
    const prev=model(), select=el("model");
    const match=x=>combina(layout?.keys()||[],usados(x.modificadores).map(t=>t[0]),el("filtro").value);
    const oficiais=ataquesEspeciais.filter(x=>(!livre||disponivel(x,ids))&&match(x));
    el("numOficiais").textContent=livre?"· "+oficiais.length+" de "+ataquesEspeciais.length:"";
    modelos=[...oficiais,...locais.filter(x=>disponivel(x,ids)&&match(x))];
    el("quantos").textContent=oficiais.length+" de "+ataquesEspeciais.length+" golpes oficiais"+(livre?" · Conforme a lista":"");
    select.replaceChildren(...modelos.map(x=>new Option(x.nome+(locais.includes(x)?" (construtor)":""),x.id)));
    if(prev&&modelos.includes(prev))select.selectedIndex=modelos.indexOf(prev);
    select.disabled=!modelos.length;
    if(!modelos.length)select.add(new Option("Nenhum golpe disponível",""));
    mostrar();
  }
  function mostrar(){
    const x=model(),btn=el("direto");
    el("use").hidden=!x;
    btn.hidden=!livre||!x||locais.includes(x);
    if(!x){
      el("about").textContent="Nenhum golpe compatível. Ajuste o filtro ou a seleção.";
      return;
    }
    const a=x.armaLocal||base.find(i=>i.id===x.arma);
    if(!a){btn.hidden=true;el("about").textContent="Arma indisponível.";return;}
    const r=calcularGolpe(a,x.modo,x.modificadores);
    el("about").textContent=a.nome+" · "+x.modo+" · "+r.custo+" PA · Dano "+(r.golpes>1?r.golpes+" × ":"")+fmt(r.porGolpe)+" · "+usados(x.modificadores).map(t=>t[0]==="mirado"&&r.mirado?r.mirado.nome+" (+"+r.mirado.dado+" no acerto)":t[1]).join(", ")+". "+x.descricao;
    if(btn.hidden)return;
    const falta=!disponivel(x,combate().aprendidos);
    const custo=custoExecucao(r,x.modificadores);
    btn.disabled=falta||atualPA()<custo||!!r.erros.length;
    btn.textContent=falta?"Selecione os modificadores":atualPA()<custo?"PA insuficientes · "+custo+" PA":"Usar golpe · "+custo+" PA";
  }
  el("model").onchange=()=>{el("retorno").textContent="";mostrar();};
  el("direto").onclick=()=>{
    const x=model();
    if(!x||!ataquesEspeciais.includes(x)||!disponivel(x,combate().aprendidos))return;
    const r=calcularGolpe(base.find(i=>i.id===x.arma),x.modo,x.modificadores);
    const gasto=gastar(r,x.modificadores);
    if(!gasto){mostrar();return;}
    preview();mostrar();
    el("retorno").textContent=x.nome+" · "+gasto+" PA gastos. Restam "+atualPA()+" PA. Resolva acertos e efeitos na mesa.";
  };
  el("use").onclick=()=>open(model(),true);
  el("edit").onclick=()=>open(selected());
  el("dup").onclick=()=>open(selected(),true);
  el("clear").onclick=()=>open(null);
  const rows=()=>[{file:"ataquesEspeciais",data:selected()}];
  el("mine").onchange=()=>{
    el("tools").hidden=!selected();
    el("code").textContent=selected()?trecho(rows()):"";
    el("notice").textContent="";
  };
  function library(id){
    const select=el("mine");
    select.replaceChildren(...lista.map(x=>new Option(x.nome+" · "+(x.pa+" PA"+(x.modificadores.lento?" · todos os PA restantes":"")),x.id)));
    if(!lista.length)select.add(new Option("Nenhum ataque salvo",""));
    if(id)select.value=id;
    select.onchange();
  }
  function persist(remove){
    const old=remove?selected():atual;
    try{
      const list=read(key);
      if(old && JSON.stringify(list.find(i=>i.id===old.id))!==JSON.stringify(old))return say("O ataque mudou em outra aba. Recarregue a página.");
      let x;
      if(remove){
        if(!confirm("Excluir “"+old.nome+"” deste navegador?"))return;
        list.splice(list.findIndex(i=>i.id===old.id),1);
      }else{
        const r=preview(), nome=el("nome").value.trim();
        if(!nome)return say("Informe o nome.");
        if(r.erros.length)return say("Revise os modificadores acima.");
        const others=[...ataquesEspeciais,...list.filter(i=>i.id!==old?.id)];
        if(others.some(i=>i.nome.localeCompare(nome,"pt-BR",{sensitivity:"accent"})===0))return say("Já existe um ataque com esse nome.");
        let id=old?.id||slug(nome);
        for(let n=2;!old && others.some(i=>i.id===id);n++)id=slug(nome)+"-"+n;
        const a=weapon();
        x={id,nome,versao:4,descricao:el("descricao").value.trim(),vantagemId:"golpe-especial",requisitos:usados(mods()).map(([k])=>k),pa:r.custo,mana:0,arma:a.id,...(a.id.startsWith("local:")?{armaLocal:a}:{}),modo:el("modo").value,modificadores:mods()};
        if(old)list[list.findIndex(i=>i.id===id)]=x;
        else list.push(x);
      }
      if(livre){combate().golpes=structuredClone(list);atualizarTudo();}
      else localStorage.setItem(key,JSON.stringify(list));
      lista=list;library(x?.id);
      if(!remove||atual?.id===old.id){dirty=false;open(x||null);}
      say(remove?"Ataque excluído.":livre?"Golpe salvo na ficha.":"Ataque salvo neste navegador.");
    }catch{say("Não foi possível atualizar os ataques neste navegador.");}
  }
  form.onsubmit=e=>{e.preventDefault();persist(false);};
  el("del").onclick=()=>persist(true);
  el("js").onclick=()=>baixar(selected().id+".js",modulo(rows()));
  el("txt").onclick=()=>baixar(selected().id+".txt",trecho(rows()));
  el("copy").onclick=async()=>{
    try{await navigator.clipboard.writeText(trecho(rows()));el("notice").textContent="Código copiado.";}
    catch{el("source").open=true;el("notice").textContent="Copie o código abaixo.";}
  };
  const update=()=>{refresh();preview();};
  if(livre){
    modoLivre=preparar(root,update);
    const dialog=host.closest("dialog");
    let primeiraAbertura=true;
    document.getElementById("abrirCombate").onclick=()=>{
      if(primeiraAbertura){layout.reset({});primeiraAbertura=false;}
      lista=read(key);library(el("mine").value);
      locais=[];
      try{locais=JSON.parse(localStorage.getItem(key)||"[]");}catch{}
      update();dialog.showModal();
    };
    document.addEventListener("arc-reload",()=>{
      dirty=false;lista=read(key);library();open(null);
    });
  }else host.closest("details").addEventListener("toggle",update);
  window.addEventListener("equipamentos-alterados",update);
  window.addEventListener("storage",update);
  try{lista=read(key);}catch{say("Não foi possível ler os ataques locais.");}
  layout=organizar(root,livre,()=>{dirty=true;say("");preview();},filtrar);
  library();layout.reset({});update();
}
const host=document.getElementById("editorAtaques");
if(host)iniciar(host);
const arena=document.getElementById("arenaLivre");
if(arena)iniciar(arena,true);
