import { iniciarAnatomia } from "./anatomia.js?v=racial2";
import { atualizarTudo } from "./ui.js";
import { races } from "./data/races.js?v=fada1";
import { advantages, origensLunares } from "./data/advantages.js?v=tamanho69";
import { iniciarTracos, resumoEfeito } from "./trait-builder.js?v=tamanho69";
import { disadvantages as baseDisadvantages } from "./data/disadvantages.js?v=tamanho69";

import { baixar, modulo, slug, trecho } from "./trait-export.js?v=tamanho69";

const disadvantages = [...baseDisadvantages];
const skills = advantages.filter(a => a.categoria === "Racial" || a.custo === 1);
const benefits = advantages.filter(a => a.categoria !== "Racial" && Number.isFinite(a.custo));
const key = "pi-flash.racas.v1";
const find = (list, id) => list.find(x => x.id === id);
const sorted = list => [...list].sort((a,b) => a.nome.localeCompare(b.nome, "pt-BR"));

export function custo(race) {
  const sum = (refs, list) => refs.reduce((n, ref) => n + find(list, ref.id).custo, 0);
  const ganhos = sum(race.vantagens, benefits);
  const descontos = sum(race.desvantagens, disadvantages);
  return { ganhos, descontos, total: ganhos - descontos };
}

function iniciar(host) {
  // Isola os campos das rotinas globais de limpeza e exportação da ficha.
  host.replaceChildren();
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
    <link rel="stylesheet" href="css/anatomia.css?v=racial2">
    <style>
      #anatomia {border:1px solid var(--cor-borda);border-radius:8px;padding:.8rem;margin:.8rem 0}
      #anatomia summary {cursor:pointer;font-weight:bold}
      #anatomia label {margin:0}
      #anatomia button {font-size:.9rem}
      #anatomia .acoes button:not(#aplicarPartes) {background:transparent;color:inherit}
      #anatomia .regiao .acoes button:last-child:not(#aplicarPartes) {background:#932f33;color:white}
      #resumoAnatomia {display:inline-block;font-weight:normal;font-size:.9rem}
    
      :host {display:block;clear:both;max-width:960px;margin:auto}
      * {box-sizing:border-box}
      form {margin:0}
      .grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:1rem}
      label,section {display:block;font-weight:bold;margin:.6rem 0}
      select,input,button {font:inherit;border:1px solid var(--cor-borda);border-radius:6px;padding:.45rem}
      select,input {width:100%;display:block;font-weight:normal;background:var(--cor-ficha);color:inherit}
      option {background:var(--cor-ficha)}
      small {display:block;font-weight:normal;line-height:1.35;margin:.35rem 0 .7rem}
      button {cursor:pointer;background:#23664e;color:white;font-weight:bold}
      #remove,#confirmRemove {background:#932f33}
      #ask {padding:.6rem;border:1px solid var(--cor-borda);border-radius:6px}
      footer {position:sticky;bottom:0;background:var(--cor-ficha);border-top:1px solid var(--cor-borda);
        padding:.65rem 0;display:flex;align-items:center;gap:.6rem;flex-wrap:wrap}
      output {margin-right:auto;font-weight:bold}
      [role=status] {font-size:.9rem}
    </style>
    <form>
      <label>Modelo de partida<select id="model"></select></label>
      <button type="button" id="remove" hidden>Excluir raça salva</button>
      <div id="ask" hidden>
        <p></p>
        <button type="button" id="cancelRemove">Cancelar</button>
        <button type="button" id="confirmRemove">Confirmar exclusão</button>
      </div>
      <div class="grid">
        <label>Nome da raça<input id="name" required maxlength="80" pattern=".*\\S.*"></label>
        <label>Especialização (+1)<select id="bonus"></select></label>
      </div>
      <details id="anatomia">
        <summary>Anatomia da raça · <span id="resumoAnatomia"></span></summary>
        <small>Cada região tem uma barra de vida e uma de armadura. A ficha soma os bônus de Corpo, Vitalidade e extras aos valores base.</small>
        <div id="regioes"></div>
        <div class="acoes">
          <button type="button" id="novaParte">+ Região</button>
          <button type="button" id="humanoide">Modelo humanoide</button>
          <button type="button" id="daFicha">Usar anatomia da ficha</button>
          <button type="button" id="cancelarPartes">Restaurar anatomia da raça</button>
        </div>
        <small>Salvar cópia e Exportar raça incluem a anatomia. Para testar só as barras no personagem atual, use o botão abaixo.</small>
        <button type="button" id="aplicarPartes">Aplicar anatomia à ficha</button>
      </details>
      <div class="grid"><section id="vantagens">Vantagens · 1 a 3</section>
        <section id="desvantagens">Desvantagens · até 3</section></div>
      <section id="skill">Habilidade única · racial ou vantagem padrão de 1 ponto (sem custo)</section>
      <small>Salvar cria uma cópia neste navegador e mantém a ficha intacta.</small>
      <details id="exportRace">
        <summary style="cursor:pointer;font-weight:bold">Exportar raça</summary>
        <small>Exporte o modelo atual, mesmo sem salvar. O TXT contém o trecho para o catálogo e o JS contém o módulo completo da raça.</small>
        <button type="button" id="copy">Copiar código</button>
        <button type="button" id="js">Baixar .JS</button>
        <button type="button" id="txt">Baixar .TXT</button>
        <textarea hidden readonly rows="6" style="width:100%" aria-label="Código da raça"></textarea>
      </details>
      <footer><output></output><button>Salvar cópia</button><span role="status"></span></footer>
    </form>`;
  const get = s => root.querySelector(s);
  const model = get("#model"), bonus = get("#bonus"), msg = get("[role=status]");
  const copies = [];
  try {
    copies.push(...JSON.parse(localStorage.getItem("experimental:anatomia:" + key) || "[]"));
  } catch {
    msg.textContent = "Não foi possível ler as cópias locais.";
  }
  model.add(new Option("Nova raça", ""));
  function addModel(r, local) {
    model.add(new Option(local ? "Minha raça · " + r.nome : r.nome, r.id));
  }
  races.forEach(r => addModel(r,false));
  copies.forEach(r => addModel(r,true));
  bonus.add(new Option("Livre • escolher na ficha", ""));
  for (const label of document.querySelectorAll("#especializacoes label[for]")) {
    bonus.add(new Option(label.textContent.split("(")[0].trim(), label.htmlFor));
  }

  let race;
  const lunarFields=new WeakMap();
  function syncMoon() {
    const canto=race.habilidade;
    const active=canto?.id==="canto-lunar";
    const phase=active && find(canto.parametros || [],"origemLunar")?.valor;
    const origin=origensLunares[phase];
    const info=active && lunarFields.get(canto);
    if (info) info.textContent=origin
      ? "Afinidade com "+origin.nome+". Recarga de 5 turnos. "+origin.efeito
      : "Escolha a origem de nascimento. Ela determina o canto e a afinidade dos Lunari. Recarga de 5 turnos.";
    const link=find(race.vantagens,"ligacao-elemental");
    const field=lunarFields.get(link);
    if (!field) return;
    const param=find(link.parametros,"elemento");
    if (!param.opcoes?.includes("arcana")) return;
    if (active) {
      param.valor=origin?.elemento || "";
      field.replaceChildren(new Option(origin?.nome || "Escolha a origem em Canto Lunar",param.valor));
      field.disabled=true;
    } else if (field.disabled) {
      field.disabled=false;
      field.replaceChildren(new Option("Selecione…",""));
      for (const v of param.opcoes) field.add(new Option(v,v));
      field.value=param.valor;
    }
  }
  function update() {
    // Recalcula os bloqueios nas duas direções, inclusive ao trocar de modelo.
    const choices = [...root.querySelectorAll("#skill > div > select, #vantagens > div > select")];
    for (const select of choices) {
      for (const option of select.options) {
        option.disabled = !!option.value && choices.some(other =>
          other !== select && other.value === option.value);
      }
    }
    syncMoon();
    const { ganhos, descontos, total } = custo(race);
    get("output").textContent = "Custo · " + ganhos + " − " + descontos + " = " + total + " pt";
    msg.textContent = "";
  }

  function buildGroup(selector, list, refs, count, required) {
    const group = get(selector);
    group.querySelectorAll("div").forEach(el => el.remove());
    const slots = [];
    function sync() {
      for (const select of slots) {
        for (const option of select.options) {
          option.disabled = !!option.value && slots.some(other => other !== select && other.value === option.value);
        }
      }
      const selected = refs.filter(Boolean);
      if (required) slots[0].required = !selected.length;
      if (count === 1) race.habilidade = selected[0];
      else race[selector.slice(1)] = selected;
      update();
    }
    for (let i=0; i<count; i++) {
      const row = document.createElement("div");
      const select = document.createElement("select");
      const info = document.createElement("small");
      select.setAttribute("aria-label", group.firstChild.textContent + " opção " + (i+1));
      select.required = required && i === 0;
      select.add(new Option(select.required ? "Selecione…" : "Nenhuma", ""));
      if (count === 1) {
        for (const racial of [true,false]) {
          const section = document.createElement("optgroup");
          section.label = racial ? "Habilidades raciais" : "Vantagens padrão de 1 ponto";
          for (const item of sorted(list.filter(a => (a.categoria === "Racial") === racial))) {
            section.append(new Option(item.numero ? item.nome : item.nome+" (local)",item.id));
          }
          select.append(section);
        }
      } else for (const item of sorted(list)) {
        select.add(new Option(item.nome + (count === 1 ? "" : " · " + item.custo + " pt"), item.id));
      }
      select.value = refs[i]?.id || "";
      slots.push(select);
      row.append(select,info);
      group.querySelector("button").before(row);
      function details() {
        const item = find(list, select.value);
        info.textContent = item?.descricao || "";
        for (const effect of item?.efeitos || []) {
          if (!effect.afetados?.length && !effect.habilidadeId) continue;
          const line = document.createElement("span");
          line.style.display = "block";
          line.textContent = resumoEfeito(effect);
          info.append(line);
        }
        row.querySelectorAll("label").forEach(el => el.remove());
        for (const p of item?.parametros || []) {
          const ref = refs[i];
          ref.parametros ??= [];
          let param = find(ref.parametros,p.id);
          if (!param) {
            param = {id:p.id};
            ref.parametros.push(param);
          }
          const label = document.createElement("label");
          label.textContent = p.nome;
          const field = document.createElement(p.tipo === "selecao" ? "select" : "input");
          const affinity = item.id==="afinidade-elemental-avancada" && p.id==="elemento";
          if (p.tipo === "selecao") {
            field.add(new Option("Selecione…",""));
            if (affinity) {
              field.add(new Option("Escolha do jogador ao criar o personagem","@jogador"));
              if (!param.valor) param.escolhaDoJogador=true;
            }
            for (const v of param.opcoes ?? p.opcoes) field.add(new Option(v,v));
          } else field.pattern = ".*\\S.*";
          field.required = p.obrigatorio;
          field.value = affinity && param.escolhaDoJogador ? "@jogador" : param.valor || "";
          if (item.id==="ligacao-elemental") lunarFields.set(ref,field);
          if (item.id==="canto-lunar") lunarFields.set(ref,info);
          field.oninput = () => {
            if (affinity && field.value==="@jogador") {
              delete param.valor;
              param.escolhaDoJogador=true;
            } else {
              delete param.escolhaDoJogador;
              param.valor = field.value.trim();
            }
            if (item.id==="canto-lunar") syncMoon();
          };
          label.append(field);
          row.append(label);
        }
      }
      select.addEventListener("refresh-trait",details);
      select.onchange = () => {
        refs[i] = select.value ? {id:select.value} : null;
        if (select.value==="ligacao-elemental" && (race.id==="lunari" || race.origem==="lunari")) {
          refs[i].parametros=[{id:"elemento",opcoes:Object.values(origensLunares).map(o=>o.elemento)}];
        }
        details();
        sync();
      };
      details();
    }
    sync();
  }

  const anatomia = iniciarAnatomia(root, atualizarTudo);
  document.getElementById("abrirAnatomia")?.addEventListener("click", () => {
    document.getElementById("toggleConstrutores").click();
    host.closest("details").open = true;
    get("#anatomia").open = true;
    get("#anatomia").scrollIntoView({block:"start"});
  });
  function load() {
    race = structuredClone(find([...races,...copies],model.value) ||
      {nome:"", especializacao:null, vantagens:[], desvantagens:[]});
    anatomia.selecionar(race.anatomia);
    get("#name").value = race.nome;
    bonus.value = race.especializacao || "";
    // O Goblin de referência possui quatro vantagens em REGRAS.md.
    const slots = Math.max(3, race.vantagens.length);
    get("#vantagens").firstChild.textContent = slots > 3
      ? "Vantagens · exceção do Goblin (4)"
      : "Vantagens · 1 a 3";
    buildGroup("#vantagens", benefits, [...race.vantagens], slots, true);
    buildGroup("#desvantagens", disadvantages, [...race.desvantagens], 3, false);
    buildGroup("#skill", skills, [race.habilidade], 1, true);
  }
  const catalogs = {vantagens:benefits, desvantagens:disadvantages, skill:skills};
  const openCreator = iniciarTracos(catalogs, (type,item,action) => {
    const group = get("#" + type);
    const slots = [...group.querySelectorAll("div > select")];
    for (const select of slots) {
      const suffix = type === "skill" ? " (local)" : " · " + item.custo + " pt";
      if (action==="edit" || action==="delete") {
        const option=[...select.options].find(o=>o.value===item.id);
        if (!option) continue;
        const selected=select.value===item.id;
        if (action==="delete") {
          option.remove();
          if (selected) { select.value=""; select.onchange(); }
        } else {
          option.textContent=item.nome+suffix;
          if (selected) select.dispatchEvent(new Event("refresh-trait"));
        }
        continue;
      }
      const option = new Option(item.nome + suffix, item.id);
      if (type === "skill") select.querySelector("optgroup").append(option);
      else select.add(option);
    }
    if (action==="edit" || action==="delete") { update(); return; }
    const target = type === "skill" ? slots[0] : slots.find(s => !s.value);
    if (target) {
      target.value = item.id;
      target.onchange();
    }
    host.closest("details").open = true;
    msg.textContent = item.nome + (target ? " · Seleção atualizada. Salve a cópia da raça."
      : " · Salvo no catálogo. Escolha qual opção substituir.");
    (target || slots[0]).focus();
    group.scrollIntoView({block:"center"});
  });
  for (const [id,label] of Object.entries({vantagens:"vantagem",desvantagens:"desvantagem",skill:"habilidade única"})) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "+ Criar " + label;
    button.onclick = () => openCreator(id);
    get("#" + id).append(button);
  }
  const remove = get("#remove"), ask = get("#ask");
  function refreshActions() {
    ask.hidden = true;
    remove.hidden = !find(copies,model.value);
  }
  remove.onclick = () => {
    const selected = find(copies,model.value);
    if (!selected) return;
    get("#ask p").textContent = "Excluir a cópia “" + selected.nome +
      "” deste navegador? As habilidades e as outras raças serão mantidas.";
    remove.hidden = true;
    ask.hidden = false;
    get("#cancelRemove").focus();
  };
  get("#cancelRemove").onclick = refreshActions;
  get("#confirmRemove").onclick = () => {
    const id = model.value;
    const index = copies.findIndex(copy => copy.id === id);
    if (ask.hidden || index < 0 || find(races,id)) return;
    try {
      const saved = JSON.parse(localStorage.getItem("experimental:anatomia:" + key) || "[]");
      const position = saved.findIndex(copy => copy.id === id);
      if (position >= 0) {
        saved.splice(position,1);
        localStorage.setItem("experimental:anatomia:" + key,JSON.stringify(saved));
      }
    } catch {
      msg.textContent = "Não foi possível excluir a raça deste navegador.";
      return;
    }
    copies.splice(index,1);
    model.remove(model.selectedIndex);
    model.value = "";
    refreshActions();
    msg.textContent = "Cópia excluída. Os campos continuam como rascunho.";
    model.focus();
  };
  model.onchange = () => { refreshActions(); load(); };
  get("form").oninput = () => { msg.textContent = ""; };
  function currentRace() {
    const copy = structuredClone(race);
    delete copy.numero;
    if (race.id==="lunari") copy.origem="lunari";
    copy.id = slug(get("#name").value.trim());
    copy.nome = get("#name").value.trim();
    copy.especializacao = bonus.value || null;
    copy.anatomia = anatomia.ler();
    return copy;
  }
  const manual=get("#exportRace textarea");
  get("form").addEventListener("input",()=>{manual.hidden=true});
  for(const action of ["js","txt","copy"]) get("#"+action).onclick=async()=>{
    if(!get("form").reportValidity())return;
    const data=currentRace();
    const items=[{file:"races",data}];
    const refs=[...data.vantagens,...data.desvantagens,data.habilidade];
    const locals=refs.filter(r=>!find(advantages,r.id)&&!find(baseDisadvantages,r.id))
      .map(r=>find([...benefits,...disadvantages,...skills],r.id));
    const extra=locals.length ? "\n// Habilidades locais referenciadas pela raça\nexport const habilidadesLocais = "+JSON.stringify(locals,null,2)+";\n" : "";
    const code=trecho(items)+extra;
    manual.hidden=true;
    if(action!=="copy"){
      baixar(data.id+"."+action,action==="js"?modulo(items)+extra:code);
      msg.textContent="Download solicitado.";
      return;
    }
    try{
      await navigator.clipboard.writeText(code);
      msg.textContent="Código copiado.";
    }catch{
      manual.value=code;
      manual.hidden=false;
      manual.select();
      msg.textContent="Copie o código selecionado.";
    }
  };
  get("form").onsubmit = event => {
    event.preventDefault();
    const copy=currentRace();
    copy.id=crypto.randomUUID();
    try {
      const saved = JSON.parse(localStorage.getItem("experimental:anatomia:" + key) || "[]");
      localStorage.setItem("experimental:anatomia:" + key, JSON.stringify([...saved,copy]));
    } catch {
      msg.textContent = "Falha ao salvar neste navegador.";
      return;
    }
    copies.push(copy);
    addModel(copy,true);
    model.value = copy.id;
    anatomia.selecionar(copy.anatomia);
    refreshActions();
    msg.textContent = "Cópia salva.";
  };
  load();
}

const host = document.getElementById("editorRacas");
if (host) iniciar(host);


// O construtor de personagens consulta os mesmos catálogos vivos do editor.
export function catalogoPersonagem() {
  const locais = JSON.parse(localStorage.getItem("experimental:anatomia:" + key) || "[]");
  return { racas: [...races,...locais], benefits, disadvantages, skills, custo };
}
