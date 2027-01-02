import {state} from "./state.js";
import {salvarLocal} from "./storage.js";
import {grupos,normalizar,lerEstados,guardarEstados} from "./data/estados.js";

const id=k=>document.getElementById(k);
const painel=id("painelEstados"), barra=id("toggleEstados"), indicadores=id("estadosAtivos");
const root=id("editorEstados").attachShadow({mode:"open"});
root.innerHTML=`
<style>
  :host{display:block;padding:0 1rem 1rem}
  *{box-sizing:border-box}
  header, .linha, .tags, summary{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}
  header{position:sticky;top:0;z-index:1;padding:.8rem 0;background:var(--cor-ficha)}
  h2{font-size:1.2rem;margin:0 auto 0 0}
  p{margin:.4rem 0 .7rem;line-height:1.4;font-size:.92rem}
  button,input,select{font:inherit;border:1px solid var(--cor-borda);border-radius:7px;padding:.5rem;background:var(--cor-ficha);color:inherit;min-width:0}
  button,summary,label.opcao,input[type=checkbox]{cursor:pointer}
  button:hover, .opcao:hover{background:#7b989520}
  button.principal{background:#20634f;color:white}
  input:not([type=checkbox]),select{width:100%}
  input[type=checkbox]{width:1.1rem;height:1.1rem;flex:none;accent-color:var(--grupo);margin:0}
  details{margin-top:.75rem;border:1px solid var(--cor-borda);border-radius:9px;padding:.7rem}
  summary{font-weight:bold;list-style:none}
  summary::before{content:"▸";color:var(--grupo,inherit)}
  details[open]>summary::before{content:"▾"}
  summary small{margin-left:auto;font-weight:normal}
  .grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:.4rem;margin-top:.7rem}
  .item{display:flex;border:1px solid var(--cor-borda);border-radius:7px;align-items:center}
  .item:has(:checked){border-color:var(--grupo);background:color-mix(in srgb,var(--grupo) 12%,transparent)}
  .item button{border:none;background:transparent;text-decoration:underline;font-size:.8rem}
  .opcao{display:flex;gap:.5rem;align-items:center;flex:1;align-self:stretch;padding:.65rem .45rem;min-width:0}
  .opcao span,.tags button{overflow-wrap:anywhere}
  .opcao small{display:block;opacity:.8;margin-top:.2rem}
  [data-grupo=voluntario]{--grupo:#2b9967}
  [data-grupo=forcado]{--grupo:#d65354}
  [data-grupo=natural]{--grupo:#cd9412}
  .tags button{border-left:4px solid var(--grupo);border-radius:14px;font-size:.9rem}
  #ativos{margin:.3rem 0 .7rem}
  #limpar{margin-left:auto;font-size:.88rem}
  form label{display:grid;gap:.25rem;margin:.5rem 0}
  form .linha label{flex:1 1 175px}
  [hidden]{display:none}
  #erro{font-weight:bold}
</style>
<header><h2>Estados do personagem</h2><button id="fechar" autofocus>Fechar</button></header>
<p>Marque quantos estados precisar. As marcações ficam salvas na ficha e não alteram os atributos.</p>
<div class="linha"><strong id="contagem" aria-live="polite"></strong><button id="limpar">Desmarcar todos</button></div>
<div id="ativos" class="tags"></div>
<input type="search" id="busca" placeholder="Buscar estado…" aria-label="Buscar estado">
<details id="criar">
  <summary>Novo estado personalizado</summary>
  <form>
    <div class="linha"><label>Nome<input id="nome" required maxlength="48" autocomplete="off"></label>
      <label>Categoria<select id="categoria"></select></label></div>
    <label>Descrição opcional<input id="descricao" maxlength="240"></label>
    <button class="principal" type="submit">Criar e marcar</button>
    <div id="erro" role="alert"></div>
  </form>
</details>
<div id="grupos"></div>
<p id="vazio" hidden>Nenhum estado encontrado.</p>`;
const get=k=>root.getElementById(k);
const elemento=(tag,texto)=>{const e=document.createElement(tag);e.textContent=texto;return e};
const busca=get("busca"), form=root.querySelector("form");
const secoes=new Map(), caixas=new Map();
let dados;
for(const [categoria,nome] of Object.entries(grupos)){
  get("categoria").add(new Option(nome,categoria));
  const secao=document.createElement("details"), titulo=elemento("summary",nome);
  const contador=elemento("small",""), grade=document.createElement("div");
  grade.className="grade";secao.dataset.grupo=categoria;secao.open=true;
  titulo.append(contador);secao.append(titulo,grade);get("grupos").append(secao);
  secoes.set(categoria,{secao,contador,grade});
}
function mostrar(){
  const total=dados.ativos.size;
  id("totalEstados").textContent=total;
  barra.classList.toggle("ativo",total>0);
  indicadores.hidden=!total;
  indicadores.replaceChildren(elemento("strong","Estados ativos"));
  get("ativos").replaceChildren();
  get("contagem").textContent=total===1?"1 estado ativo":total+" estados ativos";
  get("limpar").hidden=!total;
  const contagem={};
  for(const [chave,caixa] of caixas)caixa.checked=dados.ativos.has(chave);
  for(const chave of dados.ativos){
    const e=dados.catalogo.get(chave);
    contagem[e.categoria]=(contagem[e.categoria]||0)+1;
    const indicador=elemento("button",e.nome);
    indicador.dataset.grupo=e.categoria;indicador.title=e.descricao||grupos[e.categoria];
    indicador.onclick=()=>abrir(chave);indicadores.append(indicador);
    const remover=elemento("button",e.nome+" ×");
    remover.dataset.grupo=e.categoria;
    remover.setAttribute("aria-label","Desmarcar "+e.nome);
    remover.onclick=()=>marcar(chave,false);
    get("ativos").append(remover);
  }
  for(const [k,{contador,grade}] of secoes)
    contador.textContent=(contagem[k]||0)+" / "+grade.childElementCount;
}
function salvar(){
  guardarEstados(state.arc,dados);
  salvarLocal();mostrar();
}
function marcar(chave,ativo){
  if(ativo)dados.ativos.add(chave);else dados.ativos.delete(chave);
  salvar();
}
function filtrar(){
  const termo=normalizar(busca.value);
  let visiveis=0;
  for(const {secao,grade} of secoes.values()){
    let encontrados=0;
    for(const item of grade.children){
      item.hidden=!item.dataset.busca.includes(termo);
      if(!item.hidden)encontrados++;
    }
    secao.hidden=!encontrados;
    if(termo&&encontrados)secao.open=true;
    visiveis+=encontrados;
  }
  get("vazio").hidden=!!visiveis;
}
function montar(){
  dados=lerEstados(state.arc);
  caixas.clear();
  for(const {grade} of secoes.values())grade.replaceChildren();
  for(const e of dados.catalogo.values()){
    const item=document.createElement("div"), label=document.createElement("label");
    item.className="item";item.dataset.busca=normalizar(e.nome+" "+(e.descricao||""));
    const caixa=document.createElement("input");caixa.type="checkbox";
    caixa.onchange=()=>marcar(e.id,caixa.checked);
    caixas.set(e.id,caixa);
    const texto=elemento("span",e.nome);
    if(e.descricao)texto.append(elemento("small",e.descricao));
    label.className="opcao";label.append(caixa,texto);item.append(label);
    if(e.local){
      const excluir=elemento("button","Excluir");
      excluir.setAttribute("aria-label","Excluir "+e.nome);
      excluir.onclick=()=>{
        if(!confirm("Excluir o estado personalizado “"+e.nome+"” desta ficha?"))return;
        dados.ativos.delete(e.id);
        dados.personalizados=dados.personalizados.filter(x=>x.id!==e.id);
        guardarEstados(state.arc,dados);salvarLocal();montar();
      };
      item.append(excluir);
    }
    secoes.get(e.categoria).grade.append(item);
  }
  filtrar();mostrar();
}
function abrir(chave){
  busca.value="";filtrar();painel.showModal();
  painel.scrollTop=0;
  if(chave){
    secoes.get(dados.catalogo.get(chave).categoria).secao.open=true;
    caixas.get(chave).focus();caixas.get(chave).scrollIntoView({block:"center"});
  }
}
barra.onclick=()=>abrir();
get("fechar").onclick=()=>painel.close();
get("limpar").onclick=()=>{dados.ativos.clear();salvar()};
busca.oninput=filtrar;
form.onsubmit=ev=>{
  ev.preventDefault();
  const nome=get("nome").value.trim().replace(/\s+/g," ");
  const erro=get("erro");
  if(!normalizar(nome)){erro.textContent="Informe um nome.";return}
  if([...dados.catalogo.values()].some(e=>normalizar(e.nome)===normalizar(nome))){
    erro.textContent="Já existe um estado com esse nome.";return;
  }
  const novo={id:"local-"+crypto.randomUUID(),nome,categoria:get("categoria").value,descricao:get("descricao").value.trim()};
  dados.personalizados.push(novo);dados.ativos.add(novo.id);
  guardarEstados(state.arc,dados);salvarLocal();
  busca.value="";erro.textContent="";form.reset();get("criar").open=false;
  secoes.get(novo.categoria).secao.open=true;montar();painel.scrollTop=0;
};
document.addEventListener("DOMContentLoaded",montar);
document.addEventListener("arc-reload",()=>{
  form.reset();get("criar").open=false;get("erro").textContent="";busca.value="";montar();
});
