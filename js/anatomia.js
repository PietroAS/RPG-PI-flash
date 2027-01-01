import { PARTES, humanoide, definirPartes, state } from "./state.js";
import { byId, num } from "./utils.js";

// definirPartes cria novos objetos em toda troca de anatomia ou de ficha.
let primeira;
export function renderPartes(atualizar) {
  if (primeira === PARTES[0]) return;
  primeira = PARTES[0];
  document.querySelectorAll(".recursos-vitais [data-parte]").forEach(el => el.remove());
  const modelo = byId("modeloParte");
  for (const tipo of ["pv", "ar"]) byId("barras" + tipo.toUpperCase()).replaceChildren();
  for (const { id, nome } of PARTES) {
    const card = modelo.content.firstElementChild.cloneNode(true);
    card.dataset.parte = id;
    card.querySelector(".titulo").textContent = nome;
    for (const tipo of ["pv", "ar"]) {
      const prefixo = tipo === "pv" ? "vida" : "arm";
      card.querySelector("." + (tipo === "pv" ? "vida" : "armadura")).id = prefixo + "-" + id;
      const extra = card.querySelector('[id^="' + prefixo + 'Extra"]');
      extra.id = prefixo + "Extra-" + id;
      extra.value = state.extras[tipo][id] || "";
      extra.setAttribute("aria-label", nome + " · " + extra.placeholder);
      extra.addEventListener("input", () => {
        state.extras[tipo][id] = num(extra.value);
        atualizar();
      });

      const box = byId("modeloBarra").content.firstElementChild.cloneNode(true);
      box.className = "status-box " + tipo;
      box.firstChild.textContent = nome;
      box.title = nome;
      for (const el of [box, ...box.querySelectorAll("button")]) {
        el.dataset.id = id;
        el.dataset.type = tipo;
      }
      byId("barras" + tipo.toUpperCase()).append(box);
    }
    modelo.before(card);
  }
}

export function iniciarAnatomia(atualizar) {
  const form = byId("anatomia");
  const lista = byId("regioes");
  const resumo = byId("resumoAnatomia");
  let rascunho, proximo;

  function resumir() {
    const n = rascunho.length;
    const soma = campo => rascunho.reduce((s, p) => s + (p[campo] || 0), 0).toLocaleString("pt-BR");
    resumo.textContent = (n === 1 ? "1 região" : n + " regiões") +
      " · " + soma("vida") + " PV base · " + soma("ar") + " AR base";
  }

  function incluir(parte, posicao) {
    const id = proximo++;
    rascunho.splice(posicao, 0, { ...parte, id });
    desenhar();
    const campo = lista.children[posicao].querySelector("input");
    campo.focus();
    campo.select();
  }

  function desenhar() {
    lista.replaceChildren();
    rascunho.forEach((parte, i) => {
      const linha = document.createElement("div");
      linha.className = "regiao";
      linha.innerHTML = `
        <label>Região<input type="text" required pattern=".*\\S.*"></label>
        <label>PV base<input type="number" required min="0.5" step="0.5"></label>
        <label>AR base<input type="number" required min="0" step="0.5"></label>
        <div class="acoes">
          <button class="btn small" type="button">Duplicar</button>
          <button class="btn small" type="button">Remover</button>
        </div>`;
      const campos = ["nome", "vida", "ar"];
      linha.querySelectorAll("input").forEach((el, j) => {
        el.value = parte[campos[j]];
        el.oninput = () => {
          parte[campos[j]] = j ? el.valueAsNumber : el.value;
          resumir();
        };
      });
      const [duplicar, remover] = linha.querySelectorAll("button");
      duplicar.onclick = () => incluir({ ...parte, nome: parte.nome + " (cópia)" }, i + 1);
      remover.disabled = rascunho.length === 1;
      remover.onclick = () => {
        rascunho.splice(i, 1);
        desenhar();
      };
      lista.append(linha);
    });
    resumir();
  }

  function carregar(origem) {
    rascunho = origem.map(p => ({ ...p }));
    proximo = Math.max(6, ...PARTES.map(p => p.id)) + 1;
    desenhar();
  }
  const secao = byId("personagem");
  secao.ontoggle = () => { if (secao.open) carregar(PARTES); };
  byId("novaParte").onclick = () => incluir({ nome: "", vida: 2, ar: 0 }, rascunho.length);
  byId("humanoide").onclick = () => carregar(humanoide);
  byId("cancelarPartes").onclick = () => carregar(PARTES);
  form.onsubmit = ev => {
    ev.preventDefault();
    const removidas = PARTES.filter(p => !rascunho.some(r => r.id === p.id));
    if (removidas.length && !confirm("Remover estas regiões e seus danos e extras? " +
        removidas.map(p => p.nome).join(", "))) return;
    definirPartes(rascunho);
    atualizar();
    byId("painelConstrutores").close();
    document.querySelector(".recursos-vitais").scrollIntoView();
  };
}
