import { state } from "./state.js";
import { atualizarTudo } from "./ui.js";
import { atualPA,totalPA } from "./calculations.js";
import { opcoes } from "./data/ataques-especiais.js?v=lento2";

export const especiais=[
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
// Lento exige o turno completo, sem substituir o custo mínimo do golpe.
export function custoExecucao(r,m){
  return m.lento?Math.max(r.custo,totalPA(),atualPA()):r.custo;
}
export function gastar(r,m){
  const pa=custoExecucao(r,m);
  if(r.erros.length)return false;
  if(!Number.isFinite(pa)||pa<=0||atualPA()<pa)return false;
  state.gasto.pa=Number(state.gasto.pa||0)+pa;
  atualizarTudo();
  return pa;
}
export function selecionar(k,on){
  const c=combate(), ids=new Set(c.aprendidos);
  if(on)ids.add(k);else ids.delete(k);
  c.aprendidos=[...ids];
  c.pontos=Math.ceil(ids.size/2);
  atualizarTudo();
}
export function preparar(root,atualizar){
  const el=id=>root.getElementById(id);
  const painel=document.createElement("section");
  painel.innerHTML=`
    <style>
      :host{max-width:none;margin:0}
      .cab{display:flex;gap:.6rem;align-items:center;justify-content:space-between;flex-wrap:wrap}
      .cab{position:sticky;top:0;z-index:3;background:var(--cor-ficha);padding:.5rem 0;border-bottom:1px solid var(--cor-borda)}
      .cab h2{font-size:1.2rem;margin:0}
      #usarPA{background:#28634f;color:white}
      .box{background:var(--cor-ficha);font-size:.96rem}
      #necessarios{overflow-wrap:anywhere}
    </style>
    <div class="cab"><h2>⚔ Combate Livre</h2><strong id="saldoPA"></strong><button id="sair">Fechar</button></div>
    `;
  root.prepend(painel);
  const form=root.querySelector("form"), box=form.querySelector(".box");
  const action=document.createElement("div");
  action.innerHTML='<button type="button" id="usarPA">Usar golpe</button><small id="necessarios"></small>';
  box.append(action);
  el("sair").onclick=()=>root.host.closest("dialog").close();
  function render(m,r){
    const learned=combate().aprendidos, active=usados(m);
    const missing=active.filter(([k])=>!learned.includes(k));
    el("saldoPA").textContent="PA "+atualPA()+" / "+totalPA();
    const custo=custoExecucao(r,m);
    const motivo=atualPA()<r.custo?"PA insuficientes. O golpe exige "+r.custo+" PA.":m.lento&&atualPA()<totalPA()?"Lento exige o turno inteiro disponível.":"";
    const erro=missing.length?"Selecione na lista — "+missing.map(x=>x[1]).join(", ")+".":r.erros.length?"Revise a combinação.":motivo;
    el("necessarios").textContent=erro;
    el("usarPA").textContent="Usar golpe · "+custo+" PA";
    el("usarPA").disabled=!!erro;
    el("save").disabled=!!missing.length;
    el("usarPA").onclick=()=>{
      if(erro||!form.querySelector("#dano").checkValidity()||!el("alvos").checkValidity()||!el("cansativo").checkValidity())return;
      if(!gastar(r,m)){atualizar();return;}
      atualizar();el("msg").textContent="Golpe usado. Restam "+atualPA()+" PA.";
    };
    return missing.length;
  }
  return {render};
}
