import { organizar, combina } from "./attack-layout.js?v=protecao1";
import { possuiArma, preparar, combate, usados, disponivel, gastar, custoExecucao } from "./free-combat.js?v=protecao1";
import { atualPA, totalPA, getAtributo, nivelFrenesi, exaustao } from "./calculations.js";
import { atualizarTudo } from "./ui.js";
import { itens } from "./data/itens.js?v=controle1";
import { ataquesEspeciais, opcoes, grupos, raridades, calcularGolpe as calcularBase, niveisMirado, obterMirado } from "./data/ataques-especiais.js?v=protecao1";
import { slug, trecho, modulo, baixar } from "./trait-export.js?v=tamanho69";


const key="pi-flash.ataques.v1";
const base=[{id:"desarmado",nome:"Desarmado",alcance:"curta",ataques:{normal:0.5,penetrante:0.5,pesado:1}},...itens.filter(i=>i.tipo==="arma")];
const fmt=n=>n.toLocaleString("pt-BR");
const sinal=n=>(n>0?"+":"")+n;
const linhas=lista=>lista.map(([id,nome,n,ajuda])=>
  id==="exaustivo" ? '<label>Nível de Exaustivo<select id="exaustivo"><option value="1">I · +½ dos PA máximos · 1 turno sem ações</option><option value="2">II · +100% dos PA máximos · 2 turnos sem ações</option></select></label>' :
  id==="atordoar" ? '<label>Níveis de Atordoar<select id="atordoar"><option value="1">I · −1 PA por turno (+2 PA)</option><option value="2">II · −2 PA por turno (+4 PA)</option><option value="3">III · −3 PA por turno (+6 PA)</option></select></label>' :
  id==="mirado" ? `<label>Nível de Mirado<select id="mirado">${niveisMirado.map(x=>`<option value="${x.nivel}">${x.nome} · +${x.dado} no acerto · +${x.pa} PA</option>`).join("")}</select></label>` :
  `<label class="check"><input type="checkbox" id="${id}"><span>${nome} (${sinal(n)} PA)<small>${ajuda}</small></span></label>`).join("");
const checks=positivo=>Object.entries(grupos).filter(([,v])=>(v[0][2]>0)===positivo)
  .map(([grupo,v])=>`<details class="grupo"><summary>${grupo} <span></span></summary><div class="grid">${linhas(v)}</div></details>`).join("");
function iniciar(host,livre=false){
  function calcularGolpe(arma,modo,m){
    const bloqueado=livre && m.armaEspecifica && !possuiArma(arma.id);
    const r=calcularBase(arma,modo,bloqueado?{...m,armaEspecifica:false}:m,totalPA(),getAtributo("forca"),nivelFrenesi());
    if(bloqueado)r.erros.push("Aprenda Arma específica para esta arma ou desmarque o modificador para usar o custo normal.");
    return r;
  }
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
      #salvos{overflow-wrap:anywhere}
      #salvos .abas{display:flex;gap:.35rem;margin:.75rem 0 .5rem}
      #salvos .abas button{flex:1}
      #salvos button[aria-pressed=true]{background:var(--tom);color:var(--cobre);border-color:var(--cobre);font-weight:bold}
      #listaSalvos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(215px,100%),1fr));max-height:32dvh;overflow:auto;gap:.35rem}
      #listaSalvos button{display:flex;justify-content:space-between;align-items:center;text-align:left;gap:.4rem}
      #listaSalvos b{white-space:nowrap;color:var(--musgo)}
      #listaSalvos small{margin:0}
      #fichaGolpe{border-top:1px solid var(--linha);margin-top:.65rem;padding-top:.65rem}
      #fichaGolpe p{margin:.35rem 0;white-space:pre-line}
      #fichaGolpe .row button{font-size:.92rem}
    </style>
    <details hidden><summary>Modelos</summary>
      <label>Golpe especial<select id="model"></select></label><p id="about"></p>
      <button id="direto" hidden></button> <button id="use">Usar como modelo</button>
      <small id="retorno" role="status"></small>
    </details>
    <details id="salvos"><summary>Golpes Salvos</summary>
      <div class="abas">
        <button id="oficiais" aria-pressed="true">Golpes Oficiais</button>
        <button id="pessoais" aria-pressed="false">Meus Golpes</button>
      </div>
      <input id="buscarGolpe" type="search" aria-label="Buscar golpe" placeholder="Buscar por nome, arma ou modificador">
      <small role="status" id="contagem"></small>
      <div id="listaSalvos"></div>
      <div id="fichaGolpe" hidden>
        <strong id="tituloGolpe"></strong>
        <p id="detalheGolpe"></p>
        <div class="row"><button id="executar" hidden></button><button id="modeloSalvo">Usar como modelo</button></div>
        <small id="resultadoSalvo" role="status"></small>
      </div>
      <div id="tools" hidden>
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
    const dados=livre && k===key ? structuredClone(combate().golpes) : JSON.parse(localStorage.getItem("experimental:anatomia:" + k)||"[]");
    if(k===key)for(const x of dados){
      if(!x.modificadores)continue;
      if(x.modificadores.mirado===true)x.modificadores.mirado=2;
      const arma=x.armaLocal||base.find(i=>i.id===x.arma);
      if(arma)x.pa=calcularGolpe(arma,x.modo,x.modificadores).custo;
    }
    return dados;
  };
  let lista=[], armas=[], atual=null, dirty=false;
  const say=t=>el("msg").textContent=t;
  let pessoal=false, entrada=null;
  const selected=()=>entrada?.proprio?entrada.x:null;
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
    if(el("exaustivo").value)m.exaustivo=Number(el("exaustivo").value);
    if(el("atordoar").value)m.atordoar=Number(el("atordoar").value);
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
    el("weapon").textContent=r.soReserva?"Reserva sem ataque.":m.rapido&&!r.erros.length?"Golpe Rápido · 1 ataque por execução. Repita se tiver PA e cumprir os requisitos. Dano · "+fmt(r.porGolpe*2)+" ÷ 2 = "+fmt(r.porGolpe)+" de dano antes de crítico e armadura. Desconto de até 2 PA já aplicado (mínimo 1 PA).":"Dano inicial de "+fmt(r.inicial)+" com Força. Frenesi +"+r.frenesi+" antes da divisão. O dano indicado vale para o próximo golpe. Aplique armadura a cada golpe e resolva efeitos condicionais e bônus da arma na mesa.";
    el("discount").textContent=r.reducoes?"(−"+r.reducoes+" PA)":"";
    el("math").textContent=(m.lento?"Lento −"+r.descontoLento+" PA ("+totalPA()+" máximos), −1 no acerto · ":"")+r.base+" PA de base + "+r.positivos+" de melhorias − "+r.reducoes+" de descontos"+(r.exaustivo?" − "+r.bonusExaustivo+" PA cobertos por Exaustivo · perde o saldo e mais "+r.exaustivo+" turno(s)":"")+(r.base+r.positivos-r.reducoes-r.bonusExaustivo<1?" · mínimo de 1 PA":"");
    el("cost").textContent=(r.custo+" PA"+(m.lento||r.exaustivo?" · todos os PA restantes":""))+" · "+usados(m).length+" modificadores · 0 mana";
    el("damage").textContent=r.erros.length?"":r.soReserva?"Reserva sem ataque":(r.golpes>1?r.golpes+" golpes · próximo ":"Dano de ")+fmt(r.porGolpe)+" · Alvos "+r.alvos+" · Distância "+({curta:"curta",media:"média",longa:"longa",muito_longa:"muito longa"}[r.alcance]);
    el("rules").textContent=[modo==="pesado"?"Desvantagem no acerto.":modo==="penetrante"?"Ignora armadura.":"",...opcoes.filter(([k])=>m[k]).map(x=>x[0]==="mirado"&&r.mirado?("Some "+r.mirado.dado+" ao acerto."):x[3]),m.cansativo?"Perde "+m.cansativo+" PA no próximo turno.":"",m.raridade?"Exige "+m.itemExtra+" ("+raridades[m.raridade]+").":"",m.ambiente||"",m.especializacao||"",m.armaEspecifica?"Arma exigida — "+a.nome+".":"",...(m.extras||[])].filter(Boolean).join(" ");
    el("error").textContent=r.erros.join(" ");
    if(modoLivre?.render(m,r))r.erros.push("Selecione os modificadores necessários.");
    layout?.render(r,m);
    if(el("salvos").open)detalhar();
    return r;
  }
  const ok=()=>!dirty||confirm("Descartar as alterações ainda não salvas?");
  function open(x,copy=false){
    if(!ok())return;
    el("salvos").open=false;
    form.reset();atual=copy?null:x;dirty=copy;
    refresh(x?.armaLocal||base.find(i=>i.id===x?.arma)||base[0]);
    const m=x?.modificadores||{};
    el("nome").value=x?x.nome+(copy?" (cópia)":""):"";
    el("descricao").value=x?.descricao||"";
    el("modo").value=x?.modo||"normal";
    for(const k of nums)el(k).value=m[k]||0;
    for(const [k] of opcoes)if(k!=="mirado"&&k!=="atordoar"&&k!=="exaustivo")el(k).checked=!!m[k];
    el("exaustivo").value=Number(m.exaustivo||1);
    el("atordoar").value=Number(m.atordoar||1);
    el("mirado").value=obterMirado(m.mirado)?.nivel??1;
    el("curto").value=m.curto||"";
    el("extras").value=(m.extras||[]).join("\n");
    el("save").textContent=atual?"Salvar alterações":"Salvar golpe";
    for(const k of ["ambiente","especializacao","itemExtra","raridade"])el(k).value=m[k]||(k==="raridade"?"0":"");
    for(const g of root.querySelectorAll(".grupo"))g.open=!!g.querySelector("input:checked");
    const aviso=el("legacy");
    aviso.hidden=!(x?.pa && !x.versao && (m.rapido||m.area||m.suicida));
    aviso.textContent="Golpe antigo. Golpe Rápido reduz o custo em 2 PA (mínimo 1 PA). Role um ataque por execução e divida o dano por 2 antes do crítico e da armadura. Varredura custa +2 PA e Suicida −4 PA. Revise antes de salvar. Para dois ataques de dano integral, use Golpe adicional.";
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
    const filtro=el("filtro").value;
    const chaves=layout?.keys()||[];
    const match=x=>filtro==="todos"||((!livre||disponivel(x,ids))&&combina(chaves,usados(x.modificadores).map(t=>t[0]),filtro));
    const oficiais=ataquesEspeciais.filter(match);
    const ficha=livre?lista:combate().golpes||[];
    const construtor=livre?locais:lista;
    modelos=[...oficiais,...construtor.filter(match),...ficha.filter(match)];
    el("quantos").textContent=oficiais.length+" de "+ataquesEspeciais.length+" golpes oficiais"+(modelos.length>oficiais.length?" · "+(modelos.length-oficiais.length)+" pessoais":"");
    select.replaceChildren(...modelos.map(x=>new Option(x.nome+(construtor.includes(x)?" (construtor)":ficha.includes(x)?" (ficha)":""),x.id)));
    if(prev&&modelos.includes(prev))select.selectedIndex=modelos.indexOf(prev);
    else el("retorno").textContent="";
    select.disabled=!modelos.length;
    if(!modelos.length)select.add(new Option("Nenhum golpe disponível",""));
    mostrar();
  }
  function info(x){
    const arma=x.armaLocal||base.find(i=>i.id===x.arma);
    if(!arma)return {texto:"Arma indisponível."};
    const m=x.modificadores,r=calcularGolpe(arma,x.modo,m);
    const mods=usados(m).map(([k,n])=>k==="mirado"&&r.mirado?r.mirado.nome+" (+"+r.mirado.dado+" no acerto)":n+(typeof m[k]==="number"?" "+m[k]:""));
    const texto=[arma.nome,x.modo,r.custo+" PA"+(r.exaustivo?" · perde o saldo e mais "+r.exaustivo+" turno(s)":"")+(m.lento?" mín. · −1 no acerto":""),
      r.soReserva?"Reserva sem ataque":(m.execucao?"Dano antes de AR e Execução ":"Dano ")+(r.golpes>1?r.golpes+" golpes · próximo ":"")+fmt(r.porGolpe),mods.join(", ")].join(" · ");
    return {r,texto:[texto,x.descricao,...r.erros].filter(Boolean).join("\n")};
  }
  function descrever(x,btn,area){
    const {r,texto}=info(x);
    const faltam=livre?usados(x.modificadores).filter(([k])=>!combate().aprendidos.includes(k)).map(t=>t[1]):[];
    const aviso=faltam.length?"Falta aprender — "+faltam.join(", "):"";
    area.textContent=texto+(aviso?"\n"+aviso:"");
    btn.hidden=!livre||!r||!ataquesEspeciais.includes(x);
    if(btn.hidden)return;
    const custo=custoExecucao(r,x.modificadores);
    btn.disabled=!!aviso||atualPA()<custo||!!r.erros.length;
    btn.textContent=aviso?"Faltam modificadores":atualPA()<custo?"PA insuficientes · "+custo+" PA":(x.modificadores.contra||x.modificadores.interceptacao||r.soReserva?"Reservar · ":"Usar golpe · ")+custo+" PA";
  }
  function mostrar(){
    const x=model();
    el("use").hidden=!x;
    if(x)descrever(x,el("direto"),el("about"));
    else{
      el("direto").hidden=true;
      el("about").textContent="Nenhum golpe compatível. Escolha Todos os golpes para ver o catálogo.";
    }
  }
  el("model").onchange=()=>{el("retorno").textContent="";mostrar();};
  function executar(x,retorno){
    if(!x||!ataquesEspeciais.includes(x)||!disponivel(x,combate().aprendidos))return;
    const r=calcularGolpe(base.find(i=>i.id===x.arma),x.modo,x.modificadores);
    const gasto=gastar(r,x.modificadores,x.arma);
    if(!gasto){mostrar();if(entrada)detalhar();return;}
    preview();
    retorno.textContent=x.nome+" · "+gasto+" PA gastos. Restam "+atualPA()+" PA."+(x.modificadores.interceptacao?" Interceptação reservada.":" Resolva acertos e efeitos na mesa.");
  };
  el("direto").onclick=()=>executar(model(),el("retorno"));
  el("executar").onclick=()=>executar(entrada?.x,el("resultadoSalvo"));
  el("modeloSalvo").onclick=()=>open(entrada.x,true);
  el("use").onclick=()=>open(model(),true);
  el("edit").onclick=()=>open(selected());
  el("dup").onclick=()=>open(selected(),true);
  el("clear").onclick=()=>open(null);
  const rows=()=>[{file:"ataquesEspeciais",data:selected()}];
  function detalhar(){
    el("fichaGolpe").hidden=!entrada;
    el("tools").hidden=!selected();
    el("source").open=false;
    el("code").textContent=selected()?trecho(rows()):"";
    el("notice").textContent=el("resultadoSalvo").textContent="";
    if(!entrada)return;
    el("tituloGolpe").textContent=entrada.x.nome;
    el("modeloSalvo").hidden=!!selected();
    descrever(entrada.x,el("executar"),el("detalheGolpe"));
  }
  const normalizar=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function library(id){
    const painel=el("listaSalvos"), termo=normalizar(el("buscarGolpe").value.trim());
    const origem=livre?"Ficha":"Construtor";
    const itens=pessoal?[
      ...lista.map(x=>({x,proprio:true,origem})),
      ...(livre?locais:combate().golpes||[]).map(x=>({x,origem:livre?"Construtor":"Ficha"}))
    ]:ataquesEspeciais.map(x=>({x}));
    const visiveis=itens.filter(({x})=>!termo||normalizar(x.nome+" "+info(x).texto).includes(termo))
      .sort((a,b)=>a.x.nome.localeCompare(b.x.nome,"pt-BR"));
    el("contagem").textContent=visiveis.length?visiveis.length+" de "+itens.length+" golpes":itens.length?"Nenhum resultado.":"Você ainda não salvou golpes.";
    entrada=visiveis.find(e=>id?e.proprio&&e.x.id===id:e.x.id===entrada?.x.id&&e.origem===entrada?.origem)||visiveis[0];
    painel.replaceChildren(...visiveis.map(e=>{
      const btn=document.createElement("button"), nome=document.createElement("span"), custo=document.createElement("b");
      nome.textContent=e.x.nome;
      if(e.origem){
        const fonte=document.createElement("small");
        fonte.textContent=e.origem;
        nome.append(fonte);
      }
      const {r}=info(e.x);
      custo.textContent=r?r.custo+" PA"+(e.x.modificadores.lento?" mín.":""):"—";
      btn.append(nome,custo);
      btn.setAttribute("aria-pressed",e===entrada);
      btn.onclick=()=>{
        painel.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed",false);
        btn.setAttribute("aria-pressed",true);
        entrada=e;detalhar();
      };
      return btn;
    }));
    painel.scrollTop=0;
    detalhar();
  }
  function abaSalvos(meus){
    pessoal=meus;
    el("oficiais").setAttribute("aria-pressed",!meus);
    el("pessoais").setAttribute("aria-pressed",meus);
    el("buscarGolpe").value="";
    try{
      lista=read(key);
      if(livre)locais=JSON.parse(localStorage.getItem("experimental:anatomia:" + key)||"[]");
    }catch{say("Não foi possível atualizar todos os golpes pessoais.");}
    library();
  }
  el("salvos").ontoggle=()=>{if(el("salvos").open)abaSalvos(pessoal);};
  el("oficiais").onclick=()=>abaSalvos(false);
  el("pessoais").onclick=()=>abaSalvos(true);
  el("buscarGolpe").oninput=()=>library();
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
      else localStorage.setItem("experimental:anatomia:" + key,JSON.stringify(list));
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
  let anterior;
  document.addEventListener("arc-update",()=>{
    const atual=[totalPA(),atualPA(),getAtributo("forca"),nivelFrenesi(),exaustao()].join("/");
    if(atual!==anterior){anterior=atual;preview();}
  });
  if(livre){
    modoLivre=preparar(root,update);
    const dialog=host.closest("dialog");
    let primeiraAbertura=true;
    document.getElementById("abrirCombate").onclick=()=>{
      if(primeiraAbertura){layout.reset({});primeiraAbertura=false;}
      lista=read(key);
      locais=[];
      try{locais=JSON.parse(localStorage.getItem("experimental:anatomia:" + key)||"[]");}catch{}
      if(el("salvos").open)library();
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
  layout.reset({});update();
}
const host=document.getElementById("editorAtaques");
if(host)iniciar(host);
const arena=document.getElementById("arenaLivre");
if(arena)iniciar(arena,true);
