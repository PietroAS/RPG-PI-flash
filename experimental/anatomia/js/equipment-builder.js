import { itens, conjuntos, precoBase, precoItem, moedas, permitidoNaCriacao } from "./data/itens.js?v=controle1";
import { editorEfeitos, lerEfeitos } from "./trait-builder.js?v=equip1";
import { baixar, slug, trecho, modulo } from "./trait-export.js?v=tamanho69";

const chave="pi-flash.equipamentos.v1";
const tipos={arma:"Arma",armadura:"Armadura",escudo:"Escudo",mochila:"Mochila",acessorio:"Acessório",consumivel:"Consumível",outro:"Outro equipamento"};
const partes={cabeca:"Cabeça",tronco:"Tronco",braco_1:"Braço 1",braco_2:"Braço 2",perna_1:"Perna 1",perna_2:"Perna 2"};
const opcoes=obj=>Object.entries(obj).map(([v,t])=>`<option value="${v}">${t}</option>`).join("");
const fmt=v=>Number.isFinite(v)?v.toLocaleString("pt-BR"):"a definir";

export function calcularItem(m) {
  const r={custo:m.manual,espacos:m.espacos};
  if(m.tipo==="arma"){
    const dano=m.classe==="avancada"?3:m.classe==="boa"?2:1;
    r.ataques={penetrante:dano/2,normal:dano,pesado:dano*2};
    if(m.magico || m.classe==="avancada") r.custo=3;
    else if(m.classe==="boa") r.custo=2;
    else if(m.classe==="simples") r.custo=1;
  }
  if(m.tipo==="armadura"){
    const n=m.partes.length;
    r.armadura={improvisada:0.5,simples:1,boa:2,pesada:3}[m.classe];
    if(m.duravel) r.durabilidade=30*r.armadura;
    if(m.magico || m.classe==="pesada") r.custo=3*n;
    else if(m.classe==="boa") r.custo=1.5*n;
    else if(m.classe==="simples") r.custo=0.5*n;
    if(m.classe==="pesada"){
      r.pecasPesadas=n;
      r.espacos=Math.ceil(n/3);
    }
  }
  if(m.tipo==="escudo"){
    r.defesa={pequeno:"1d4",medio:"1d6",grande:"1d8"}[m.tamanho];
    r.espacos=m.tamanho==="grande"?2:1;
  }
  return r;
}

function iniciar(host){
  const root=host.attachShadow({mode:"open"});
  root.innerHTML=`
    <style>
      :host{display:block;max-width:960px;margin:1rem auto;line-height:1.45;color:var(--cor-texto)}
      *{box-sizing:border-box;min-width:0}
      [hidden]{display:none!important}
      form,section{display:grid;gap:.85rem}
      .grid,.checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:.65rem}
      .row{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center}
      label,legend,summary{font-weight:600;display:block}
      summary{cursor:pointer;display:list-item}
      fieldset,.box{border:1px solid var(--cor-borda);border-radius:8px;padding:.8rem;margin:0}
      select,input,textarea,button{font:inherit;font-weight:400;background:var(--cor-ficha);color:inherit;border:1px solid var(--cor-borda);border-radius:6px;padding:.45rem}
      select,input:not([type=checkbox]),textarea{width:100%;display:block;margin:.2rem 0}
      input[type=checkbox]{accent-color:#23664e}
      button{cursor:pointer}
      button[type=submit]{background:#23664e;color:white;font-weight:bold}
      #remove{color:#cc5858}
      small{display:block;font-weight:400}
      .checks label,.row label{font-weight:400}
      .preview,.activeConditions,.when,.fields details{margin:.5rem 0}
      .activeConditions button{margin-left:.5rem}
      output{font-weight:bold}
      footer{position:sticky;bottom:0;z-index:2;background:var(--cor-ficha);padding:.55rem 0;border-top:1px solid var(--cor-borda)}
      footer .row{margin-top:.45rem}
      #msg{overflow-wrap:anywhere}
      pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:16rem;overflow:auto}
    </style>
    <details class="box">
      <summary>Consultar catálogo oficial e conjuntos</summary>
      <label>Equipamento<select id="modelo"></select></label>
      <button type="button" id="usar">Usar como modelo</button>
      <small>Salve uma cópia para personalizar o item neste navegador.</small>
      <div id="sets"></div>
    </details>
    <form>
      <div class="box">
        <label>Meus equipamentos<select id="saved"><option value="">Novo equipamento</option></select></label>
        <div class="row" id="actions" hidden>
          <button type="button" id="dup">Duplicar</button>
          <button type="button" id="remove">Excluir</button>
          <button type="button" id="copy">Copiar código</button>
          <button type="button" id="js">Baixar .JS</button>
          <button type="button" id="txt">Baixar .TXT</button>
          <button type="button" id="all">Exportar todos .JS</button>
        </div>
        <details id="source" hidden><summary>Ver código salvo</summary><pre></pre></details>
      </div>
      <div class="grid">
        <label>Nome do equipamento<input id="nome" maxlength="90" required placeholder="Ex. Espada de cinzas"></label>
        <label>Tipo de equipamento<select id="tipo">${opcoes(tipos)}</select></label>
        <label>Material (opcional)<input id="material" maxlength="80" placeholder="Ex. Aço"></label>
      </div>
      <label><input id="magico" type="checkbox"> Equipamento mágico</label>
      <label><input id="especial" type="checkbox"> Equipamento especial (só na campanha)</label>
      <section id="weapon" class="grid">
        <label>Construção da arma<select id="weaponClass">${opcoes({simples:"Simples",improvisada:"Improvisada",boa:"Mediana ou boa",avancada:"Avançada ou complexa"})}</select></label>
        <label>Categoria<select id="categoria">${opcoes({leve:"Leve",media:"Média",pesada:"Pesada"})}</select></label>
        <label>Empunhadura<select id="maos"><option value="1">Uma mão</option><option value="2">Duas mãos</option></select></label>
        <label>Alcance<select id="alcance">${opcoes({curta:"Curta · 0 a 3 m",media:"Média · 4 a 10 m",longa:"Longa · 11 a 25 m",muito_longa:"Muito longa · 26 m ou mais"})}</select></label>
      </section>
      <section id="armor" hidden>
        <label>Proteção<select id="armorClass">${opcoes({simples:"Simples ou rústica",improvisada:"Improvisada",boa:"Mediana ou boa",pesada:"Pesada ou complexa"})}</select></label>
        <fieldset><legend>Partes protegidas</legend><div class="checks">
          ${Object.entries(partes).map(([id,n])=>`<label><input class="part" type="checkbox" value="${id}"> ${n}</label>`).join("")}
        </div></fieldset>
        <label><input id="duravel" type="checkbox"> Usar durabilidade opcional (30 × proteção)</label>
      </section>
      <label id="shield" hidden>Tamanho do escudo<select id="tamanho">${opcoes({pequeno:"Pequeno",medio:"Médio",grande:"Grande"})}</select></label>
      <section id="bag" hidden>
        <label>Capacidade da mochila<input id="capacidade" type="number" min="1" step="1" value="15" required></label>
        <small>Um item pequeno ocupa 1 espaço na mochila. Um médio ocupa 2.</small>
      </section>
      <label id="consumable" hidden>Usos antes de acabar<input type="number" id="usos" min="1" value="1" required></label>
      <div class="grid">
        <label id="manualRow">Custo em pontos<input id="manual" type="number" step="any" min="0" required placeholder="Combinar com o mestre"><small>A tabela não fixa o preço deste item.</small></label>
        <label>Espaços de equipamento<input id="slots" type="number" min="0" value="1" required><small id="slotInfo"></small></label>
      </div>
      <div class="box"><strong id="stats"></strong><small id="notes"></small></div>
      <label>Descrição e regras especiais<textarea id="descricao" rows="2" placeholder="Como se usa? Há algum requisito ou restrição?"></textarea></label>
      <div id="effects"></div>
      <button type="button" id="addEffect">+ Adicionar efeito na ficha</button>
      <label>Preço personalizado (Cu)<input id="precoCu" type="number" min="0" step="1" placeholder="Automático"><small>Deixe vazio para usar 250 Cu por ponto.</small></label>
      <div id="precos" aria-live="polite"></div>
      <small>O custo considera o item básico. Combine efeitos adicionais com o mestre. Os itens ficam neste navegador e os efeitos ainda são aplicados manualmente.</small>
      <footer>
        <output></output>
        <div class="row"><button type="submit">Salvar equipamento</button><button type="button" id="new">Novo equipamento</button></div>
        <small role="status" id="msg"></small>
      </footer>
    </form>`;
  const q=s=>root.querySelector(s), field=id=>q("#"+id);
  const form=q("form"), saved=field("saved"), boxes=[...root.querySelectorAll(".part")];
  const effects=editorEfeitos(root,{value:"equipamento"});
  const say=t=>field("msg").textContent=t;
  let lista=[],current="",dirty=false;
  const read=()=>JSON.parse(localStorage.getItem("experimental:anatomia:" + chave)||"[]").map(i=>
    ["arma","armadura"].includes(i.tipo) ? {...i,...calcularItem(i)} : i);
  const data=()=>{
    const value=id=>field(id).value.trim(),checked=id=>field(id).checked;
    const tipo=value("tipo");
    const m={nome:value("nome"),tipo,magico:checked("magico"),especial:checked("especial"),material:value("material"),descricao:value("descricao")};
    if(tipo==="arma") Object.assign(m,{classe:value("weaponClass"),categoria:value("categoria"),maos:+value("maos"),alcance:value("alcance")});
    if(tipo==="armadura") Object.assign(m,{classe:value("armorClass"),partes:boxes.filter(b=>b.checked).map(b=>b.value),duravel:checked("duravel")});
    if(tipo==="escudo") m.tamanho=value("tamanho");
    if(tipo==="mochila") m.capacidade=+value("capacidade");
    if(tipo==="consumivel") m.usos=+value("usos");
    if(value("precoCu")!=="") m.precoCu=field("precoCu").valueAsNumber;
    const base=calcularItem(m);
    if(base.custo===undefined) m.manual=field("manual").valueAsNumber;
    if(base.espacos===undefined) m.espacos=field("slots").valueAsNumber;
    return {...m,...calcularItem(m)};
  };
  function preview(){
    const m=data(), t=m.tipo;
    for(const [id,type] of Object.entries({weapon:"arma",armor:"armadura",bag:"mochila",shield:"escudo",consumable:"consumivel"})){
      field(id).hidden=t!==type;
      field(id).querySelectorAll("input,select").forEach(x=>x.disabled=t!==type);
    }
    field("manualRow").hidden=field("manual").disabled=!("manual" in m);
    const heavy=t==="armadura" && m.classe==="pesada";
    const locked=heavy || t==="escudo";
    const slots=field("slots");
    if(locked) slots.value=m.espacos;
    else if(slots.disabled) slots.value=1;
    slots.disabled=locked;
    field("slotInfo").textContent=heavy?"Cada parte conta como uma peça. Agrupe as pesadas de 3 em 3 no conjunto.":locked?"Definido pelo tamanho.":"Ajuste de acordo com a mesa.";
    const a=m.ataques;
    let stats=tipos[t], notes="";
    if(a){
      stats="Dano · Penetrante "+fmt(a.penetrante)+" · Normal "+a.normal+" · Pesado "+a.pesado;
      notes="Penetrante ignora armadura. Pesado custa 2 ações e tem desvantagem no acerto.";
    }
    if(t==="armadura"){
      stats=m.partes.length?fmt(m.armadura)+" AR por parte · "+m.partes.map(x=>partes[x]).join(", "):"Escolha ao menos uma parte protegida.";
      notes=(m.duravel?"Durabilidade por peça · "+m.durabilidade+". ":"")+(heavy?"Para o custo, a peça pesada conta como avançada. ":"")+(m.manual===undefined?fmt(m.magico||heavy?3:m.classe==="boa"?1.5:0.5)+" ponto(s) por parte.":"Custo total definido pela mesa.");
    }
    if(m.defesa){stats="Defesa +"+m.defesa;notes=m.tamanho==="grande"?"Impede a esquiva.":"Escolha entre defender com o escudo ou esquivar.";}
    if(t==="mochila") stats="Até "+m.capacidade+" itens pequenos ou "+Math.floor(m.capacidade/2)+" médios.";
    if(t==="consumivel") stats=fmt(m.usos)+" uso(s) por unidade";
    field("stats").textContent=stats;field("notes").textContent=(permitidoNaCriacao(m)?"Disponível na criação. ":"Só durante a campanha. ")+notes;
    field("precos").textContent="Preço base · "+moedas(precoBase(m.custo))+" | Preço final · "+(field("precoCu").validity.valid?moedas(precoItem(m)):"Informe um valor inteiro em Cu.");
    q("output").textContent="Custo · "+fmt(m.custo)+" pt · Espaços · "+fmt(slots.valueAsNumber);
  }
  function open(item,duplicate=false){
    form.reset();effects.clear();dirty=duplicate;
    current=duplicate?"":item?.id||"";
    saved.replaceChildren(new Option("Novo equipamento",""));
    for(const x of lista) saved.add(new Option(x.nome+" · "+tipos[x.tipo],x.id));
    saved.value=current;
    field("slots").disabled=false;
    if(item){
      for(const id of ["precoCu","nome","material","descricao","tipo","categoria","maos","alcance","manual","tamanho","capacidade","usos"])
        if(item[id]!=null) field(id).value=item[id];
      if(duplicate) field("nome").value+=" (cópia)";
      if(item.classe) field(item.tipo==="arma"?"weaponClass":"armorClass").value=item.classe;
      for(const b of boxes)b.checked=item.partes?.includes(b.value)||false;
      field("magico").checked=item.magico;
      field("especial").checked=!!item.especial;
      field("duravel").checked=!!item.duravel;
      field("slots").value=item.espacos;
      item.efeitos.forEach(e=>effects.add(e));
    }
    field("actions").hidden=field("source").hidden=!current;
    q("pre").textContent=current?trecho([{data:item}]):"";
    q("button[type=submit]").textContent=current?"Salvar alterações":"Salvar equipamento";
    preview();say("");
  }
  const ok=()=>!dirty || confirm("Descartar as alterações ainda não salvas?");
  const modelo=field("modelo");
  for(const item of itens) modelo.add(new Option(item.nome+" · "+fmt(item.custo)+" pt · "+moedas(precoItem(item)),item.id));
  field("usar").onclick=()=>{
    if(!ok())return;
    const item=itens.find(x=>x.id===modelo.value);
    open(structuredClone(item),true);
    if(!lista.some(x=>x.nome===item.nome)) field("nome").value=item.nome;
    field("nome").focus();
  };
  for(const conjunto of conjuntos){
    const panel=document.createElement("details");
    const title=document.createElement("summary");
    title.textContent="Conjunto "+conjunto.nome+" · "+fmt(conjunto.custo)+" pt";
    panel.append(title);
    for(const id of conjunto.itens){
      const item=itens.find(x=>x.id===id) || conjunto.itensLocais?.find(x=>x.id===id);
      const line=document.createElement("div");
      line.textContent=item.nome+" · "+fmt(item.custo)+" pt · "+moedas(precoItem(item));
      panel.append(line);
    }
    const info=document.createElement("small");
    info.textContent="Desconto de "+fmt(conjunto.desconto)+" pt já incluído. Usando os 2 pontos iniciais, faltam "+fmt(Math.max(0,conjunto.custo-2))+" pt.";
    panel.append(info);
    field("sets").append(panel);
  }
  const selected=()=>lista.find(x=>x.id===current);
  saved.onchange=()=>{if(ok())open(lista.find(x=>x.id===saved.value));else saved.value=current;};
  form.oninput=e=>{if(e.target!==saved){dirty=true;preview();say("");}};
  form.addEventListener("click",e=>{if(e.target.closest("#effects,#addEffect"))dirty=true;});
  field("new").onclick=()=>{if(ok())open();};
  field("dup").onclick=()=>{if(ok())open(selected(),true);};
  function persist(remove){
    try {
      const list=read(), previous=list.find(x=>x.id===current);
      if(current && (!previous || JSON.stringify(previous)!==JSON.stringify(selected())))return say("Este item mudou em outra aba. Recarregue a página.");
      let item;
      if(remove){
        if(!previous || !confirm("Excluir “"+previous.nome+"” deste navegador?"))return;
        list.splice(list.indexOf(previous),1);
      } else {
        item=data();
        if(!item.nome)return say("Informe o nome do equipamento.");
        if(item.partes && !item.partes.length)return say("Escolha pelo menos uma parte protegida.");
        if(list.some(x=>x.id!==current && x.nome.localeCompare(item.nome,"pt-BR",{sensitivity:"accent"})===0))return say("Já existe um equipamento com esse nome.");
        try {item.efeitos=lerEfeitos(effects);} catch(err){return say(err.message);}
        item.id=current || slug(item.nome);
        for(let n=2;!current && list.some(x=>x.id===item.id);n++)item.id=slug(item.nome)+"-"+n;
        if(previous)list[list.indexOf(previous)]=item;else list.push(item);
      }
      localStorage.setItem("experimental:anatomia:" + chave,JSON.stringify(list));
      window.dispatchEvent(new Event("equipamentos-alterados"));
      lista=list;open(item);say(remove?"Equipamento excluído.":"Equipamento salvo neste navegador.");
    }catch{say("Falha ao acessar o catálogo local. Confira o armazenamento do navegador.");}
  }
  form.onsubmit=e=>{e.preventDefault();persist(false);};
  field("remove").onclick=()=>persist(true);
  const rows=items=>items.map(data=>({file:"equipment",data}));
  field("copy").onclick=async()=>{
    try{await navigator.clipboard.writeText(q("pre").textContent);say("Código salvo copiado.");}
    catch{field("source").open=true;say("Selecione o código na prévia.");}
  };
  field("js").onclick=()=>baixar(current+".js",modulo(rows([selected()])));
  field("txt").onclick=()=>baixar(current+".txt",trecho(rows([selected()])));
  field("all").onclick=()=>baixar("equipamentos.js",modulo(rows(lista)));
  preview();
  try{lista=read();open();}catch{say("Não foi possível carregar os equipamentos locais.");}
}

if(typeof document!=="undefined"){
  const host=document.getElementById("editorEquipamentos");
  if(host)iniciar(host);
}
