import { itens, conjuntos, precoItem, moedas, pagamentoInicial, permitidoNaCriacao as permitido } from "./data/itens.js?v=controle1";
import { slug, trecho, modulo, baixar } from "./trait-export.js?v=tamanho69";

const key = "pi-flash.conjuntos.v1";
const fmt = n => n.toLocaleString("pt-BR",{maximumFractionDigits:6});
export function calcularConjunto(items, desconto) {
  const subtotal = +items.reduce((s,i)=>s+i.custo,0).toFixed(8);
  const custo = +(subtotal-desconto).toFixed(8);
  const espacos = items.reduce((s,i)=>s+i.espacos,0);
  const partes = items.flatMap(i=>i.partes || []);
  let erro = "";
  if (!items.length) erro = "Adicione pelo menos um equipamento.";
  else if (!items.every(permitido)) erro = "Na criação, conjuntos e itens avulsos vão até Boa. Especiais, avançados, complexos, mágicos e armaduras pesadas ficam para a campanha.";
  else if (![1,2].includes(desconto) || custo<0) erro = "O desconto não pode ultrapassar o subtotal.";
  else if (new Set(partes).size !== partes.length) erro = "Há duas armaduras para a mesma parte do corpo.";
  return { subtotal, custo, espacos, adicional:Math.max(0,+(custo-2).toFixed(8)), erro };
}

function iniciar(host) {
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
  <style>
    :host{display:block;max-width:900px;margin:1rem auto;line-height:1.5;color:inherit}
    *{box-sizing:border-box;min-width:0}
    button,input,select,textarea{font:inherit;color:inherit;background:var(--cor-ficha,white);border:1px solid var(--cor-borda,#999);border-radius:6px;padding:.5rem}
    input,select,textarea{width:100%;display:block;font-weight:normal}
    button,summary{cursor:pointer}
    label,summary{display:block;font-weight:bold;margin:.65rem 0}
    summary{display:list-item}
    .row,.item{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;margin:.5rem 0}
    .item{border-bottom:1px solid var(--cor-borda,#aaa);padding:.45rem 0}
    .item span{flex:1 1 11rem;overflow-wrap:anywhere}
    .item button{min-width:2.6rem}
    small{display:block}
    .box{padding:.8rem;border:1px solid var(--cor-borda,#aaa);border-radius:8px;margin:.8rem 0}
    #save{background:#23664e;color:white}
    pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:18rem;overflow:auto}
    [hidden]{display:none!important}
  </style>
  <details class="box"><summary>Consultar conjuntos oficiais</summary>
    <select id="model" aria-label="Conjunto oficial"></select>
    <p id="description"></p><button id="use">Usar como modelo</button>
  </details>
  <details class="box"><summary>Meus conjuntos</summary>
    <select id="mine" aria-label="Conjuntos salvos"></select>
    <div id="tools" hidden>
      <div class="row"><button id="edit">Editar</button><button id="dup">Duplicar</button><button id="remove">Excluir</button></div>
      <div class="row"><button id="copy">Copiar código</button><button id="js">Baixar .JS</button><button id="txt">Baixar .TXT</button></div>
      <details id="preview"><summary>Ver código salvo</summary><pre id="code"></pre></details>
    </div>
  </details>
  <strong id="mode"></strong>
  <label>Nome do conjunto<input id="name" maxlength="90" placeholder="Ex. Guardião da Lua"></label>
  <label>Descrição (opcional)<textarea id="notes" rows="2"></textarea></label>
  <div class="box">
    <label>Equipamento<select id="item"></select></label>
    <small id="info"></small>
    <div class="row"><button id="add">+ Adicionar equipamento</button></div>
    <small>Na criação, conjuntos e itens avulsos vão até Boa. Especiais, avançados, complexos, mágicos e armaduras pesadas ficam para a campanha. Os itens locais são copiados para o conjunto.</small>
  </div>
  <div id="list"></div>
  <label>Desconto do conjunto<select id="discount"><option value="1">1 ponto</option><option value="2">2 pontos</option></select></label>
  <label>Pontos a usar na simulação<input id="paid" type="number" min="0" step="any" value="2"></label>
  <small>Os primeiros 2 pontos são exclusivos de equipamento. O excedente usa pontos do personagem. Saldo inicial padrão de 10 Ag.</small>
  <div class="box" aria-live="polite"><div id="stats"></div><strong id="total"></strong><small id="extra"></small></div>
  <div class="row"><button id="save">Salvar conjunto</button><button id="clear">Novo conjunto</button></div>
  <div role="status" id="msg"></div>`;
  const el = id=>root.getElementById(id);
  const say = s=>el("msg").textContent=s;
  const read = k=>JSON.parse(localStorage.getItem("experimental:anatomia:" + k)||"[]");
  let saved=[], catalog=[], basket=[], editing=null, dirty=false;
  const selected = ()=>saved.find(x=>x.id===el("mine").value);
  const model = ()=>conjuntos[el("model").selectedIndex];
  const item = ()=>catalog[el("item").selectedIndex];
  const ok = ()=>!dirty || confirm("Descartar as alterações ainda não salvas?");
  const discount = ()=>Number(el("discount").value);
  function refreshItems(){
    const select=el("item"), last=select.value;
    select.replaceChildren();
    catalog=[];
    let locals=[];
    try { locals=read("pi-flash.equipamentos.v1"); } catch { say("Não foi possível ler os equipamentos locais."); }
    for(const [label,items,local] of [["Catálogo oficial",itens,false],["Meus equipamentos",locals,true]]){
      const group=document.createElement("optgroup");
      group.label=label;
      for(const i of items.filter(permitido)){
        const id=local?"local:"+i.id:i.id;
        catalog.push({...i,id});
        group.append(new Option(i.nome+" · "+fmt(i.custo)+" pt · "+moedas(precoItem(i)),id));
      }
      if(group.children.length) select.append(group);
    }
    if(catalog.some(i=>i.id===last))select.value=last;
    select.onchange();
  }
  el("item").onchange=()=>{
    const i=item();
    el("info").textContent=i ? [i.descricao,fmt(i.espacos)+" espaço(s)"].filter(Boolean).join(" · ") : "";
  };
  function render(){
    const list=el("list");
    list.replaceChildren();
    const groups=new Map();
    for(const i of basket) groups.set(i.id,(groups.get(i.id)||0)+1);
    for(const [id,n] of groups){
      const i=basket.find(x=>x.id===id);
      const line=document.createElement("div"), title=document.createElement("span");
      line.className="item";
      title.textContent=n+" × "+i.nome+(id.startsWith("local:")?" (local)":"")+" · "+fmt(n*i.custo)+" pt · "+moedas(n*precoItem(i));
      line.append(title);
      for(const sign of ["−","+"]){
        const b=document.createElement("button");
        b.textContent=sign;
        b.setAttribute("aria-label",(sign==="+"?"Adicionar ":"Remover ")+i.nome);
        b.onclick=()=>{
          if(sign==="+")basket.push(i);
          else basket.splice(basket.indexOf(i),1);
          change();
        };
        line.append(b);
      }
      list.append(line);
    }
    const r=calcularConjunto(basket,discount());
    el("stats").textContent="Subtotal de "+fmt(r.subtotal)+" pt · "+r.espacos+" espaço(s)";
    el("total").textContent=r.erro || "Custo final · "+fmt(r.custo)+" pt";
    const paid=el("paid"), extra=el("extra");
    if(r.erro){extra.textContent="";return;}
    if(!paid.value || !paid.validity.valid){extra.textContent="Informe pontos iguais ou superiores a zero.";return;}
    const usados=Math.min(paid.valueAsNumber,r.custo);
    const {mercado,pagar}=pagamentoInicial(basket,discount(),usados);
    extra.textContent="Valor comercial · "+moedas(mercado)+" | Na criação · "+fmt(usados)+" pt ("+fmt(Math.max(0,usados-2))+" do personagem) + "+moedas(pagar)+" | "+(pagar>1000?"Faltam ":"Sobram ")+moedas(Math.abs(1000-pagar));
  }
  el("paid").oninput=render;
  function change(){ dirty=true;say("");render(); }
  el("add").onclick=()=>{
    const i=item();
    if(!i)return;
    const previous=basket.find(x=>x.id===i.id);
    if(previous && JSON.stringify(previous)!==JSON.stringify(i)){
      say("Este equipamento mudou. Remova a versão anterior antes de adicionar a nova.");return;
    }
    basket.push(i);change();
  };
  el("discount").onchange=change;
  el("name").oninput=el("notes").oninput=()=>{dirty=true;say("");};
  function open(x,copy=false){
    if(!ok())return;
    const all=[...itens,...(x?.itensLocais||[])];
    const items=(x?.itens||[]).map(id=>all.find(i=>i.id===id));
    if(items.some(i=>!i))return say("Um equipamento deste conjunto não foi encontrado.");
    basket=items;
    editing=copy?null:x;
    dirty=copy;
    el("mode").textContent=editing?"Editando "+x.nome:"Novo conjunto inicial";
    el("save").textContent=editing?"Salvar alterações":"Salvar conjunto";
    el("name").value=x?x.nome+(copy?" (cópia)":""):"";
    el("notes").value=x?.descricao||"";
    el("discount").value=x?.desconto||1;
    say("");render();el("name").focus();
  }
  for(const x of conjuntos)el("model").add(new Option(x.nome,x.id));
  el("model").onchange=()=>{
    const x=model();
    el("description").textContent=x.itens.map(id=>itens.find(i=>i.id===id)?.nome||id).join(", ")+" · "+fmt(x.custo)+" pt com desconto.";
  };
  el("use").onclick=()=>open(model(),true);
  el("clear").onclick=()=>open(null);
  el("edit").onclick=()=>open(selected());
  el("dup").onclick=()=>open(selected(),true);
  const rows=()=>[{file:"conjuntos",data:selected()}];
  el("mine").onchange=()=>{
    el("tools").hidden=!selected();
    el("code").textContent=selected()?trecho(rows()):"";
  };
  function library(id){
    const select=el("mine");
    select.replaceChildren();
    for(const x of saved)select.add(new Option(x.nome+" · "+fmt(x.custo)+" pt",x.id));
    if(!saved.length)select.add(new Option("Nenhum conjunto salvo",""));
    if(id)select.value=id;
    select.onchange();
  }
  function persist(remove){
    try{
      const old=remove?selected():editing;
      const list=read(key);
      if(old && JSON.stringify(list.find(x=>x.id===old.id))!==JSON.stringify(old))return say("O conjunto mudou em outra aba. Recarregue a página.");
      if(remove){
        if(!confirm("Excluir “"+old.nome+"” deste navegador?"))return;
        list.splice(list.findIndex(x=>x.id===old.id),1);

      }else{
        const nome=el("name").value.trim(), descricao=el("notes").value.trim();
        if(!nome)return say("Informe o nome do conjunto.");
        const r=calcularConjunto(basket,discount());
        if(r.erro)return say(r.erro);
        const others=[...conjuntos,...list.filter(x=>x.id!==old?.id)];
        if(others.some(x=>x.nome.localeCompare(nome,"pt-BR",{sensitivity:"accent"})===0))return say("Já existe um conjunto com esse nome.");
        let id=old?.id||slug(nome);
        for(let n=2;!old && others.some(x=>x.id===id);n++)id=slug(nome)+"-"+n;
        const locais=[...new Map(basket.filter(i=>i.id.startsWith("local:")).map(i=>[i.id,i])).values()];
        const x={id,nome,...(descricao?{descricao}:{}),itens:basket.map(i=>i.id),desconto:discount(),custo:r.custo,precoCu:pagamentoInicial(basket,0,0).mercado,...(locais.length?{itensLocais:locais}:{})};
        if(old)list[list.findIndex(i=>i.id===id)]=x;
        else list.push(x);
        localStorage.setItem("experimental:anatomia:" + key,JSON.stringify(list));
        saved=list;library(id);dirty=false;open(x);
        return say("Conjunto salvo neste navegador.");
      }
      localStorage.setItem("experimental:anatomia:" + key,JSON.stringify(list));
      if(editing?.id===old.id){dirty=false;open(null);}
      saved=list;library();say("Conjunto excluído.");
    }catch{say("Não foi possível atualizar os conjuntos neste navegador.");}
  }
  el("save").onclick=()=>persist(false);
  el("remove").onclick=()=>persist(true);
  el("js").onclick=()=>baixar(selected().id+".js",modulo(rows()));
  el("txt").onclick=()=>baixar(selected().id+".txt",trecho(rows()));
  el("copy").onclick=async()=>{
    try{await navigator.clipboard.writeText(trecho(rows()));say("Código copiado.");}
    catch{el("preview").open=true;say("Copie o texto da prévia.");}
  };
  const panel=host.closest("details");
  panel.addEventListener("toggle",()=>{if(panel.open)refreshItems();});
  window.addEventListener("storage",refreshItems);
  window.addEventListener("equipamentos-alterados",refreshItems);
  el("model").onchange();
  refreshItems();
  try{saved=read(key);}catch{say("Não foi possível carregar os conjuntos.");}
  library();render();el("mode").textContent="Novo conjunto inicial";
}
if(typeof document!=="undefined"){
  const host=document.getElementById("editorConjuntos");
  if(host)iniciar(host);
}
