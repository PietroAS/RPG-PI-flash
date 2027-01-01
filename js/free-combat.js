import { state } from "./state.js";
import { atualizarTudo, configurarFrenesi } from "./ui.js";
import { atualPA,totalPA,exaustao,dadoProtecao,defesaRecebida,getAtributo } from "./calculations.js";
import { opcoes } from "./data/ataques-especiais.js?v=protecao1";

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

const familias = new Map([
  ["espada","Espada"],["espada-boa","Espada"],["espada-aco-negro","Espada"],["espada-longa","Espada"],
  ["machado","Machado"],["machado-boa","Machado"],["arco-longo","Arco longo"],["arco-longo-boa","Arco longo"]
]);
export const tipoArma = id => familias.get(id) || id;
export const escolhas = () => combate().armasEspecificas ?? [];
export const possuiArma = id => !!id && id!=="desarmado" && escolhas().some(x=>x.tipo===tipoArma(id));
export const vagas = () => combate().aprendidos.length + Math.max(0,escolhas().length-1);
export function comprarArma(id,nome){
  if(!id || id==="desarmado" || possuiArma(id))return false;
  (combate().armasEspecificas??=[]).push({tipo:tipoArma(id),nome:familias.get(id)||nome});
  selecionar("armaEspecifica",true);
  return true;
}
export const disponivel=(x,ids)=>(!x.modificadores.armaEspecifica||possuiArma(x.arma))&&usados(x.modificadores).every(([k])=>ids.includes(k));
// A ficha registra o gasto de PA, mas não o tipo da ação anterior.
function precisaConfirmarMovimento(m){
  return m.lento&&!m.estacionario&&totalPA()-atualPA()===1;
}
export function custoExecucao(r,m){
  if(!m.lento)return r.exaustivo?Math.max(r.custo,atualPA()):r.custo;
  const exigido=precisaConfirmarMovimento(m)?atualPA():Math.max(totalPA(),atualPA());
  return Math.max(r.custo,exigido);
}
export const cargas = () => Math.max(0, Math.min(3, Math.trunc(Number(state.arc.cargasInterceptacao)||0)));
export function interceptar(){
  if(!cargas()||exaustao())return false;
  state.arc.cargasInterceptacao=cargas()-1;
  atualizarTudo();
  return true;
}
export function gastar(r,m,armaId){
  if(m.armaEspecifica&&!possuiArma(armaId))return false;
  const pa=custoExecucao(r,m);
  if(r.erros.length)return false;
  if(!Number.isFinite(pa)||pa<=0||atualPA()<pa)return false;
  if(precisaConfirmarMovimento(m)&&!confirm("O único PA gasto neste turno foi usado para se mover? O golpe Lento vai consumir todo o saldo ("+pa+" PA)."))return false;
  if(m.interceptacao)state.arc.cargasInterceptacao=3;
  if(r.exaustivo){state.arc.exaustao=r.exaustivo+1;state.arc.turnoExausto=false;}
  state.gasto.pa=Number(state.gasto.pa||0)+pa;
  atualizarTudo();
  return pa;
}
export function selecionar(k,on){
  if(k==="armaEspecifica"&&(!on||!escolhas().length))return;
  const c=combate(), ids=new Set(c.aprendidos);
  if(on)ids.add(k);else ids.delete(k);
  c.aprendidos=[...ids];
  c.pontos=Math.ceil(vagas()/2);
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
  const tracker=document.createElement("div");
  painel.append(tracker);
  configurarFrenesi(tracker);
  const protecao=document.createElement("div");
  protecao.innerHTML=`<button type="button" id="interceptar"></button>
    <details><summary>Formação Defensiva · 2 pontos</summary>
      <p>Se tiver a vantagem, indique outro aliado próximo no início do seu turno. A proteção exige que você permaneça próximo, consciente e capaz de defender.</p>
      <label>Aliado protegido <input id="protegido" placeholder="Nome do aliado"></label>
      <p id="concede"></p>
      <label>Corpo de cada protetor que defende você <input id="protetores" placeholder="Ex. 2, 5"></label>
      <small>Separe os níveis por vírgula. Remova cada protetor quando a proteção dele terminar.</small>
      <p id="recebe" aria-live="polite"></p>
    </details>`;
  painel.append(protecao);
  root.prepend(painel);
  el("interceptar").onclick=interceptar;
  el("protegido").onchange=e=>{
    const nome=e.target.value.trim();
    if(nome&&nome.toLocaleLowerCase("pt-BR")===document.getElementById("nome")?.value.trim().toLocaleLowerCase("pt-BR")){
      e.target.value=state.arc.aliadoProtegido||"";
      el("concede").textContent="Escolha outro aliado. Você não pode proteger a si próprio.";
      return;
    }
    state.arc.aliadoProtegido=nome;
    atualizarTudo();
  };
  el("protetores").onchange=e=>{
    const niveis=e.target.value.split(/[,;\s]+/).filter(Boolean).map(Number);
    if(niveis.some(v=>!Number.isSafeInteger(v)||v<1)){
      e.target.value=(state.arc.protetores||[]).join(", ");
      el("recebe").textContent="Use níveis inteiros positivos, separados por vírgula.";
      return;
    }
    state.arc.protetores=niveis;
    atualizarTudo();
  };
  function mostrarProtecao(){
    const botao=el("interceptar"),alvo=state.arc.aliadoProtegido;
    botao.hidden=!cargas()&&!combate().aprendidos.includes("interceptacao");
    botao.disabled=!cargas()||!!exaustao();
    botao.textContent="Interceptar antes da defesa · "+cargas()+"/3 cargas";
    el("protegido").value=alvo||"";
    el("protetores").value=(state.arc.protetores||[]).join(", ");
    const dado=dadoProtecao(getAtributo("corpo"));
    el("concede").textContent=alvo&&dado!=="-"?alvo+" recebe +"+dado+" em cada defesa até seu próximo turno.":"Nenhum dado concedido.";
    el("recebe").textContent="Bônus recebido por defesa · "+(defesaRecebida()||"nenhum");
  }
  document.addEventListener("arc-update",mostrarProtecao);
  mostrarProtecao();
  const next=document.createElement("button");
  next.type="button";
  next.textContent="Próximo turno";
  next.onclick=()=>document.dispatchEvent(new Event("combate-proximo-turno"));
  painel.querySelector(".cab").append(next);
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
    const motivo=exaustao()?"Sem ações por exaustão. Avance em Turnos → Próximo turno.":atualPA()<r.custo?"PA insuficientes. O golpe exige "+r.custo+" PA.":m.lento&&atualPA()<custo?(m.estacionario?"Estacionário exige que você permaneça parado. Use Lento no início do turno.":"Antes de Lento, só é permitido um movimento de 1 PA."):"";
    const erro=missing.length?"Selecione na lista — "+missing.map(x=>x[1]).join(", ")+".":r.erros.length?"Revise a combinação.":motivo;
    el("necessarios").textContent=erro;
    el("usarPA").textContent=(m.contra||m.interceptacao||r.soReserva?"Reservar · ":"Usar golpe · ")+custo+" PA";
    el("usarPA").disabled=!!erro;
    el("save").disabled=!!missing.length;
    el("usarPA").onclick=()=>{
      if(erro||!form.querySelector("#dano").checkValidity()||!el("alvos").checkValidity()||!el("cansativo").checkValidity())return;
      if(!gastar(r,m,el("arma").value)){atualizar();return;}
      atualizar();el("msg").textContent=m.interceptacao?"Para interceptar, use uma carga antes da defesa.":(m.contra||r.soReserva?"Reserva paga. Controle até 3 ativações na mesa. Restam ":"Golpe usado. Restam ")+atualPA()+" PA.";
    };
    return missing.length;
  }
  return {render};
}
