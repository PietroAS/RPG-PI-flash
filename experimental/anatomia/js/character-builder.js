import { migrar, avaliar, painel } from "./personal-traits.js";
import { catalogoPersonagem } from "./race-builder.js?v=personagem1";
import { origensLunares } from "./data/advantages.js?v=tamanho69";
import { atributos, especializacoes, novo, distribuir, efeitosVida, aplicarVida } from "./character.js?v=tracos1";
import { state, humanoide, definirPartes } from "./state.js";
import { atualizarTudo } from "./ui.js";
import { calcularDados } from "./calculations.js";

const id = k=>document.getElementById(k);
const root = id("editorPersonagens").attachShadow({mode:"open"});
root.innerHTML = `
<link rel="stylesheet" href="css/character.css?v=tracos1">
<form>
  <header><strong id="saldo"></strong><span>Equipamentos · 2 pt reservados</span><small id="custos"></small></header>
  <div class="row"><select id="salvos" aria-label="Personagens salvos"></select>
    <button type="button" id="abrir">Carregar</button><button type="button" id="novo">Novo</button></div>
  <details open><summary>Identidade e campanha</summary><div class="grid">
    <label>Nome<input id="nome" maxlength="80" placeholder="Nome do personagem"></label>
    <label>Pontos iniciais<input id="pontos" type="number" min="1" required></label>
  </div></details>
  <details open><summary>Raça e herança</summary>
    <div class="grid"><label>Raça<select id="raca"></select></label>
    <label>Especialização racial · +1 grátis<select id="bonus"></select></label></div>
    <p id="vantagens"></p><p id="defeitos"></p><p id="habilidade"></p>
    <div class="grid" id="escolhas"></div><p id="origem"></p>
  </details>
  <details open><summary>Atributos · 1 ponto por nível</summary>
    <div class="grid niveis" id="atributos"></div>
    <small>Os três níveis iniciais já entram no custo. Máximo de 4 por atributo.</small>
  </details>
  <details open><summary>Especializações · 2 pontos por nível</summary>
    <div class="grid niveis" id="especializacoes"></div>
  </details>
  <details class="tracos" id="compras"></details>
  <details class="tracos" id="pessoais"></details>
  <p id="avisos" role="status"></p>
  <section id="resumo"><strong>Prévia da ficha</strong><p id="recursos"></p>
    <div id="regioes"></div><p id="efeitos"></p>
    <small>PV e AR iniciais por região. Efeitos de teste e habilidades ativadas ficam anotados na ficha.</small>
  </section>
  <p id="alerta" role="alert"></p>
  <footer><button type="submit">Aplicar à ficha</button><button type="button" id="salvar">Salvar cópia</button>
  <span role="status" id="aviso"></span></footer>
  <button type="button" id="restaurar" hidden>Recuperar ficha anterior</button>
</form>`;
const get=k=>root.getElementById(k);
const form=root.querySelector("form");
const chave="pi-flash.personagens.v1";
const chaveFicha="rpg_pi_flash_ficha";
const backup=chave+".anterior";
get("restaurar").onclick=()=>{
  const anterior=localStorage.getItem("experimental:anatomia:" + backup);
  if(anterior && confirm("Trocar a ficha atual pela anterior? O rascunho não salvo será perdido.")){
    const atual=localStorage.getItem("experimental:anatomia:" + chaveFicha);
    localStorage.setItem("experimental:anatomia:" + chaveFicha,anterior);
    if(atual)localStorage.setItem("experimental:anatomia:" + backup,atual);
    location.reload();
  }
};
const ler=()=>JSON.parse(localStorage.getItem("experimental:anatomia:" + chave)||"[]");
const achar=(arr,key)=>arr.find(t=>t.id===key);
const nomes=lista=>lista.map(t=>t.nome).join(", ")||"Nenhuma";
const txt=(k,v)=>get(k).textContent=v;
const elemento=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el};
let p=novo(), cat, raca, tracos, pessoais, compras, resultado, efeitos, faltas;
const paineis=["compras","pessoais"].map(k=>painel(get(k),k,()=>({p,cat}),atualizar));
for(const [grupo,campos] of Object.entries({atributos,especializacoes})){
  for(const [k,nome] of Object.entries(campos)){
    const label=elemento("label",nome), input=document.createElement("input");
    input.type="number";input.id=k;input.required=true;
    input.min=grupo==="atributos"?1:0;
    if(grupo==="atributos")input.max=4;
    input.oninput=()=>{p[grupo][k]=input.valueAsNumber;atualizar()};
    const info=elemento("small","");info.id="total-"+k;
    label.append(input,info);get(grupo).append(label);
  }
}
get("bonus").add(new Option("Escolha a especialização",""));
for(const [k,n] of Object.entries(especializacoes))get("bonus").add(new Option(n,k));
function carregar(dados){
  get("restaurar").hidden=!localStorage.getItem("experimental:anatomia:" + backup);
  cat=catalogoPersonagem();
  p=structuredClone(dados);
  migrar(p);
  get("salvos").replaceChildren(new Option("Personagens salvos neste navegador",""));
  try{ler().forEach((s,i)=>get("salvos").add(new Option(s.nome+" · "+s.pontos+" pt · "+(i+1),i)))}catch{txt("aviso","Não foi possível ler as cópias.")}
  get("raca").replaceChildren();
  for(const r of cat.racas){
    let custo;
    try{custo=cat.custo(r).total}catch{custo="?"}
    get("raca").add(new Option((r.numero?"":"Minha raça · ")+r.nome+" · "+custo+" pt",r.id));
  }
  for (const [k,v] of Object.entries({...p.atributos,...p.especializacoes,nome:p.nome,pontos:p.pontos,raca:p.raca}))get(k).value=v;
  montar();
}
function escolha(nome,opcoes,valor,mudar){
  const label=elemento("label",nome);
  const el=document.createElement(opcoes?"select":"input");
  if(opcoes){
    el.add(new Option("Escolha…",""));
    for(const [k,n] of opcoes)el.add(new Option(n,k));
  }
  el.value=valor||"";el.required=true;
  el.oninput=()=>mudar(el.value);
  label.append(el);get("escolhas").append(label);
  return el;
}
function montar(){
  raca=achar(cat.racas,p.raca);
  if(!raca){bloquear("Raça indisponível. Selecione outra raça.");return}
  get("bonus").disabled=!!raca.especializacao;
  get("bonus").value=raca.especializacao||p.bonus;
  const resolver=(lista,ref)=>{const t=achar(lista,ref.id);return t&&{...t,ref}};
  const v=raca.vantagens.map(ref=>resolver(cat.benefits,ref));
  const d=raca.desvantagens.map(ref=>resolver(cat.disadvantages,ref));
  const h=resolver(cat.skills,raca.habilidade);
  tracos=[...v,...d,h];
  if(tracos.some(t=>!t)){bloquear("Esta raça depende de traços que não estão disponíveis.");return}
  txt("vantagens","Vantagens · "+nomes(v));
  txt("defeitos","Desvantagens · "+nomes(d));
  txt("habilidade","Habilidade única · "+h.nome+" — "+h.descricao);
  get("escolhas").replaceChildren();
  const livres=cat.benefits.filter(t=>t.custo===1&&!v.some(a=>a.id===t.id));
  if(h.id==="versatil"){
    escolha("Versátil · vantagem gratuita",livres.map(t=>[t.id,t.nome]),p.livre,k=>{p.livre=k;montar()});
    const t=achar(livres,p.livre);
    if(t)tracos.push(t);
  }
  for(const el of root.querySelectorAll(".tracos")) el.hidden=false;
  for(const t of tracos){
    for(const param of t.parametros||[]){
      const conf=achar(t.ref?.parametros||[],param.id);
      const k=t.id+"."+param.id;
      if(t.id==="ligacao-elemental"&&h.id==="canto-lunar")continue;
      if(conf?.valor&&!conf.escolhaDoJogador){p.escolhas[k]=conf.valor;continue}
      const ops=conf?.opcoes||param.opcoes;
      const el=escolha(t.nome+" · "+param.nome,ops?.map(x=>[x,x]),p.escolhas[k],valor=>{
        p.escolhas[k]=valor;atualizar()
      });
      el.required=!!param.obrigatorio;
      if(!el.value)delete p.escolhas[k];
    }
  }
  for(const painel of paineis)painel.montar(avaliar(p,cat,tracos));
  atualizar();
}
function bloquear(msg){
  txt("alerta",msg);txt("saldo","Revisar raça");
  for(const k of ["vantagens","defeitos","habilidade","origem","recursos","efeitos","custos"])txt(k,"");
  for(const el of root.querySelectorAll(".tracos"))el.hidden=true;
  for(const k of ["regioes","escolhas"])get(k).replaceChildren();
  root.querySelector("button[type=submit]").disabled=get("salvar").disabled=true;
  tracos=null;
}
function atualizar(){
  if(!tracos)return;
  txt("aviso","");
  const fase=raca.habilidade.id==="canto-lunar"&&origensLunares[p.escolhas["canto-lunar.origemLunar"]];
  if(fase)p.escolhas["ligacao-elemental.elemento"]=fase.elemento;
  txt("origem",fase?"Afinidade · "+fase.nome+". "+fase.efeito:"");
  const bonus=get("bonus").value;
  const dados=avaliar(p,cat,tracos);
  ({pessoais,compras}=dados);
  for(const painel of paineis)painel.atualizar(dados);
  resultado=distribuir(p,cat.custo(raca).total,pessoais,bonus,compras);
  txt("avisos",dados.avisos.join(" "));
  const {gastos,credito,saldo,finais,erros}=resultado;
  txt("saldo",Number.isFinite(saldo)?saldo+" pt disponíveis":"Revise os níveis");
  txt("custos","Iniciais "+(p.pontos||0)+" · Vantagens "+gastos.vantagens+" · Desvantagens +"+credito+" · Custo racial "+gastos.raca+
    " · Atributos "+(gastos.atributos||0)+" · Especializações "+(gastos.especializacoes||0));

  root.querySelector("header").classList.toggle("bad",!!erros.length);
  for(const k of Object.keys(atributos))txt("total-"+k,calcularDados(p.atributos[k]||0));
  for(const k of Object.keys(finais))txt("total-"+k,"Total "+(finais[k]||0)+(bonus===k?" · +1 racial":""));
  efeitos=efeitosVida(dados.todos);
  txt("efeitos",efeitos.length?"PV ajustados por "+efeitos.map(e=>e.fonte).join(", "):"");
  txt("recursos","Mana base "+((achar(dados.todos,"mana-expandida")?5:2)*p.atributos.espirito+1)+" · PA "+(2+finais.agilidade)+" · "+(raca.anatomia||humanoide).length+" regiões");
  get("regioes").replaceChildren();
  for(const parte of raca.anatomia||humanoide){
    const pv=aplicarVida(parte.vida+finais.vitalidade+Math.floor(p.atributos.corpo/3),efeitos);
    get("regioes").append(elemento("span",parte.nome+" · "+pv.toLocaleString("pt-BR")+" PV / "+parte.ar+" AR"));
    if(pv<=0&&!erros.includes("Há regiões sem PV. Aumente a Vitalidade."))erros.push("Há regiões sem PV. Aumente a Vitalidade.");
  }
  faltas=[...erros,...dados.erros];
  if(!p.nome.trim())faltas.push("Informe o nome.");
  if(!bonus)faltas.push("Escolha a especialização racial.");
  if(get("escolhas").querySelector(":invalid"))faltas.push("Complete as escolhas dos traços.");

  txt("alerta",faltas.join(" "));
  root.querySelector("button[type=submit]").disabled=get("salvar").disabled=!!faltas.length;
}
get("nome").oninput=e=>{p.nome=e.target.value;atualizar()};
get("pontos").oninput=e=>{p.pontos=e.target.valueAsNumber;atualizar()};
get("bonus").onchange=e=>{p.bonus=e.target.value;atualizar()};
get("raca").onchange=e=>{
  p.raca=e.target.value;p.livre="";p.bonus="";
  p.escolhas={};
  montar();
};
get("novo").onclick=()=>{if(confirm("Iniciar outro rascunho? Alterações não salvas serão descartadas."))carregar(novo())};
get("abrir").onclick=()=>{
  if(get("salvos").value===""){txt("aviso","Selecione uma cópia.");return}
  const s=ler()[Number(get("salvos").value)];
  if(s&&confirm("Carregar esta cópia no lugar do rascunho?"))carregar(s);
};
get("salvar").onclick=()=>{
  if(!tracos||faltas.length)return;
  try{
    const lista=ler();lista.push(p);
    localStorage.setItem("experimental:anatomia:" + chave,JSON.stringify(lista));
    carregar(p);get("salvos").value=String(lista.length-1);
    txt("aviso","Cópia salva neste navegador.");
  }catch{txt("aviso","Não foi possível salvar a cópia.")}
};
function descrever(t){
  const opcoes=(t.parametros||[]).map(a=>t.valores?t.valores[a.id]:p.escolhas[t.id+"."+a.id]).filter(Boolean);
  return t.nome+(opcoes.length?" ("+opcoes.join(", ")+")":"")+" — "+t.descricao;
}
form.onsubmit=ev=>{
  ev.preventDefault();
  if(!tracos||faltas.length)return;
  if(!confirm("Criar a ficha de "+p.nome.trim()+"? Isso substitui a ficha atual, incluindo anotações, equipamentos, magias e recursos. A última ficha ficará disponível em Recuperar ficha anterior."))return;
  try{
    const atual=localStorage.getItem("experimental:anatomia:" + chaveFicha);
    if(!atual)throw Error();
    localStorage.setItem("experimental:anatomia:" + backup,atual);
  }catch{txt("aviso","Não foi possível guardar a ficha anterior. Verifique o espaço disponível.");return}
  const base=structuredClone(p);
  definirPartes(raca.anatomia||humanoide,{},{});
  for(const k of ["idade","sexo","tamanho","cor","magias","equipamentos","dinheiro","manaExtra","paExtra"])id(k).value="";
  id("nivel").value=1;
  id("nome").value=p.nome.trim();
  id("raca").value=raca.nome;
  for(const [k,v] of Object.entries({...p.atributos,...resultado.finais}))id(k).value=v;
  const desvs=tracos.filter(t=>achar(raca.desvantagens,t.id));
  id("habilidades").value=[...tracos.filter(t=>!desvs.includes(t)).map(t=>"Racial · "+descrever(t)),...compras.map(descrever)].join("\n");
  id("defeitos").value=[...desvs.map(t=>"Racial · "+descrever(t)),...pessoais.map(descrever)].join("\n");
  state.arc={criacao:{base,efeitosPV:efeitos,saldo:resultado.saldo}};
  for(const t of [...tracos,...compras]){
    const flag=new Map([["mana-expandida","expand"],["regeneracao-de-energia","regen"],["canalizador","reduce"],["conjuracao-gratuita","zeroCost"]]).get(t.id);
    if(flag)state.arc[flag]=true;
    if(t.id==="dominio-elemental"){
      const indice=["terra","fogo","agua","ar","raio","vida","arcana","luz","sombra","morte"].indexOf(t.valores?.elemento??p.escolhas[t.id+".elemento"]);
      if(indice>=0)state.arc["dom"+indice]=true;
    }
  }
  state.extras.mana=state.extras.pa=state.gasto.mana=state.gasto.pa=0;
  atualizarTudo();
  document.dispatchEvent(new Event("arc-reload"));
  id("painelConstrutores").close();
  id("basicos").scrollIntoView();
};
id("personagens").ontoggle=()=>{
  if(id("personagens").open)carregar(p);
};
document.addEventListener("arc-reload",()=>{p=state.arc.criacao?.base||novo()});
document.addEventListener("DOMContentLoaded",()=>{p=state.arc.criacao?.base||novo()});
