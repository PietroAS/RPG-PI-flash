import { advantages } from "./data/advantages.js?v=protecao1";
import { disadvantages } from "./data/disadvantages.js?v=tamanho69";
import { planejar, trecho, modulo, baixar, slug } from "./trait-export.js?v=tamanho69";
import { PROPRIEDADES_CONDICAO, OPERADORES_COMPARACAO } from "./data/effects_guide.js?v=efeitos2";
import { MOMENTOS_EFEITO, CAMPOS_AFETAVEIS, TIPOS_EFEITO, ALVOS_EFEITO, OPERADORES_EFEITO, CONTEXTOS_EFEITO } from "./data/effects_guide.js?v=efeitos2";

const labels = {
  pv_atuais_partes:"PV atuais de cada parte do corpo", espirito:"Espírito", forca:"Força", resistencias:"Resistências", inteligencia:"Inteligência",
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
  if (Object.hasOwn(labels,id)) return labels[id];
  const part = id.match(/^(pv|ar)_(.+)$/);
  if (part) return labels[part[1]] + " · " + label(part[2]);
  return id.replaceAll("_"," ").replace(/^./,c=>c.toUpperCase());
}

const suspensions = {
  suspender_vantagem: {titulo:"Suspender vantagem", lista:advantages},
  suspender_desvantagem: {titulo:"Suspender desvantagem", lista:disadvantages}
};

export function resumoEfeito(e) {
  const timing=MOMENTOS_EFEITO[e.momento ?? "enquanto_ativo"];
  if (e.contexto[0]==="pv_atuais_partes") {
    const v=e.valor;
    return [timing,...e.condicoes.map(conditionText),"PV atuais de cada parte "+label(v.operador)+v.quantidade+
      (v.adicional ? " + "+v.adicional : ""),v.arredondarAbaixo?"Arredondar para baixo":"","Só com PV acima de zero"].filter(Boolean).join(" · ");
  }
  const rule=suspensions[e.contexto[0]];
  if (rule) {
    const name=rule.lista.find(item=>item.id===e.habilidadeId)?.nome || e.habilidadeId;
    const when=e.condicoes.map(conditionText).join(" e ");
    return [timing,rule.titulo,name,when].filter(Boolean).join(" · ");
  }
  const fields = e.afetados.map(label).join(", ");
  const change = e.valor ? label(e.valor.operador) + e.valor.quantidade : label(e.tipo);
  const context = e.contexto.map(label).join(", ") || "Valor na ficha";
  return [timing,label(e.alvo),context,fields,change].join(" · ");
}

function parameterId(name) {
  const id=slug(name).replace(/-([a-z0-9])/g,(_,letter)=>letter.toUpperCase());
  return /^[0-9]/.test(id) ? "escolha"+id : id;
}

const sizes = {tamanho_minusculo:"Minúsculo",tamanho_pequeno:"Pequeno",tamanho_medio:"Médio",tamanho_grande:"Grande"};
const words = {
  tipo_teste:"Tipo de teste", tipo_dano:"Tipo de dano", tipo_golpe:"Tipo de golpe", tipo_arma:"Tipo de arma",
  categoria_arma:"Categoria da arma", material_arma:"Material da arma", tipo_ataque:"Tipo de ataque",
  tipo_aprendizado:"Tipo de aprendizado", tipo_acao:"Tipo de ação", interacao:"Interação", acao:"Ação",
  distancia:"Distância", valor_campo:"Valor na ficha", dependencia_nao_saciada:"Dependência não satisfeita",
  ocorrencias:"Ocorrências", intimidacao:"Intimidação", lembranca:"Lembrança", mao_secundaria:"Mão secundária",
  reacao:"Reação", percepcao_visual:"Percepção visual", percepcao_auditiva:"Percepção auditiva",
  localizacao_sons:"Localização de sons", equilibrio:"Equilíbrio", superficie_estreita:"Superfície estreita",
  fisico:"Físico", pericia:"Perícia", panico:"Pânico", doenca:"Doença", proximo:"Próximo", magico:"Mágico",
  confusao:"Confusão", estrategia:"Estratégia", presenca_magica:"Presença mágica", furia:"Fúria",
  falha_critica:"Falha crítica", possessao:"Possessão", invisivel:"Invisível", bonus:"Bônus", fisico_prolongado:"Físico prolongado",
  social_emocao:"Emoção", social_intencao:"Intenção", social_confianca:"Confiança", cooperacao:"Cooperação",
  npc_sensivel:"Personagem sensível", memorizacao:"Memorização", umido:"Úmido", percepcao_mentiras:"Perceber mentiras",
  manipulacao:"Manipulação", visao:"Visão", orientacao:"Orientação", comunicacao_social:"Comunicação social",
  concentracao:"Concentração", sucesso_critico:"Sucesso crítico", em_combate:"Em combate"
};
function readable(value) {
  return Object.hasOwn(words,value) ? words[value] : label(String(value));
}
function conditionText(c) {
  if (c.alvoParametro) return "Usar a escolha do jogador";
  const values=c.valores ?? (c.valor!==undefined ? [c.valor] : []);
  const text=values.map(v=>sizes[v] || readable(v)).join(" ou ");
  const sign={"!=":"Exceto",">=":"Pelo menos","<=":"Até","<":"Menos de",">":"Mais de","=":"Igual a"};
  return [c.campo && readable(c.campo),sign[c.comparacao],text,c.unidade].filter(Boolean).join(" ") || readable(c.condicao);
}
const groups=new Map();
function preset(group,c) {
  if (!groups.has(group)) groups.set(group,new Map());
  groups.get(group).set(conditionText(c),c);
}
for (const valor of Object.keys(sizes)) preset("Tamanho",{condicao:"estado",valor});
for (const valor of ["em_combate","descansando","voando","invisibilidade"]) preset("Estado",{condicao:"estado",valor});
for (const item of [...advantages,...disadvantages]) {
  for (const effect of item.efeitos) {
    for (const c of effect.condicoes) preset(readable(c.condicao),c.alvoParametro ? {...c,alvoParametro:"@escolha"} : c);
  }
}

function conditionPicker(card,initial) {
  const get=s=>card.querySelector(s);
  const group=get(".group"), choice=get(".choice"), active=get(".activeConditions");
  const selected=structuredClone(initial);
  for (const name of groups.keys()) group.add(new Option(name,name));
  function options() {
    choice.replaceChildren();
    for (const text of groups.get(group.value).keys()) choice.add(new Option(text,text));
  }
  function draw() {
    active.replaceChildren();
    if (!selected.length) active.textContent="Sem condições. O efeito vale sempre que a habilidade for usada.";
    selected.forEach((c,i)=>{
      const row=document.createElement("div"), remove=document.createElement("button");
      const title=(sizes[c.valor]?"Tamanho":readable(c.condicao))+" · "+conditionText(c);
      remove.type="button";
      remove.textContent="Remover";
      remove.ariaLabel="Remover condição "+title;
      remove.onclick=()=>{selected.splice(i,1);draw();};
      row.append(title,remove);
      active.append(row);
    });
  }
  group.onchange=options;
  get(".include").onclick=()=>{
    const c=groups.get(group.value).get(choice.value);
    if (group.value==="Tamanho") {
      const index=selected.findIndex(x=>x.condicao==="estado" && sizes[x.valor] && !x.comparacao);
      if (index>=0) selected.splice(index,1);
    }
    if (!selected.some(x=>x.condicao===c.condicao && (c.alvoParametro ? x.alvoParametro : conditionText(x)===conditionText(c)))) selected.push({...c});
    draw();
  };
  options();
  draw();
  get(".when").open=selected.length>0;
  return ()=>structuredClone(selected);
}

export function editorEfeitos(root,kind) {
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

  root.querySelector("#addEffect").onclick = () => add();
  function add(old) {
    const negative = kind.value === "desvantagens";
    const card = document.createElement("fieldset");
    card.innerHTML = `
      <legend>Efeito na ficha</legend>
      <label>Quando aplicar?<select class="timing"></select></label>
      <small class="timingHelp"></small>
      <div class="grid">
        <label>Tipo de efeito<select class="type"></select></label>
        <label>Alvo<select class="target"></select></label>
        <label class="normalContext">Aplicação<select class="context"><option value="">Valor na ficha</option></select></label>
      </div>
      <div class="suspension" hidden>
        <label>Habilidade a suspender<select class="trait"></select></label>
        <small>O personagem mantém a habilidade, mas ela fica sem efeito enquanto as condições abaixo forem atendidas. Quando elas deixam de valer, a habilidade volta a funcionar. Sem condições, a suspensão dura enquanto este efeito estiver ativo.</small>
      </div>
      <div class="fields"></div>
      <div class="grid numeric">
        <label>Operação<select class="op"></select></label>
        <label>Quantidade<input type="number" min="0" step="any" required value="1"></label>
      </div>
      <details class="extra"><summary>Detalhes do modificador</summary>
        <div class="grid">
          <label>Segunda aplicação (opcional)<select class="second"><option value="">Nenhuma</option></select>
            <small>O mesmo bônus ou penalidade também vale em outra situação? Se você escolheu Ataque acima, selecione Defesa aqui para ganhar o mesmo +1 ao atacar ou se defender. O bônus não dobra. Se valer só para atacar, deixe “Nenhuma”.</small></label>
          <label>Unidade<input class="unit" placeholder="Ex. turno"></label>
          <label>Valor mínimo<input class="minimum" type="number" step="any"></label>
          <label>Renovação<input class="renew" placeholder="Ex. combate"></label>
        </div>
      </details>
      <div class="pvTransition" hidden>
        <small>Aplica a conta uma vez aos PV atuais de cada parte com mais de 0 PV. As partes com 0 PV ou menos ficam como estão.</small>
        <div class="grid">
          <label>Operação nos PV<select class="pvOp"><option value="*">Multiplicar</option><option value="/">Dividir</option></select></label>
          <label>Por quanto?<input type="number" class="factor" step="any" min="0" required value="2"></label>
          <label>Somar depois<input type="number" class="plus" step="any" min="0" required value="0"></label>
        </div>
        <label><input type="checkbox" class="floor"> Arredondar para o inteiro inferior</label>
      </div>
      <label><input class="auto" type="checkbox"> Automatizável</label>
      <details class="when"><summary>Condições do efeito (opcional)</summary>
        <small>Quando o efeito deve valer? Selecione uma situação e toque em “Adicionar condição”. Se adicionar várias, todas precisam acontecer ao mesmo tempo.</small>
        <div class="grid">
          <label>Grupo de condições<select class="group"></select></label>
          <label>Condição<select class="choice"></select></label>
        </div>
        <button type="button" class="include">+ Adicionar condição</button>
        <div class="activeConditions" aria-live="polite"></div>
        <details><summary>Avançado · condições extras em JSON</summary>
          <textarea class="conditions" rows="3" aria-label="Condições extras em JSON" placeholder="[]"></textarea>
        </details>
      </details>
      <small class="preview" aria-live="polite"></small>
      <button class="removeEffect" type="button">Remover efeito</button>`;
    container.append(card);
    const get = s => card.querySelector(s);
    function options(selector,ids,initial) {
      const select = get(selector);
      for (const id of ids) select.add(new Option(label(id),id));
      if (initial) select.value = initial;
      return select;
    }
    const type = options(".type",TIPOS_EFEITO,negative?"Debuff":"Buff");
    for (const [id,rule] of Object.entries(suspensions)) type.add(new Option(rule.titulo,id));
    const trait=get(".trait");
    let previousType;
    function showSuspension() {
      const rule=suspensions[type.value];
      if (rule && previousType!==type.value) {
        trait.replaceChildren(new Option("Selecione uma habilidade oficial",""));
        for (const item of [...rule.lista].sort((a,b)=>a.nome.localeCompare(b.nome,"pt-BR")))
          trait.add(new Option(item.nome,item.id));
      }
      previousType=type.value;
      trait.required=!!rule;
      trait.disabled=!rule;
      get(".suspension").hidden=!rule;
      for (const sel of [".normalContext",".fields",".numeric",".extra"]) get(sel).hidden=!!rule;
      return rule;
    }
    const timing=get(".timing");
    for (const [id,text] of Object.entries(MOMENTOS_EFEITO)) timing.add(new Option(text,id));
    timing.value=old?.momento ?? "enquanto_ativo";
    const target = options(".target",ALVOS_EFEITO,"Self");
    const context = options(".context",CONTEXTOS_EFEITO.filter(id=>!suspensions[id]));
    const second = options(".second",CONTEXTOS_EFEITO.filter(id=>!suspensions[id] && id!=="pv_atuais_partes"));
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
    const conditions = conditionPicker(card,old?.condicoes || []);
    if (old) {
      type.value=suspensions[old.contexto[0]] ? old.contexto[0] : old.tipo;
      if (showSuspension()) trait.value=old.habilidadeId;
      target.value=old.alvo;
      context.value=suspensions[type.value] ? "" : old.contexto[0] || "";
      second.value=old.contexto[1] || "";
      get(".unit").value=old.valor?.unidade ?? "";
      get(".minimum").value=old.valor?.minimo ?? "";
      get(".renew").value=old.valor?.renovacao ?? "";
      get(".extra").open=!!(second.value || get(".unit").value || get(".minimum").value || get(".renew").value);

      if (context.value==="pv_atuais_partes") {
        get(".pvOp").value=old.valor.operador;
        get(".factor").value=old.valor.quantidade;
        get(".plus").value=old.valor.adicional??0;
        get(".floor").checked=old.valor.arredondarAbaixo;
      }
      op.value=old.valor?.operador || "";
      amount.value=old.valor?.quantidade ?? 1;
      for (const box of boxes) box.checked=old.afetados.includes(box.value);
      get(".auto").checked=old.automatizavel;

    }
    function read() {
      const momento=timing.value;
      if (!suspensions[type.value] && context.value==="pv_atuais_partes") return {
        momento,tipo:"Especial", alvo:target.value, contexto:[context.value], afetados:["pv_partes_corpo"],
        valor:{operador:get(".pvOp").value,quantidade:get(".factor").valueAsNumber,
          adicional:get(".plus").valueAsNumber,arredondarAbaixo:get(".floor").checked},
        condicoes:conditions(),extras:get(".conditions").value.trim(),automatizavel:get(".auto").checked
      };
      if (suspensions[type.value]) return {momento,
        tipo:"Especial", alvo:target.value, valor:null, afetados:[], contexto:[type.value],
        habilidadeId:trait.value, condicoes:conditions(), extras:get(".conditions").value.trim(),
        automatizavel:get(".auto").checked
      };
      return {momento,tipo:type.value, alvo:target.value,
        valor:op.value ? {operador:op.value,quantidade:amount.valueAsNumber,
          ...(get(".unit").value.trim() ? {unidade:get(".unit").value.trim()} : {}),
          ...(get(".minimum").value ? {minimo:get(".minimum").valueAsNumber} : {}),
          ...(get(".renew").value.trim() ? {renovacao:get(".renew").value.trim()} : {})} : null,
        afetados:boxes.filter(b=>b.checked).map(b=>b.value),
        contexto:[...new Set([context.value,second.value].filter(Boolean))], condicoes:conditions(), extras:get(".conditions").value.trim(), automatizavel:get(".auto").checked};
    }
    function preview() {
      const suspension=showSuspension();
      const pv=!suspension && context.value==="pv_atuais_partes";
      if (suspension) timing.value="enquanto_ativo";
      timing.disabled=!!suspension;
      if (pv) {
        type.value="Especial";
        if (timing.value==="enquanto_ativo") timing.value="ao_ativar";
        for (const sel of [".fields",".numeric",".extra"]) get(sel).hidden=true;
      }
      for (const option of timing.children) option.disabled=pv && option.value==="enquanto_ativo";
      get(".timingHelp").textContent=suspension ? "A habilidade fica suspensa enquanto a condição for verdadeira." : {
        enquanto_ativo:"Vale enquanto a condição durar. O bônus não se soma de novo a cada turno.",
        ao_ativar:"Acontece uma vez quando a condição começa a valer. Por exemplo, ao crescer para o tamanho Médio.",
        ao_desativar:"Acontece uma vez quando a condição deixa de valer. Para voltar ao tamanho Minúsculo, use a mesma condição Tamanho Médio."
      }[timing.value];
      get(".pvTransition").hidden=!pv;
      get(".factor").disabled=get(".plus").disabled=!pv;
      get(".factor").setCustomValidity(pv && get(".factor").valueAsNumber===0?"Use um número maior que zero.":"");
      amount.disabled = !!suspension || pv || !op.value;
      for (const sel of [".unit",".minimum",".renew"]) get(sel).disabled=amount.disabled;
      amount.setCustomValidity(op.value === "/" && amount.valueAsNumber === 0 ? "Não é possível dividir por zero." : "");
      const e = read();
      get(".preview").textContent = suspension ? (trait.value ? resumoEfeito(e) : "Escolha a habilidade a suspender.") : !e.afetados.length ? "Sem restrição a um campo específico."
        : amount.validity.valid ? resumoEfeito(e) : "Confira a quantidade.";
    }
    card.oninput = preview;
    card.onchange = preview;
    get(".when").onclick = () => queueMicrotask(preview);
    get(".removeEffect").onclick = () => { cards.delete(card); card.remove(); };
    cards.set(card,read);
    preview();
    if (!old) type.focus();
  };
  if (root.querySelector("#addSize")) root.querySelector("#addSize").onclick=()=>{
    const added=new Set(Array.from(cards.values(),read=>read())
      .filter(e=>e.contexto.includes("pv_atuais_partes") && e.condicoes.some(c=>c.condicao==="estado" && c.valor==="tamanho_medio"))
      .map(e=>e.momento));
    let count=0;
    for (const momento of ["ao_ativar","ao_desativar"]) {
      if (added.has(momento)) continue;
      const enter=momento==="ao_ativar";
      add({momento,tipo:"Especial",alvo:"Self",afetados:["pv_partes_corpo"],contexto:["pv_atuais_partes"],
        valor:{operador:enter?"*":"/",quantidade:2,adicional:enter?1:0,arredondarAbaixo:!enter},
        condicoes:[{condicao:"estado",valor:"tamanho_medio"}],automatizavel:true});
      count++;
    }
    root.querySelector("#sizeNotice").textContent=count ? "Contas adicionadas. Confira os efeitos acima e salve a criação." : "Já há contas de entrada e saída para o tamanho Médio.";
  };
  return {
    add, read: () => Array.from(cards.values(),read=>read()),
    clear() { container.replaceChildren(); cards.clear(); }
  };
}
export function lerEfeitos(effects, parametros=[], originalParameter=null) {
  const fail=message=>{throw new Error(message);};
    const efeitos = effects.read();
    for (const e of efeitos) {
      const rule=suspensions[e.contexto[0]];
      if (rule && !rule.lista.some(item=>item.id===e.habilidadeId))
        return fail("Escolha a habilidade que será suspensa.");
      try {
        const extra=JSON.parse(e.extras || "[]");
        delete e.extras;
        if (!Array.isArray(extra)) throw Error();
        e.condicoes.push(...extra);
        for (const c of e.condicoes) {
          if (c?.alvoParametro && (c.alvoParametro==="@escolha" || c.alvoParametro===originalParameter?.id)) {
            if (!parametros.length) return fail("Essa condição usa a escolha do jogador. Selecione Texto livre ou Lista de opções acima.");
            c.alvoParametro=parametros[0].id;
          }
        }
        if (!Array.isArray(e.condicoes) || e.condicoes.some(c =>
          typeof c?.condicao !== "string" || !c.condicao.trim() ||
          Object.keys(c).some(k=>!PROPRIEDADES_CONDICAO.includes(k)) ||
          ["valor","valores","alvoParametro"].filter(k=>k in c).length>1 ||
          ("valores" in c && !Array.isArray(c.valores)) ||
          ("campo" in c && !CAMPOS_AFETAVEIS.includes(c.campo)) ||
          ("comparacao" in c && !OPERADORES_COMPARACAO.includes(c.comparacao)) ||
          ("alvoParametro" in c && !parametros.some(p=>p.id===c.alvoParametro)))) throw Error();
      } catch { return fail("Confira as condições extras na seção Avançado."); }
    }
    if (efeitos.some(e => !e.afetados.length && !e.contexto.length && e.tipo!=="Narrativo" && e.tipo!=="Especial"))
      return fail("Selecione um campo ou uma aplicação para cada efeito numérico.");
    return efeitos;
}

const storageKey = "pi-flash.tracos.v1";
const names = {vantagens:"Vantagem", desvantagens:"Desvantagem", skill:"Habilidade única racial"};
const normalize = text => text.trim().toLocaleLowerCase("pt-BR");

function read() {
  const entries = JSON.parse(localStorage.getItem("experimental:anatomia:" + storageKey) || "[]");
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
      .when select,.second {min-width:0;max-width:100%}
      .activeConditions {margin:.6rem 0;font-size:.94rem}
      .activeConditions div {display:flex;gap:.6rem;flex-wrap:wrap;justify-content:space-between;align-items:center;margin:.3rem 0}
      .second + small {font-weight:normal;margin-top:.4rem}
      #addEffect {margin:.6rem 0}
      input[type=checkbox]{display:inline;width:auto;accent-color:#23664e}
      #library{margin-bottom:1rem;padding:.75rem;border:1px solid var(--cor-borda);border-radius:8px}
      #library button{margin:.25rem .25rem .25rem 0}
      #official pre, #library pre{overflow:auto;max-height:17rem;font-size:.84rem}
      #library button:disabled{opacity:.5;cursor:default}
      #library [role=status]{font-weight:bold}
      [hidden]{display:none!important}
    </style>
    <details id="official">
      <summary>Consultar catálogo oficial e usar como modelo</summary>
      <label>Modelo oficial<select id="source"></select></label>
      <small id="sourceInfo"></small>
      <button id="useModel" type="button">Usar como base</button>
      <button id="copyModel" type="button">Copiar código original</button>
      <small id="modelNotice" role="status"></small>
      <details><summary>Ver código original</summary><pre tabindex="0"></pre></details>
      <small>Usar como base substitui os campos do formulário. A cópia só entra em Minhas criações quando você salvar. O catálogo oficial permanece intacto.</small>
    </details>
    <details id="library">
      <summary>Minhas criações</summary>
      <select id="mine" aria-label="Criação salva"></select>
      <div id="actions">
        <button id="edit">Editar</button><button id="duplicate">Duplicar</button><button id="delete">Excluir</button>
        <button id="copy">Copiar código</button><button id="js">Baixar .JS</button><button id="txt">Baixar .TXT</button>
        <details><summary id="destination"></summary><pre id="code" tabindex="0"></pre></details>
        <small>Copie o trecho ou use o TXT para inserir antes de ]; no catálogo. O JS é um módulo separado só com as criações selecionadas. Preserve os arquivos originais.</small>
      </div>
      <details id="batch"><summary>Exportar todos por catálogo</summary>
        <div id="downloads"></div>
      </details>
      <small role="status"></small>
    </details>
    <form>
      <div class="grid">
        <label>Tipo de criação<select id="kind"></select></label>
        <label>Nome da criação<input id="title" required maxlength="80"></label>
      </div>
      <div class="grid">
        <label>Categoria<select id="category"></select></label>
        <label>Pontos<input id="points" type="number" min="1" step="1" required value="1"></label>
      </div>
      <details>
        <summary>Dados do catálogo e limites de uso</summary>
        <div class="grid">
          <label>Máximo de aquisições<input id="limit" type="number" min="0" value="1" required></label>
          <label>Intervalo entre usos (turnos)<input id="interval" type="number" min="1" step="1" placeholder="Opcional"></label>
          <label>Usos por período<input id="uses" type="number" min="0" value="0" required></label>
          <label>Período<select id="period"><option value="combate">Combate</option><option value="turno">Turno</option><option value="dia">Dia</option><option value="sessao">Sessão</option><option value="campanha">Campanha</option></select></label>
        </div>
        <small>Zero indica sem limite. O número é calculado a partir do catálogo atual. Confira a numeração antes de colar exportações parciais.</small>
      </details>
      <details>
        <summary>Como aplicar efeitos em ataques múltiplos</summary>
        <p>Por acerto, resolva dano e Perfurante. Por golpe que ferir a região, acumule Sangramento e renove a duração.</p>
        <p>Por execução, aplique Atordoar, Derrubar, Imobilizar e Empurrão apenas uma vez. Desarmar vale uma vez por equipamento na execução.</p>
      </details>
      <small id="hint"></small>
      <label>Descrição do efeito<textarea required rows="3" maxlength="1500" placeholder="Ex. Recebe +2 em testes de percepção debaixo d’água."></textarea></label>
      <label>O jogador precisa escolher algo?<select id="mode" aria-describedby="modeHelp">
        <option value="">Não, a habilidade já está pronta</option><option value="texto">Texto livre</option>
        <option value="selecao">Lista de opções</option>
      </select></label>
      <small id="modeHelp">Imagine uma habilidade que protege contra um elemento. Ao montar a raça, o jogador escolhe Fogo ou Água. Para isso, use “Lista de opções”. Se ele puder escrever qualquer resposta, use “Texto livre”. Se todos recebem a mesma habilidade, deixe a primeira opção.</small>
      <div id="parameter" hidden>

        <label><input id="required" type="checkbox" checked> Escolha obrigatória</label>
        <label>Nome da escolha<input id="field" maxlength="60" placeholder="Ex. Elemento"></label>
        <label id="values">Opções separadas por vírgula<input id="choices" maxlength="500" placeholder="Fogo, Água, Terra, Ar"></label>
      </div>
      <div id="effects"></div>
      <button type="button" id="addEffect">+ Adicionar efeito na ficha</button>
      <details><summary>Modelo de transformação · Mudar de tamanho</summary>
        <small>Acrescenta apenas as duas contas de PV. Ao crescer, multiplica por 2 e soma 1. Ao encolher, divide por 2 e arredonda para baixo. Mantenha o bônus de Vitalidade e as suspensões em “Enquanto ativo”.</small>
        <button type="button" id="addSize">Adicionar contas de PV</button>
        <small id="sizeNotice" role="status"></small>
      </details>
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
  let editing = null, originalParameter = null;
  function reset() {
    editing = null;
    originalParameter=null;
    kind.disabled = false;
    get("button[type=submit]").textContent="Salvar criação";
    effects.clear();
    get("#sizeNotice").textContent="";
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
      const id=originalParameter && (editing || originalParameter.nome===label)
        ? originalParameter.id : parameterId(label);
      const p = {id, nome:label, tipo:mode.value, obrigatorio:get("#required").checked};
      if (mode.value === "selecao") {
        p.opcoes = get("#choices").value.split(",").map(v => v.trim()).filter(Boolean);
        if (p.opcoes.length < 2 || new Set(p.opcoes.map(normalize)).size !== p.opcoes.length)
          return fail("Informe pelo menos duas opções, sem repetir nomes.");
      }
      parametros.push(p);
    }
    let efeitos;
    try { efeitos=lerEfeitos(effects,parametros,originalParameter); }
    catch (err) { return fail(err.message); }
    const max=get("#limit").valueAsNumber, uses=get("#uses").valueAsNumber;
    if (![max,uses].every(Number.isSafeInteger)) return fail("Revise os limites de uso.");
    const item = {id:editing || crypto.randomUUID(), nome, descricao, custo, categoria:category.value,
      parametros, efeitos, repeticoes:{permitido:max!==1,maximo:max||null}};
    if (uses) item.usos={quantidade:uses,periodo:get("#period").value};
    if (get("#interval").value) {
      if (!uses || item.usos.periodo!=="turno") return fail("Para usar um intervalo em turnos, defina os usos e escolha o período Turno.");
      item.usos.intervalo=get("#interval").valueAsNumber;
    }
    const exportId=slug(nome);
    try {
      const saved = read();
      const matches = x => x.id!==editing && normalize(x.nome) === normalize(nome);
      const sameName=editing && saved.some(x=>x.item.id===editing && normalize(x.item.nome)===normalize(nome));
      if ((!sameName && catalogs[type].some(matches)) || saved.some(x => x.type === type && matches(x.item)))
        return fail("Já existe uma criação desse tipo com esse nome.");
      const row={type,item,exportId};
      if (editing) {
        const i=saved.findIndex(r=>r.item.id===editing);
        if (i<0) return fail("Criação removida em outra aba.");
        if (linked(editing) && JSON.stringify(saved[i].item.parametros)!==JSON.stringify(parametros))
          return fail("Há uma raça vinculada. Duplique a criação para mudar os parâmetros.");
        saved[i]=row;
      } else saved.push(row);
      const plan=planejar(saved);
      row.exportId=plan.find(p=>p.local===item.id).data.id;
      localStorage.setItem("experimental:anatomia:" + storageKey,JSON.stringify(saved));
    } catch {
      return fail("Não foi possível salvar. Confira o armazenamento do navegador.");
    }
    const action=editing?"edit":"add";
    if (editing) Object.assign(catalogs[type].find(x=>x.id===editing),item);
    else catalogs[type].push(item);
    reset();
    render(item.id);
    onSave(type,item,action);
    if (action==="edit") { panel.open=true; get("#library").open=true; }
  };
  configure();
  const mine=get("#mine"), notice=get("#library [role=status]");
  function linked(id) {
    const races=JSON.parse(localStorage.getItem("experimental:anatomia:" + "pi-flash.racas.v1") || "[]");
    return races.some(r=>[...r.vantagens,...r.desvantagens,r.habilidade].some(x=>x?.id===id));
  }
  function render(id) {
    const rows=read(), plan=planejar(rows);
    mine.replaceChildren();
    for (const {type,item} of rows) mine.add(new Option(names[type]+" · "+item.nome,item.id));
    if (id && plan.some(p=>p.local===id)) mine.value=id;
    if (!rows.length) mine.add(new Option("Nenhuma criação salva",""));
    mine.disabled=get("#actions").hidden=get("#batch").hidden=!rows.length;
    const current=plan.find(p=>p.local===mine.value);
    notice.textContent="";
    if (!current) return;
    const single=[current], code=trecho(single);
    get("#destination").textContent="Prévia · "+current.file+".js · nº "+current.data.numero+" · "+current.data.id;
    get("#code").textContent=code;
    get("#copy").onclick=async()=>{
      try { await navigator.clipboard.writeText(code); notice.textContent="Código copiado."; }
      catch { get("#destination").parentElement.open=true; notice.textContent="Copie o trecho na prévia ou baixe o TXT."; }
    };
    get("#js").onclick=()=>baixar(current.data.id+".js",modulo(single));
    get("#txt").onclick=()=>baixar(current.data.id+".txt",code);
    const downloads=get("#downloads");
    downloads.replaceChildren();
    for (const file of ["advantages","disadvantages"]) {
      const items=plan.filter(p=>p.file===file);
      if (!items.length) continue;
      for (const ext of ["js","txt"]) {
        const b=document.createElement("button");
        b.textContent=(file==="advantages"?"Vantagens e raciais":"Desvantagens")+" ("+items.length+") ."+ext;
        b.onclick=()=>baixar(file+"-novos."+ext,ext==="js"?modulo(items):trecho(items));
        downloads.append(b);
      }
    }
  }
  function edit(duplicate,source) {
    const row=source || read().find(r=>r.item.id===mine.value);
    if (!row) return;
    const {type,item}=row;
    reset();
    panel.open=true;
    editing=duplicate?null:item.id;
    kind.value=type;
    kind.disabled=!duplicate;
    configure();
    get("#title").value=item.nome+(duplicate?" (cópia)":"");
    category.value=item.categoria;
    points.value=item.custo ?? "";
    if (item.custo===null) get("#hint").textContent="O original tem custo variável. Informe o custo desta cópia para salvá-la.";
    get("textarea").value=item.descricao;
    get("#limit").value=item.repeticoes.maximo??0;
    get("#interval").value=item.usos?.intervalo??"";
    get("#uses").value=item.usos?.quantidade||0;
    get("#period").value=item.usos?.periodo||"combate";
    const p=item.parametros[0];
    if (p) {
      mode.value=p.tipo;
      get("#field").value=p.nome;
      originalParameter=p;
      get("#required").checked=p.obrigatorio;
      get("#choices").value=p.opcoes?.join(", ")||"";
    }
    parameter();
    item.efeitos.forEach(e=>effects.add(e));
    get("button[type=submit]").textContent=duplicate?"Salvar cópia":"Salvar alterações";
    get("#title").focus();
  }
  const source=get("#source"), official=get("#official"), entries=[];
  for (const [title,list,type] of [
    ["Vantagens",advantages.filter(a=>a.categoria!=="Racial"),"vantagens"],
    ["Habilidades raciais",advantages.filter(a=>a.categoria==="Racial"),"skill"],
    ["Desvantagens",disadvantages,"desvantagens"]
  ]) {
    const group=document.createElement("optgroup");
    group.label=title;
    for (const item of [...list].sort((a,b)=>a.nome.localeCompare(b.nome,"pt-BR"))) {
      group.append(new Option(item.nome+" · nº "+item.numero,String(entries.length)));
      entries.push({type,item});
    }
    source.append(group);
  }
  const original=()=>entries[Number(source.value)];
  const preview=official.querySelector("pre");
  source.onchange=()=>{
    const {item,type}=original();
    get("#modelNotice").textContent="";
    get("#sourceInfo").textContent=[names[type],item.categoria,item.custo===null?"Custo variável":item.custo+" pt",item.descricao].join(" · ");
    preview.textContent=trecho([{data:item}]);
  };
  source.onchange();
  get("#copyModel").onclick=async()=>{
    try {
      await navigator.clipboard.writeText(preview.textContent);
      get("#modelNotice").textContent="Código original copiado.";
    } catch {
      preview.parentElement.open=true;
      get("#modelNotice").textContent="Selecione o código na prévia para copiar.";
    }
  };
  get("#useModel").onclick=()=>{
    edit(true,structuredClone(original()));
    official.open=false;
  };
  get("#edit").onclick=()=>edit(false);
  get("#duplicate").onclick=()=>edit(true);
  get("#delete").onclick=()=>{
    try {
      const id=mine.value, rows=read(), row=rows.find(r=>r.item.id===id);
      if (!row) return;
      if (linked(id)) {
        notice.textContent="Uma raça salva usa esta criação. Remova o vínculo antes de excluir.";
        return;
      }
      if (!confirm("Excluir “"+row.item.nome+"” deste navegador?")) return;
      localStorage.setItem("experimental:anatomia:" + storageKey,JSON.stringify(rows.filter(r=>r!==row)));
      const list=catalogs[row.type], index=list.findIndex(x=>x.id===id);
      if (index>=0) list.splice(index,1);
      if (editing===id) {reset();panel.open=true;}
      onSave(row.type,row.item,"delete");
      render();
      notice.textContent="Criação excluída.";
    } catch { notice.textContent="Falha ao excluir. Confira o armazenamento local."; }
  };
  mine.onchange=()=>render(mine.value);
  try { render(); } catch { notice.textContent="Não foi possível abrir as criações."; }
  return type => {
    if (editing) reset();
    kind.value = type;
    configure();
    panel.open = true;
    get("#title").focus();
    panel.scrollIntoView({block:"start"});
  };
}
