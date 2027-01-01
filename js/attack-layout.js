import { grupos } from "./data/ataques-especiais.js?v=protecao1";
import { comprarArma, possuiArma, escolhas, vagas, especiais, combate, selecionar } from "./free-combat.js?v=protecao1";

export function combina(chaves,requisitos,filtro){
  if(!chaves.length||filtro==="todos")return true;
  const inclui=chaves.every(k=>requisitos.includes(k));
  if(filtro==="igual")return inclui&&chaves.length===requisitos.length;
  if(filtro==="inclui")return inclui;
  if(filtro==="parte")return requisitos.every(k=>chaves.includes(k));
  return chaves.some(k=>requisitos.includes(k));
}

export function organizar(root,livre,alterar,filtrar){
  const el=id=>root.getElementById(id), form=root.querySelector("form");
  const painel=document.createElement("div");
  painel.innerHTML=`
<style>
:host{--cobre:#934421;--musgo:#206753;--linha:color-mix(in srgb,currentColor 19%,transparent);--tom:color-mix(in srgb,var(--cobre) 9%,var(--cor-ficha));font-size:15px}
:host-context(.dark){--cobre:#ffb182;--musgo:#82ddc1}
form#mesa{display:block;margin:0}
#mesa button,#mesa select,#mesa input,#mesa textarea{border-color:var(--linha);border-radius:8px}
button:hover{border-color:var(--cobre)!important}
#mesa button:disabled{opacity:.55;cursor:default}
#mesa .dupla{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.18fr);gap:14px}
#mesa .painel,#mesa footer{border:1px solid var(--linha);border-radius:14px;padding:14px}
#mesa .painel{height:clamp(305px,46dvh,610px);overflow:auto;overscroll-behavior:contain}
#mesa h3{font-size:1rem;margin:0 0 .65rem}
#mesa .bloco{padding:0;border:0;border-bottom:1px solid var(--linha);border-radius:0;margin:0}
#mesa .bloco summary{padding:.7rem .15rem;margin:0;font-size:.94rem}
#mesa .pick{display:flex;justify-content:space-between;text-align:left;border:1px solid transparent;width:100%;gap:5px;padding:.48rem}
#mesa .pick b{white-space:nowrap}
#mesa .pick[aria-pressed=true],#mesa .tabs button[aria-pressed=true]{background:var(--tom);color:var(--cobre);font-weight:700}
#mesa .pick[aria-pressed=true] span:before{content:"✓ "}
.mais{color:var(--cobre)} .menos{color:var(--musgo)}
#mesa .tabs{display:flex;gap:4px;background:color-mix(in srgb,currentColor 5%,transparent);padding:4px;border-radius:10px}
#mesa .tabs button{flex:1;border:0;background:none;font-size:.93rem}
#mesa article{margin-top:10px;padding:10px;border:1px solid var(--linha);border-radius:10px}
#mesa .top{display:flex;align-items:center;justify-content:space-between;gap:.45rem}
#mesa article label{margin:0;flex:1}
#mesa input[type=checkbox]{accent-color:var(--cobre)}
#mesa article button{padding:.25rem .65rem}
#mesa .aviso{margin:1rem 0;font-size:.93rem;opacity:.82}
#mesa footer{position:static;display:block;margin:12px 0 0;background:var(--tom)}
#mesa .stats{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#mesa .stats b{background:var(--cor-ficha);padding:.38rem .65rem;border-radius:7px;border:1px solid var(--linha)}
#mesa #save,#mesa #usarPA,#mesa #direto{background:#873e20;color:#fff}
#mesa #usarPA,#mesa #direto{background:#205f51}
#mesa #error{color:var(--cobre);display:block}
#mesa .setup{display:grid;grid-template-columns:minmax(0,1.35fr) auto minmax(0,1fr);gap:.6rem;margin:.5rem 0}
#mesa #nomes{display:flex;flex-wrap:wrap;gap:4px}
#mesa #nomes span{font-size:.85rem;border-radius:6px;border:1px solid var(--linha);padding:2px 7px}
#mesa #resultados{padding-top:.6rem}
#mesa .row{align-items:center}
#mesa #nome{flex:1 1 155px;width:auto}
#mesa #anotacao{margin:5px 0;padding:0;border:0;font-size:.92rem}
#mesa #anotacao summary{font-weight:400}
#mesa #msg{font-weight:bold}
#mesa #math,#mesa #necessarios{font-size:.83rem}
#mesa #busca{margin-bottom:6px}
#mesa #investimento{font-size:.9rem;color:var(--musgo);margin-bottom:.5rem}
#mesa .setup label{margin:0;font-size:.9rem}
#mesa #dmg{white-space:nowrap;align-self:end;padding:.5rem}
@media(max-width:680px){
#mesa .setup{grid-template-columns:minmax(0,1fr) auto}
#mesa .setup label:last-child{grid-column:1/-1}
#mesa .dupla{grid-template-columns:1fr;gap:8px}
#mesa .painel{height:auto;max-height:42dvh;overscroll-behavior:auto;padding:10px}
#mesa .painel:first-child{max-height:32dvh}
#mesa footer{padding:10px}
#mesa .tabs button{padding:.5rem .18rem}
#mesa .stats{gap:4px;font-size:.87rem}
}
</style>
<div class="dupla">
  <section class="painel"><h3>Lista de Modificadores</h3>
    <strong id="investimento" aria-live="polite"></strong>
    <input id="busca" type="search" placeholder="Buscar modificador" aria-label="Buscar modificador">
    <div id="grupos"></div><small id="vazio" class="aviso"></small>
  </section>
  <section class="painel" id="lado">
    <div class="tabs"><button type="button" id="det">Detalhes</button><button type="button" id="comp">Golpes compatíveis</button></div>
    <div id="cartoes"><p id="dica" class="aviso">Selecione um modificador na lista para ver o efeito e ajustar o golpe.</p></div>
    <div id="resultados" hidden>
      <label>Comparar modificadores<select id="filtro">
        <option value="inclui">Inclui todos os selecionados</option>
        <option value="igual">Igual aos selecionados</option>
        <option value="algum">Pelo menos um em comum</option>
        <option value="parte">Usa só os selecionados ou parte deles</option>
        <option value="todos">Todos os golpes</option>
      </select></label>
      <small id="quantos"></small>
    </div>
  </section>
</div>
<footer>
  <div class="stats"><strong>Resumo</strong><b class="mais" id="valor"></b><b id="alc"></b></div>
  <div class="setup"><b class="menos" id="dmg"></b></div>
  <div id="nomes"></div><div id="avisos"></div>
  <details id="anotacao"><summary>Descrição e regras do golpe</summary></details>
  <div class="row" id="acoes"></div>
</footer>`;
  const get=id=>painel.querySelector("#"+id);
  const model=el("model").closest("details");
  for(const id of ["model","about","direto","use","retorno"]){
    const node=el(id);
    if(node.tagName==="BUTTON")node.type="button";
    get("resultados").append(id==="model"?node.parentElement:node);
  }
  model.hidden=true;
  const setup=painel.querySelector(".setup");
  setup.prepend(el("arma").parentElement);
  setup.append(el("modo").parentElement);
  const actions=get("acoes");
  el("nome").setAttribute("aria-label","Nome do golpe");
  el("nome").placeholder="Nome para salvar";
  actions.append(el("nome"),el("save"));
  if(livre)actions.append(el("usarPA"));
  actions.append(el("clear"));
  get("anotacao").append(el("descricao").parentElement,el("weapon"),el("rules"));
  get("avisos").append(el("math"),el("legacy"),el("error"));
  if(livre)get("avisos").append(el("necessarios"));
  painel.querySelector("footer").append(el("msg"));
  const registros=new Map(), cards=get("cartoes"), blocos=[];
  const categorias=Object.entries(grupos).map(([nome,lista])=>[nome,[...lista]]);
  for(const [i,grupo] of [0,5,3,6,9,6].entries())categorias[grupo][1].unshift(especiais[i]);
  const normal=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function aba(comp){
    el("cartoes").hidden=comp;el("resultados").hidden=!comp;
    el("det").setAttribute("aria-pressed",!comp);el("comp").setAttribute("aria-pressed",comp);
    el("lado").scrollTop=0;
  }
  for(const [titulo,lista] of categorias){
    const d=document.createElement("details");
    d.className="bloco";d.innerHTML="<summary>"+titulo+" <span></span></summary>";
    get("grupos").append(d);blocos.push(d);
    for(const [k,n,c,desc] of lista){
      const input=el(k), check=input.type==="checkbox", label=input.closest("label");
      const btn=document.createElement("button");
      btn.type="button";btn.className="pick";
      const custo=({exaustivo:"+50% ou +100%",lento:"−½ máx.",atordoar:"+2 / nível",mirado:"+2 a +4",curto:"0 / −1",raridade:"−1 a −4",dano:"+1 / nível",alvos:"+1 / alvo",extras:"+1 / efeito",cansativo:"−1 / ação"})[k]||((c>0?"+":"")+c);
      btn.innerHTML='<span>'+n+'</span><b class="'+(c>0?"mais":"menos")+'">'+custo+' PA</b>';
      d.append(btn);
      const card=document.createElement("article");
      card.innerHTML='<div class="top"><label><input type="checkbox" checked> '+n+'</label><button type="button" aria-label="Remover '+n+'">×</button></div><small>'+desc+'</small>';
      const enabled=card.querySelector("input");
      if(!check)card.append(label);
      const extra={raridade:"itemRow",terreno:"envRow",debilitar:"specRow"}[k];
      if(extra)card.append(el(extra));
      cards.append(card);
      const row={k,n,btn,card,enabled,input,check,chosen:false};
      registros.set(k,row);
      function configurar(on){
        row.chosen=on;
        if(check)input.checked=on;
        else input.value=on?({curto:"desconto",extras:""}[k]??1):({curto:"",extras:""}[k]??0);
      }
      const vinculada=livre&&k==="armaEspecifica";
      function comprar(){
        const arma=el("arma"), id=arma.value, nome=arma.selectedOptions[0]?.textContent;
        if(!id||id==="desarmado"){alert("Selecione uma arma antes de aprender Arma específica.");return false;}
        if(possuiArma(id))return true;
        if(!confirm("Aprender Arma específica para "+nome+"? A escolha é fixa e ocupa uma vaga na ficha."))return false;
        return comprarArma(id,nome);
      }
      function toggle(on){
        if(vinculada){
          if(!on){enabled.checked=!enabled.checked;alterar();return;}
          if(!comprar())return;
        }
        if(livre&&!vinculada)selecionar(k,on);
        if(!row.chosen||!on)configurar(on);
        enabled.checked=true;
        if(on){cards.insertBefore(card,cards.firstChild);aba(false);}
        alterar();
        if(on&&!check)input.focus({preventScroll:true});
      }
      row.configurar=configurar;
      btn.onclick=()=>toggle(livre?!combate().aprendidos.includes(k):!row.chosen);
      if(livre){
        enabled.setAttribute("aria-label","Usar "+n+" neste golpe");
        card.querySelector("button").title="Remover da lista de modificadores da ficha";
      }
      if(vinculada){
        const add=card.querySelector("button");
        add.textContent="Aprender arma selecionada";
        add.title="Cada tipo adicional ocupa outra vaga";
        add.setAttribute("aria-label",add.textContent);
        add.onclick=()=>toggle(true);
        btn.onclick=()=>toggle(true);
      }else card.querySelector("button").onclick=()=>toggle(false);
    }
  }
  for(const x of [...form.children])x.hidden=true;
  form.id="mesa";form.append(painel);
  el("det").onclick=()=>aba(false);el("comp").onclick=()=>aba(true);aba(false);
  const keys=()=>[...registros.values()].filter(x=>x.chosen&&x.enabled.checked).map(x=>x.k);
  function render(r,m){
    const filtro=normal(el("busca").value.trim()), c=livre?combate():null;
    const ids=livre?c.aprendidos:[...registros.values()].filter(x=>x.chosen).map(x=>x.k);
    const n=livre?vagas():ids.length, pontos=Math.ceil(n/2);
    el("investimento").textContent=n+(n===1?" selecionado":" selecionados")+" · "+pontos+(pontos===1?" ponto":" pontos");
    for(const x of registros.values()){
      if(livre&&x.k==="armaEspecifica"){
        x.card.querySelector("small").textContent="Escolhas fixas: "+(escolhas().map(a=>a.nome).join(", ")||"selecione uma arma para concluir a compra antiga")+". Desmarque para atacar sem desconto. Cada novo tipo ocupa uma vaga.";
      }
      x.btn.hidden=!normal(x.n).includes(filtro);
      x.btn.setAttribute("aria-pressed",ids.includes(x.k));
      x.card.hidden=!x.chosen;
      for(const field of x.card.querySelectorAll("input,select,textarea"))if(field!==x.enabled)field.disabled=!x.enabled.checked||!x.chosen;
    }
    for(const d of blocos){
      d.hidden=!d.querySelector("button:not([hidden])");
      const n=d.querySelectorAll('[aria-pressed="true"]').length;
      d.querySelector("span").textContent=n?"· "+n:"";
      if(filtro&&!d.hidden)d.open=true;
    }
    el("vazio").textContent=blocos.every(d=>d.hidden)?"Nenhum resultado.":"";
    el("dica").hidden=[...registros.values()].some(x=>x.chosen);
    el("valor").textContent=(m.lento||r.exaustivo)?r.custo+" PA mín. · todos os PA restantes":r.custo+" PA";
    el("dmg").textContent=r.soReserva?"Reserva sem ataque":(m.execucao?"Antes de AR e Execução ":"Dano ")+(r.golpes>1?r.golpes+" golpes · próximo ":"")+r.porGolpe.toLocaleString("pt-BR");
    el("alc").textContent="Alvos "+r.alvos+" · "+({curta:"Curta",media:"Média",longa:"Longa",muito_longa:"Muito longa"}[r.alcance]||"—");
    el("nomes").replaceChildren(...keys().map(k=>{const span=document.createElement("span");span.textContent=k==="mirado"&&r.mirado?r.mirado.nome+" · +"+r.mirado.dado+" no acerto":k==="exaustivo"?"Exaustivo "+(r.exaustivo===2?"II":"I")+" · +"+r.bonusExaustivo+" PA":k==="atordoar"?"Atordoar · −"+m.atordoar+" PA por turno":registros.get(k).n;return span;}));
    if(!keys().length){el("error").textContent="";el("save").disabled=true;}
    else if(!livre)el("save").disabled=false;
    if(livre&&el("necessarios").textContent==="Revise a combinação.")el("necessarios").textContent="";
    filtrar();
  }
  el("filtro").onchange=filtrar;
  el("busca").oninput=()=>{if(!el("busca").value)blocos.forEach(d=>d.open=false);};
  el("busca").onkeydown=e=>{if(e.key==="Enter")e.preventDefault();};
  return {keys,render,reset(m){
    const ids=livre?combate().aprendidos:[];
    for(const x of registros.values()){
      x.chosen=!!m[x.k];
      x.enabled.checked=x.chosen;
      if(!x.chosen&&ids.includes(x.k))x.configurar(true);
    }
    aba(false);el("anotacao").open=false;
  },limpar(m){
    for(const x of registros.values())if(!x.chosen||!x.enabled.checked)delete m[x.k];
    if(!m.terreno)delete m.ambiente;
    if(!m.raridade)delete m.itemExtra;
    if(!m.debilitar)delete m.especializacao;
  }};
}
