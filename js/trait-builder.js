const storageKey = "pi-flash.tracos.v1";
const names = {vantagens:"Vantagem", desvantagens:"Desvantagem", skill:"Habilidade única racial"};
const normalize = text => text.trim().toLocaleLowerCase("pt-BR");

function read() {
  const entries = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (!Array.isArray(entries)) throw Error("Catálogo inválido");
  return entries;
}

export function iniciarTracos(catalogs, onSave) {
  const host = document.getElementById("editorTracos");
  if (!host) return () => {};
  const panel = host.closest("details");
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
    <style>
      :host {display:block;max-width:960px;margin:1rem auto;clear:both}
      * {box-sizing:border-box}
      .grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:.85rem}
      label {display:block;font-weight:bold;margin:.5rem 0}
      select,input,textarea,button {font:inherit;border:1px solid var(--cor-borda);border-radius:6px;padding:.45rem}
      select,input,textarea {display:block;width:100%;font-weight:normal;background:var(--cor-ficha);color:inherit}
      textarea {resize:vertical}
      button {cursor:pointer;color:inherit;background:transparent}
      button[type=submit] {background:#23664e;color:white;font-weight:bold}
      footer {display:flex;gap:.6rem;flex-wrap:wrap;margin:.8rem 0}
      small {display:block;line-height:1.4}
      [role=alert] {font-weight:bold}
    </style>
    <form>
      <div class="grid">
        <label>Tipo de criação<select id="kind"></select></label>
        <label>Nome da criação<input id="title" required maxlength="80"></label>
      </div>
      <div class="grid">
        <label>Categoria<select id="category"></select></label>
        <label>Pontos<input id="points" type="number" min="1" step="1" required value="1"></label>
      </div>
      <small id="hint"></small>
      <label>Descrição do efeito<textarea required rows="3" maxlength="1500" placeholder="Ex. Recebe +2 em testes de percepção debaixo d’água."></textarea></label>
      <label>Escolha ao usar<select id="mode">
        <option value="">Sem parâmetro</option><option value="texto">Texto livre</option>
        <option value="selecao">Lista de opções</option>
      </select></label>
      <div id="parameter" hidden>
        <label>Nome do parâmetro<input id="field" maxlength="60" placeholder="Ex. Elemento"></label>
        <label id="values">Opções separadas por vírgula<input id="choices" maxlength="500" placeholder="Fogo, Água, Terra, Ar"></label>
      </div>
      <small>As criações ficam neste navegador. Os efeitos descritos são aplicados manualmente.</small>
      <p role="alert"></p>
      <footer><button type="submit">Salvar criação</button><button type="button">Cancelar</button></footer>
    </form>`;
  const get = s => root.querySelector(s);
  const form = get("form"), kind = get("#kind"), category = get("#category");
  const points = get("#points"), mode = get("#mode"), error = get("[role=alert]");
  for (const [id,label] of Object.entries(names)) kind.add(new Option(label,id));
  try {
    for (const {type,item} of read()) {
      if (Object.hasOwn(catalogs,type) && item?.nome && Array.isArray(item.parametros)
          && Number.isSafeInteger(item.custo) && item.custo > 0) catalogs[type].push(item);
    }
  } catch {
    error.textContent = "Não foi possível carregar o catálogo local.";
  }

  function configure() {
    const unique = kind.value === "skill";
    category.replaceChildren();
    const categories = unique ? ["Racial"] : new Set(catalogs[kind.value].map(item => item.categoria));
    for (const name of categories) category.add(new Option(name,name));
    category.disabled = points.disabled = unique;
    if (unique) points.value = 1;
    get("#hint").textContent = unique
      ? "Vale 1 ponto e ocupa o espaço de habilidade única. Não altera o custo da raça."
      : kind.value === "vantagens" ? "Soma pontos ao custo da raça."
      : "Subtrai pontos do custo da raça. A categoria Racial é exclusiva das raças.";
  }
  function parameter() {
    get("#parameter").hidden = !mode.value;
    get("#field").required = !!mode.value;
    get("#values").hidden = mode.value !== "selecao";
    get("#choices").required = mode.value === "selecao";
  }
  kind.onchange = configure;
  mode.onchange = parameter;
  form.oninput = () => { error.textContent = ""; };
  function reset() {
    form.reset();
    error.textContent = "";
    configure();
    parameter();
    panel.open = false;
  }
  get("button[type=button]").onclick = reset;
  form.onsubmit = event => {
    event.preventDefault();
    const type = kind.value, nome = get("#title").value.trim();
    const descricao = get("textarea").value.trim(), custo = points.valueAsNumber;
    const fail = text => { error.textContent = text; };
    if (!nome || !descricao) return fail("Informe o nome e a descrição.");
    if (!Number.isSafeInteger(custo) || custo < 1) return fail("Use pontos inteiros positivos.");
    const parametros = [];
    if (mode.value) {
      const label = get("#field").value.trim();
      if (!label) return fail("Informe o nome do parâmetro.");
      const p = {id:"escolha", nome:label, tipo:mode.value, obrigatorio:true};
      if (mode.value === "selecao") {
        p.opcoes = get("#choices").value.split(",").map(v => v.trim()).filter(Boolean);
        if (p.opcoes.length < 2 || new Set(p.opcoes.map(normalize)).size !== p.opcoes.length)
          return fail("Informe pelo menos duas opções, sem repetir nomes.");
      }
      parametros.push(p);
    }
    const item = {id:crypto.randomUUID(), nome, descricao, custo, categoria:category.value,
      parametros, efeitos:[], repeticoes:{permitido:false,maximo:1}};
    try {
      const saved = read();
      const matches = x => normalize(x.nome) === normalize(nome);
      if (catalogs[type].some(matches) || saved.some(x => x.type === type && matches(x.item)))
        return fail("Já existe uma criação desse tipo com esse nome.");
      localStorage.setItem(storageKey, JSON.stringify([...saved,{type,item}]));
    } catch {
      return fail("Não foi possível salvar. Confira o armazenamento do navegador.");
    }
    catalogs[type].push(item);
    reset();
    onSave(type,item);
  };
  configure();
  return type => {
    kind.value = type;
    configure();
    panel.open = true;
    get("#title").focus();
    panel.scrollIntoView({block:"start"});
  };
}
