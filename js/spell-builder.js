const key = "pi-flash.magias.v1";
const tipos = ["Dano","Cura","Controle","Utilidade"];
const numeros = ["mana","base","extra","alvos","area","alcance","intervalo"];
const fmt = n => n.toLocaleString("pt-BR",{maximumFractionDigits:4});

export function calcularMagia(m) {
  const ataque = m.tipos.includes("Dano");
  const custos = {
    "Dano extra": ataque ? m.extra : 0,
    "Poderosa": m.poderosa ? 2 : 0,
    "Rápida": m.rapida ? 2 : 0,
    "Alvos": m.alvos,
    "Área": 3*m.area,
    "Alcance": m.alcance,
    "Tipos extras": Math.max(0,m.tipos.length-1)
  };
  const adicional = Object.values(custos).reduce((a,b)=>a+b,0);
  return {custos, adicional, mana:m.mana+adicional, pa:m.rapida?0:1,
    dano:ataque ? (m.base+m.extra)*(m.poderosa?2:1)*(m.rapida?0.5:1) : null};
}

function iniciar(host) {
  const root = host.attachShadow({mode:"open"});
  const numero = (name,title,initial="0",min=0,step=1) =>
    `<label>${title}<input type="number" name="${name}" min="${min}" step="${step}" value="${initial}" required></label>`;
  root.innerHTML = `
    <style>
      :host{display:block;max-width:960px;margin:1rem auto}
      *{box-sizing:border-box}
      .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:.8rem}
      label,legend{display:block;font-weight:bold}
      select,input,textarea,button{font:inherit;padding:.45rem;border-radius:6px;border:1px solid var(--cor-borda);background:var(--cor-ficha);color:inherit}
      input:not([type=checkbox]),textarea,select{width:100%;display:block;font-weight:400;margin-top:.25rem}
      input[type=checkbox]{accent-color:#23664e}
      fieldset{min-width:0;border:1px solid var(--cor-borda);border-radius:8px;padding:.7rem;margin:0}
      form{display:grid;gap:.9rem}
      .row{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
      .row label{font-weight:normal;cursor:pointer}
      small{display:block;line-height:1.5}
      button{cursor:pointer}
      button[type=submit]{background:#23664e;color:white;font-weight:bold}
      #delete{background:#932f33;color:white}
      footer{position:sticky;bottom:0;background:var(--cor-ficha);padding:.6rem 0;border-top:1px solid var(--cor-borda)}
      output{font-weight:bold}
      [hidden]{display:none}
    </style>
    <form>
      <label>Minhas magias<select name="modelo"><option value="">Nova magia</option></select></label>
      <div class="grid">
        <label>Nome da magia<input name="nome" required maxlength="80"></label>
        <label>Escola (opcional)<input name="escola" maxlength="80"></label>
        <label>Especialização<select name="especializacao"><option value="">A definir</option></select></label>
      </div>
      <small>Mente + especialização contra o atributo do defensor. Descreva eventuais exceções abaixo.</small>
      <label>Descrição e efeitos<textarea name="descricao" rows="3" required placeholder="O que acontece, por quanto tempo e como resistir?"></textarea></label>
      <fieldset><legend>Tipos · +1 por tipo extra</legend><div class="row">
        ${tipos.map(t=>`<label><input type="checkbox" name="tipo" value="${t}" ${t==="Dano"?"checked":""}> ${t}</label>`).join("")}
      </div></fieldset>
      <div class="grid">
        ${numero("mana","Mana base","")}
        ${numero("base","Dano base","",0,"any")}
        ${numero("extra","Dano extra (+1 por ponto)")}
      </div>
      <div class="grid">
        ${numero("alvos","Alvos adicionais (+1 cada)")}
        ${numero("area","Área (+3 por zona)")}
        ${numero("alcance","Alcance extra (+1 por zona)")}
      </div>
      <fieldset><legend>Conjuração</legend>
        <div class="row">
          <label><input type="checkbox" name="poderosa"> Poderosa (+2) · dano ×2, rodada inteira</label>
          <label><input type="checkbox" name="rapida"> Rápida (+2) · metade do dano, 0 PA</label>
        </div>
        ${numero("intervalo","A cada quantos turnos?","",1)}
      </fieldset>
      <small>Defina os valores base com o mestre. Esta prévia soma os modificadores à mana e não consome recursos da ficha.</small>
      <small id="conta"></small>
      <footer>
        <output></output>
        <small id="resumo"></small>
        <div class="row">
          <button type="submit">Salvar magia</button>
          <button type="button" id="new">Nova magia</button>
          <button type="button" id="delete" hidden>Excluir magia</button>
        </div>
        <small role="status"></small>
      </footer>
    </form>`;
  const get = s => root.querySelector(s);
  const form = get("form"), f = form.elements, status = get("[role=status]");
  const modelo = f.modelo, boxes = [...root.querySelectorAll('[name=tipo]')];
  for (const label of document.querySelectorAll("#especializacoes label[for]")) {
    f.especializacao.add(new Option(label.textContent.split("(")[0].trim(),label.htmlFor));
  }
  function read() {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(list)) throw Error();
    return list;
  }
  function dados() {
    const m = {nome:f.nome.value.trim(), escola:f.escola.value.trim(), descricao:f.descricao.value.trim(),
      especializacao:f.especializacao.value, tipos:boxes.filter(b=>b.checked).map(b=>b.value),
      poderosa:f.poderosa.checked, rapida:f.rapida.checked};
    for (const k of numeros) m[k] = f[k].disabled ? 0 : f[k].valueAsNumber;
    return m;
  }
  function preview() {
    status.textContent = "";
    const ataque = boxes[0].checked;
    for (const k of ["base","extra","intervalo"]) {
      f[k].disabled = k==="intervalo" ? !f.rapida.checked : !ataque;
      f[k].parentElement.hidden = f[k].disabled;
    }
    const m = dados(), c = calcularMagia(m);
    boxes[0].setCustomValidity(m.tipos.length?"":"Escolha pelo menos um tipo.");
    const parts = Object.entries(c.custos).filter(([,v])=>v>0).map(([k,v])=>k+" +"+v);
    get("#conta").textContent = parts.join(" · ");
    const valid = k => f[k].disabled || f[k].validity.valid;
    const ready = m.tipos.length && ["extra","area","alcance","alvos"].every(valid);
    get("output").textContent = !ready ? "Confira os tipos e modificadores."
      : (valid("mana") ? m.mana+" base + "+c.adicional+" extras = "+c.mana+" mana" : "Modificadores +"+c.adicional+" mana")
        +" · "+c.pa+" PA";
    const notes = [];
    if (ataque && valid("base") && valid("extra")) notes.push("Dano "+fmt(c.dano)+" · Crítico "+fmt(2*c.dano)+" (ignora metade da armadura)");
    if (m.poderosa) notes.push("Rodada inteira");
    if (m.rapida && valid("intervalo")) notes.push("Intervalo de "+m.intervalo+" turno(s)");
    get("#resumo").textContent = notes.join(" · ");
    get("#delete").hidden = !modelo.value;
    get("button[type=submit]").textContent = modelo.value ? "Salvar alterações" : "Salvar magia";
  }
  function show(list,id="") {
    form.reset();
    modelo.replaceChildren(new Option("Nova magia",""));
    for (const m of list) modelo.add(new Option(m.nome,m.id));
    const item = list.find(m=>m.id===id);
    if (item) {
      modelo.value = id;
      for (const k of ["nome","escola","descricao","especializacao",...numeros]) f[k].value=item[k];
      for (const k of ["poderosa","rapida"]) f[k].checked=item[k];
      for (const box of boxes) box.checked=item.tipos.includes(box.value);
      if (!item.rapida) f.intervalo.value="";
    }
    preview();
  }
  function persist(action) {
    try {
      const list=read(), id=modelo.value, i=list.findIndex(m=>m.id===id);
      if (action==="load") return show(list,id);
      if (action==="new") return show(list);
      if (id && i<0) return status.textContent="Magia removida em outra aba. Recarregue a página.";
      if (action==="delete") {
        if (!id || !confirm("Excluir a magia “"+list[i].nome+"” deste navegador?")) return;
        list.splice(i,1);
        localStorage.setItem(key,JSON.stringify(list));
        show(list);
        status.textContent="Magia excluída.";
        return;
      }
      const m=dados();
      if (!m.nome || !m.descricao) return status.textContent="Preencha o nome e a descrição.";
      if (list.some(x=>x.id!==id && x.nome.localeCompare(m.nome,"pt-BR",{sensitivity:"accent"})===0))
        return status.textContent="Já existe uma magia com esse nome.";
      m.id=id || crypto.randomUUID();
      if (id) list[i]=m;
      else list.push(m);
      localStorage.setItem(key,JSON.stringify(list));
      show(list,m.id);
      status.textContent="Magia salva neste navegador.";
    } catch {
      status.textContent="Não foi possível acessar o catálogo de magias neste navegador.";
    }
  }
  modelo.onchange=()=>persist("load");
  form.oninput=preview;
  form.onsubmit=e=>{e.preventDefault();persist("save");};
  get("#new").onclick=()=>{persist("new");f.nome.focus();};
  get("#delete").onclick=()=>persist("delete");
  preview();
  persist("load");
}

if (typeof document !== "undefined") {
  const host=document.getElementById("editorMagias");
  if (host) iniciar(host);
}
