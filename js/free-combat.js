import { state } from "./state.js";
import { atualizarTudo } from "./ui.js";
import { atualPA,totalPA } from "./calculations.js";
import { opcoes, grupos } from "./data/ataques-especiais.js?v=lista1";

const especiais=[
  ["dano","Potência",1,"+1 de dano por nível."],
  ["alvos","Alvos múltiplos",1,"Escolha alvos adicionais."],
  ["extras","Efeito extra",1,"Efeitos personalizados combinados com o mestre."],
  ["cansativo","Cansativo",-1,"Perca ações no turno seguinte."],
  ["curto","Curto",-1,"Diminua o alcance em uma zona."],
  ["raridade","Requer item extra",-1,"Exija um item e defina a raridade."]
];
const catalogo=[...opcoes,...especiais];
export const usados=m=>catalogo.filter(([k])=>k==="extras"?m.extras?.length:m[k]);
export const combate=()=>state.arc.combate??={pontos:0,aprendidos:[],golpes:[]};

export const disponivel=(x,ids)=>usados(x.modificadores).every(([k])=>ids.includes(k));
export function gastar(pa){
  if(!Number.isFinite(pa)||pa<=0||atualPA()<pa)return false;
  state.gasto.pa=Number(state.gasto.pa||0)+pa;
  atualizarTudo();
  return true;
}
export function preparar(root,atualizar,filtrar){
  const el=id=>root.getElementById(id);
  const painel=document.createElement("section");
  painel.innerHTML=`
    <style>
      :host{max-width:none;margin:0}
      .cab,.saldo{display:flex;gap:.6rem;align-items:center;justify-content:space-between;flex-wrap:wrap}
      .cab{position:sticky;top:0;z-index:3;background:var(--cor-ficha);padding:.5rem 0;border-bottom:1px solid var(--cor-borda)}
      .cab h2{font-size:1.2rem;margin:0}
      #aprenda{max-height:45vh;overflow:auto}
      #aprenda details{padding:.5rem;margin:.4rem 0}
      #aprenda input,.check input{accent-color:#25684e}
      #usarPA{background:#28634f;color:white}
      .box{background:var(--cor-ficha);font-size:.96rem}
      #necessarios{overflow-wrap:anywhere}
      @media(min-width:850px){
        form{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:0 1rem;align-items:start}
        form>*{grid-column:1}
        form aside{grid-column:2;grid-row:1/12;position:sticky;top:4rem;max-height:70vh;overflow:auto}
      }
    </style>
    <div class="cab"><h2>⚔ Combate Livre</h2><strong id="saldoPA"></strong><button id="sair">Fechar</button></div>
    <details id="ensino">
      <summary>Aprender modificadores · <span id="resumo"></span></summary>
      <label>Pontos investidos em Golpe Especial<input type="number" id="pontos" min="0" step="1"></label>
      <small>Cada ponto dá duas escolhas. Melhorias e limitações ocupam uma vaga cada. Registre o investimento no orçamento do personagem.</small>
      <div id="aprenda"></div>
      <div class="saldo"><strong id="vagas"></strong><button id="confirmar">Confirmar aprendizado</button></div>
      <small id="feedback" role="status"></small>
    </details>
    <small id="conhecidos"></small>`;
  root.prepend(painel);
  const form=root.querySelector("form"), aside=document.createElement("aside");
  const box=form.querySelector(".box");
  const first=[...form.children].indexOf(box);
  aside.append(...[...form.children].slice(first));
  form.append(aside);
  const action=document.createElement("div");
  action.innerHTML='<button type="button" id="usarPA">Usar golpe</button><small id="necessarios"></small>';
  box.append(action);
  const choices=new Map();
  for(const [titulo,arr] of Object.entries({"Outros modificadores":especiais,...grupos})){
    const d=document.createElement("details");
    d.innerHTML='<summary>'+titulo+'</summary><div class="grid"></div>';
    for(const [k,n,v,desc] of arr){
      const l=document.createElement("label");
      l.className="check";
      l.innerHTML='<input type="checkbox"><span>'+n+' · '+(v>0?'+':'−')+Math.abs(v)+' PA<small>'+desc+'</small></span>';
      choices.set(k,l.querySelector("input"));
      d.lastElementChild.append(l);
    }
    el("aprenda").append(d);
  }
  const picks=()=>[...choices].filter(([,x])=>x.checked).map(([k])=>k);
  function count(){
    const n=el("pontos").valueAsNumber, total=picks().length;
    const valid=Number.isSafeInteger(n)&&n>=0;
    el("vagas").textContent=valid?total+" de "+n*2+" vagas usadas":"Informe pontos inteiros.";
    el("confirmar").disabled=!valid||total>2*n;
    el("feedback").textContent=valid&&total>2*n?"Desmarque modificadores ou aumente o investimento.":"";
  }
  painel.oninput=()=>{count();filtrar(picks());};
  function sync(){
    const c=combate();
    el("pontos").value=c.pontos;
    for(const [k,x] of choices)x.checked=c.aprendidos.includes(k);
    el("resumo").textContent=c.aprendidos.length+" de "+2*c.pontos+" · "+c.pontos+" pt";
    el("conhecidos").textContent=catalogo.filter(([k])=>c.aprendidos.includes(k)).map(x=>x[1]).join(" · ")||"Escolha seus modificadores acima para improvisar um golpe.";
    el("ensino").open=!c.aprendidos.length;
    count();filtrar(picks());
  }
  el("confirmar").onclick=()=>{
    count();if(el("confirmar").disabled)return;
    const c=combate();
    c.pontos=el("pontos").valueAsNumber;c.aprendidos=picks();
    atualizarTudo();sync();atualizar();
  };
  el("sair").onclick=()=>root.host.closest("dialog").close();
  function render(m,r){
    const learned=combate().aprendidos, active=usados(m);
    const missing=active.filter(([k])=>!learned.includes(k));
    for(const [k] of catalogo){
      const control=el(k);
      control.closest("label").hidden=!learned.includes(k)&&!active.some(([id])=>id===k);
    }
    for(const g of root.querySelectorAll(".grupo"))g.hidden=!g.querySelector("label:not([hidden])");
    el("extras").parentElement.nextElementSibling.hidden=el("extras").parentElement.hidden;
    el("limits").hidden=!el("limits").querySelector("label:not([hidden])");
    el("saldoPA").textContent="PA "+atualPA()+" / "+totalPA();
    const custo=m.lento?totalPA():r.custo;
    const erro=missing.length?"Falta aprender "+missing.map(x=>x[1]).join(", ")+".":r.erros.length?"Revise a combinação.":custo<=0||atualPA()<custo?"PA insuficientes.":"";
    el("necessarios").textContent=erro||"Só os PA serão descontados. Resolva acertos, condições, recargas e efeitos na mesa.";
    el("usarPA").textContent="Usar golpe · "+custo+" PA";
    el("usarPA").disabled=!!erro;
    el("save").disabled=!!missing.length;
    el("usarPA").onclick=()=>{
      if(erro||!form.querySelector("#dano").checkValidity()||!el("alvos").checkValidity()||!el("cansativo").checkValidity()||atualPA()<custo)return;
      if(!gastar(custo))return;
      atualizar();el("msg").textContent="Golpe usado. Restam "+atualPA()+" PA.";
    };
    return missing.length;
  }
  return {sync,render};
}
