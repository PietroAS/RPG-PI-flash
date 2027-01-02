const normalizar = s=>String(s??"").trim().replace(/\s+/g," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const limite = t=>t.repeticoes?.permitido ? (t.repeticoes.maximo??Infinity) : 1;
const tipos = {compras:"Vantagens pessoais",pessoais:"Desvantagens pessoais"};
const criar=(tag,texto)=>{const el=document.createElement(tag);el.textContent=texto;return el};

export function migrar(p){
  p.compras??=[];
  p.pessoais=p.pessoais.map(k=>typeof k==="string"?{id:k,valores:Object.fromEntries(
    Object.entries(p.escolhas).filter(([nome])=>nome.startsWith(k+".")).map(([nome,v])=>[nome.slice(k.length+1),v])
  )}:k);
  p.versao=2;
}

export function impedimento(t,lista){
  const anteriores=lista.filter(x=>x.id===t.id);
  if(anteriores.length>=limite(t))return "Limite de "+limite(t)+" atingido, incluindo a raça.";
  const conflito=lista.find(x=>t.incompativeis?.includes(x.id)||x.incompativeis?.includes(t.id));
  if(conflito)return "Incompatível com "+conflito.nome+".";
  for(const a of t.parametros||[]){
    const v=t.valores[a.id];
    if(a.obrigatorio&&!normalizar(v))return "Preencha "+a.nome+".";
    if(v&&a.opcoes&&!a.opcoes.includes(v))return "Revise "+a.nome+".";
  }
  if(t.parametros?.length && anteriores.some(x=>t.parametros.every(a=>normalizar(t.valores[a.id])===normalizar(x.valores?.[a.id]))))
    return "Escolha parâmetros diferentes para repetir este traço.";
  return "";
}

export function avaliar(p,cat,raciais){
  const todos=raciais.map(t=>({...t,valores:Object.fromEntries((t.parametros||[]).map(a=>[a.id,p.escolhas[t.id+"."+a.id]]))}));
  const dados={compras:[],pessoais:[],erros:[],avisos:[],todos};
  for(const tipo of Object.keys(tipos)){
    const catalogo=tipo==="compras"?cat.benefits:cat.disadvantages;
    for(const item of p[tipo]){
      const t=catalogo.find(x=>x.id===item.id&&x.categoria!=="Racial");
      if(!t){dados.erros.push("Remova o traço indisponível em "+tipos[tipo]+".");continue}
      const atual={...t,valores:item.valores};
      const motivo=impedimento(atual,todos);
      if(motivo)dados.erros.push(t.nome+" · "+motivo);
      dados[tipo].push(atual);
      todos.push(atual);
    }
  }
  // Pares para revisão da mesa, sem impor novas proibições.
  for(const [a,b] of [["corajoso","medroso"],["cego","visao-aguçada"],["cego","miopia"],["mudo","voz-encantadora"],["resistencia-magica","vulneravel-a-magia"]]){
    const x=todos.find(t=>t.id===a),y=todos.find(t=>t.id===b);
    if(x&&y)dados.avisos.push("Confira com a mesa como combinar "+x.nome+" e "+y.nome+".");
  }
  return dados;
}

function campos(host,t,valores,alterar){
  for(const a of t.parametros||[]){
    const label=criar("label",a.nome+(a.obrigatorio?"":" (opcional)"));
    const input=document.createElement(a.tipo==="selecao"?"select":"input");
    if(a.tipo==="selecao"){
      input.add(new Option("Selecione…",""));
      for(const v of a.opcoes)input.add(new Option(v,v));
    }
    input.value=valores[a.id]||"";
    input.oninput=()=>{valores[a.id]=input.value.trim();alterar()};
    label.append(input);host.append(label);
  }
}

export function painel(host,tipo,contexto,alterar){
  const positivo=tipo==="compras";
  const titulo=tipos[tipo];
  host.innerHTML=`<summary></summary>
    <small>${positivo?"O custo é descontado do saldo.":"Até 5 pontos de crédito, separados das desvantagens raciais."}</small>
    <div class="selecionados"></div>
    <div class="grid filtros">
      <label>Buscar por nome<input type="search" placeholder="Digite parte do nome"></label>
      <label>Categoria<select class="categoria"></select></label>
      <label>Custo<select class="custo"></select></label>
    </div>
    <label class="lista">Catálogo<select size="5"></select></label>
    <div class="previa"><strong></strong><p></p><div class="grid"></div>
      <div class="row"><button type="button">Adicionar</button><small aria-live="polite"></small></div>
    </div>`;
  const q=s=>host.querySelector(s);
  const busca=q("input"),categoria=q(".categoria"),custo=q(".custo"),lista=q(".lista select");
  const adicionar=q(".previa button");
  let catalogo=[],alvo,rascunho={},dados;
  function atualizar(d){
    dados=d;
    const total=d[tipo].reduce((s,t)=>s+t.custo,0);
    q("summary").textContent=titulo+" · "+d[tipo].length+" · "+(positivo?"−"+total:"+"+total+"/5")+" pt";
    const motivo=!alvo?"Nenhum resultado.":impedimento({...alvo,valores:rascunho},d.todos)||
      (!positivo&&total+alvo.custo>5?"Ultrapassa o limite de 5 pontos.":"");
    adicionar.disabled=!!motivo;
    q(".previa small").textContent=motivo;
  }
  function visualizar(){
    alvo=catalogo.find(t=>t.id===lista.value);
    rascunho={};
    q(".previa .grid").replaceChildren();
    q(".previa strong").textContent=alvo?alvo.nome+" · "+alvo.categoria+" · "+alvo.custo+" pt":"";
    q(".previa p").textContent=alvo?.descricao||"";
    if(alvo)campos(q(".previa .grid"),alvo,rascunho,()=>atualizar(dados));
    atualizar(dados);
  }
  function filtrar(){
    const antes=lista.value;
    lista.replaceChildren();
    for(const t of catalogo){
      if(categoria.value&&t.categoria!==categoria.value||custo.value&&t.custo!==+custo.value||
          !normalizar(t.nome).includes(normalizar(busca.value)))continue;
      lista.add(new Option(t.nome+" · "+t.custo+" pt"+(t.numero?"":" · local"),t.id));
    }
    if([...lista.options].some(o=>o.value===antes))lista.value=antes;
    else if(lista.options.length)lista.selectedIndex=0;
    visualizar();
  }
  function selecionados(){
    const {p}=contexto();
    const host=q(".selecionados");
    host.replaceChildren();
    p[tipo].forEach((item,i)=>{
      const t=catalogo.find(x=>x.id===item.id);
      const card=criar("article",""),linha=criar("div",""),b=criar("button","Remover");
      linha.className="row";b.type="button";
      b.onclick=()=>{p[tipo].splice(i,1);selecionados();alterar()};
      linha.append(criar("strong",t?t.nome+" · "+t.custo+" pt":"Traço indisponível"),b);
      card.append(linha);
      if(t){
        card.append(criar("small",t.descricao));
        campos(card,t,item.valores,alterar);
      }
      host.append(card);
    });
  }
  adicionar.onclick=()=>{
    if(!alvo||adicionar.disabled)return;
    contexto().p[tipo].push({id:alvo.id,valores:{...rascunho}});
    selecionados();alterar();visualizar();
  };
  busca.oninput=categoria.onchange=custo.onchange=filtrar;
  lista.onchange=visualizar;
  function montar(d){
    dados=d;
    const {cat}=contexto();
    catalogo=(positivo?cat.benefits:cat.disadvantages).filter(t=>t.categoria!=="Racial")
      .sort((a,b)=>a.nome.localeCompare(b.nome,"pt-BR"));
    for(const [campo,opcoes] of [[categoria,[...new Set(catalogo.map(t=>t.categoria))].sort()],[custo,[...new Set(catalogo.map(t=>t.custo))].sort((a,b)=>a-b)]]){
      const v=campo.value;
      campo.replaceChildren(new Option(campo===categoria?"Todas":"Todos",""));
      for(const x of opcoes)campo.add(new Option(x+(campo===custo?" pt":""),x));
      if(opcoes.some(x=>String(x)===v))campo.value=v;
    }
    selecionados();filtrar();
  }
  return {montar,atualizar};
}
