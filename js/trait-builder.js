import { CAMPOS_AFETAVEIS, TIPOS_EFEITO, ALVOS_EFEITO, OPERADORES_EFEITO, CONTEXTOS_EFEITO } from "./data/effects_guide.js";

const labels = {
  espirito:"Espírito", forca:"Força", resistencias:"Resistências", inteligencia:"Inteligência",
  percepcao:"Percepção", mana:"Mana", pa:"PA", pv:"PV", ar:"Armadura",
  cabeca:"Cabeça", tronco:"Tronco", partes_corpo:"Todas as partes", braco_1:"Braço 1",
  braco_2:"Braço 2", perna_1:"Perna 1", perna_2:"Perna 2",
  forcar_teste:"Forçar teste", rerrolagem:"Rerrolagem", rolagem_com_desvantagem:"Rolagem com desvantagem",
  resultado_falha_critica:"Falha crítica", resultado_sucesso_critico:"Sucesso crítico",
  agir_primeiro_turno:"Agir no primeiro turno", absorcao_dano:"Absorção de dano",
  acao_extra:"Ação extra", permitir_acao:"Permitir ação", impedir_acao:"Impedir ação",
  percepcao_automatica:"Percepção automática", percepcao_especial:"Percepção especial",
  visao_parcial:"Visão parcial", adiar_incapacitacao:"Adiar incapacitação",
  efeito_magia:"Efeito de magia", recurso_recebido:"Recurso recebido", necessidade_recurso:"Necessidade de recurso",
  Self:"Próprio personagem", Buff:"Bônus", Debuff:"Penalidade",
  teste:"Teste", recuperacao:"Recuperação", perda_recurso:"Perda de recurso",
  "*":"×", "/":"÷", "-":"−"
};
function label(id) {
  if (labels[id]) return labels[id];
  const part = id.match(/^(pv|ar)_(.+)$/);
  if (part) return labels[part[1]] + " · " + label(part[2]);
  return id.replaceAll("_"," ").replace(/^./,c=>c.toUpperCase());
}

export function resumoEfeito(e) {
  const fields = e.afetados.map(label).join(", ");
  const change = e.valor ? label(e.valor.operador) + e.valor.quantidade : label(e.tipo);
  const context = e.contexto.map(label).join(", ") || "Valor na ficha";
  return [label(e.alvo),context,fields,change].join(" · ");
}

function editorEfeitos(root,kind) {
  const container = root.querySelector("#effects");
  const cards = new Map();
  const groups = new Map();
  for (const id of CAMPOS_AFETAVEIS) {
    const group = ["corpo","mente","espirito"].includes(id) ? "Atributos"
      : ["mana","pa"].includes(id) ? "Recursos"
      : /^pv(_|$)/.test(id) ? "Vida" : /^ar(_|$)/.test(id) ? "Armadura" : "Especializações";
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(id);
  }

  root.querySelector("#addEffect").onclick = () => {
    const negative = kind.value === "desvantagens";
    const card = document.createElement("fieldset");
    card.innerHTML = `
      <legend>Efeito na ficha</legend>
      <div class="grid">
        <label>Tipo de efeito<select class="type"></select></label>
        <label>Alvo<select class="target"></select></label>
        <label>Aplicação<select class="context"><option value="">Valor na ficha</option></select></label>
      </div>
      <div class="fields"></div>
      <div class="grid">
        <label>Operação<select class="op"></select></label>
        <label>Quantidade<input type="number" min="0" step="any" required value="1"></label>
      </div>
      <small class="preview" aria-live="polite"></small>
      <button type="button">Remover efeito</button>`;
    container.append(card);
    const get = s => card.querySelector(s);
    function options(selector,ids,initial) {
      const select = get(selector);
      for (const id of ids) select.add(new Option(label(id),id));
      if (initial) select.value = initial;
      return select;
    }
    const type = options(".type",TIPOS_EFEITO,negative?"Debuff":"Buff");
    const target = options(".target",ALVOS_EFEITO,"Self");
    const context = options(".context",CONTEXTOS_EFEITO);
    const op = options(".op",OPERADORES_EFEITO,negative?"-":"+");
    op.add(new Option("Sem modificador numérico",""));
    const amount = get("input");
    const boxes = [];
    for (const [title,ids] of groups) {
      const section = document.createElement("details");
      const heading = document.createElement("summary");
      heading.textContent = title;
      section.open = title === "Atributos" || title === "Especializações";
      section.append(heading);
      const grid = document.createElement("div");
      grid.className = "checks";
      for (const id of ids) {
        const line = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.value = id;
        boxes.push(box);
        line.append(box,label(id));
        grid.append(line);
      }
      section.append(grid);
      get(".fields").append(section);
    }
    function read() {
      return {tipo:type.value, alvo:target.value,
        valor:op.value ? {operador:op.value,quantidade:amount.valueAsNumber} : null,
        afetados:boxes.filter(b=>b.checked).map(b=>b.value),
        contexto:context.value ? [context.value] : [], condicoes:[], automatizavel:false};
    }
    function preview() {
      amount.disabled = !op.value;
      amount.setCustomValidity(op.value === "/" && amount.valueAsNumber === 0 ? "Não é possível dividir por zero." : "");
      const e = read();
      get(".preview").textContent = !e.afetados.length ? "Marque pelo menos um campo."
        : amount.validity.valid ? resumoEfeito(e) : "Confira a quantidade.";
    }
    card.oninput = preview;
    get("button").onclick = () => { cards.delete(card); card.remove(); };
    cards.set(card,read);
    preview();
    type.focus();
  };
  return {
    read: () => Array.from(cards.values(),read=>read()),
    clear() { container.replaceChildren(); cards.clear(); }
  };
}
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
      fieldset {min-width:0;margin:.8rem 0;padding:.8rem;border:1px solid var(--cor-borda);border-radius:8px}
      summary {cursor:pointer;padding:.35rem 0;font-weight:bold}
      .checks {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:.25rem}
      .checks label {font-weight:normal;cursor:pointer;margin:0;padding:.3rem}
      .checks input {display:inline;width:auto;accent-color:#23664e;margin-right:.5rem}
      .preview {padding:.65rem 0;font-weight:bold}
      #addEffect {margin:.6rem 0}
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
      <div id="effects"></div>
      <button type="button" id="addEffect">+ Adicionar efeito na ficha</button>
      <small>Opcional. Marque vários campos para o mesmo modificador ou adicione outro efeito para valores diferentes.</small>
      <small>As criações ficam neste navegador. Os efeitos descritos são aplicados manualmente.</small>
      <p role="alert"></p>
      <footer><button type="submit">Salvar criação</button><button type="button">Cancelar</button></footer>
    </form>`;
  const get = s => root.querySelector(s);
  const form = get("form"), kind = get("#kind"), category = get("#category");
  const points = get("#points"), mode = get("#mode"), error = get("[role=alert]");
  const effects = editorEfeitos(root,kind);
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
    effects.clear();
    form.reset();
    error.textContent = "";
    configure();
    parameter();
    panel.open = false;
  }
  get("footer button[type=button]").onclick = reset;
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
    const efeitos = effects.read();
    if (efeitos.some(e => !e.afetados.length))
      return fail("Selecione ao menos um campo por efeito ou remova o efeito vazio.");
    const item = {id:crypto.randomUUID(), nome, descricao, custo, categoria:category.value,
      parametros, efeitos, repeticoes:{permitido:false,maximo:1}};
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
