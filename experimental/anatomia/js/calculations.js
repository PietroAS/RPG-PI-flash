import { aplicarVida } from "./character.js";
// ==================================================
// 📦 IMPORTAÇÕES
// ==================================================

import { PARTES, state } from "./state.js";
import { num, byId } from "./utils.js";

// ==================================================
// 🧮 CÁLCULOS BASE E TOTAIS
// ==================================================

// Lê atributos da ficha
export const getAtributo = (id) => num(byId(id)?.value);

// Calcula base de vida, armadura, mana e PA
export const vidaBaseParte = (v) =>
  aplicarVida(v + getAtributo("vitalidade") + Math.floor(getAtributo("corpo") / 3), state.arc.criacao?.efeitosPV);

export const arBaseParte = (v) => v;

export const manaBase = () => getAtributo("espirito") * (state.arc.expand ? 5 : 2) + (state.arc.spec ? getAtributo(state.arc.spec) : 0) + 1;

export const paBase = () => 2 + getAtributo("agilidade");

export const nivelFrenesi = () => Math.min(3, Math.max(0, Math.trunc(num(state.arc.frenesi))));
export const bonusDefesa = () =>
  Math.floor((getAtributo("forca") + getAtributo("agilidade") + getAtributo("destreza")) / 3)
  - penalidadeFrenesi();

export const penalidadeFrenesi = () => nivelFrenesi() >= 2 ? 1 : 0;

// Inclui o restante do turno de execução.
export const exaustao = () => Math.min(3, Math.trunc(num(state.arc.exaustao)));
export function encerrarProtecao() {
  delete state.arc.cargasInterceptacao;
  delete state.arc.aliadoProtegido;
}

export const dadoProtecao = corpo => calcularDados(Math.floor(num(corpo)/2));
export function defesaRecebida() {
  // Cada protetor segue seu próprio turno. A ficha do aliado atualiza a lista na mesa.
  return (state.arc.protetores || []).map(dadoProtecao).filter(d=>d!=="-").join(" + ");
}

export function renovarPA() {
  encerrarProtecao();
  if (exaustao()) {
    if (state.arc.turnoExausto) state.arc.frenesi = 0;
    state.arc.exaustao = exaustao() - 1;
    state.arc.turnoExausto = exaustao() > 0;
  }
  state.gasto.pa = 0;
}

// Totais (base + extras)
export const totalPV = (id) =>
  vidaBaseParte(PARTES.find((p) => p.id === id).vida) +
  num(state.extras.pv[id]);

export const totalAR = (id) =>
  arBaseParte(PARTES.find((p) => p.id === id).ar) + num(state.extras.ar[id]);

export const totalMana = () => manaBase() + num(state.extras.mana);

export const totalPA = () => paBase() + num(state.extras.pa);

// Valores atuais (total - gasto)
export const atualPV = (id) => {
  const gasto = Number(state.gasto.pv[id] ?? 0) || 0;
  return totalPV(id) - gasto;
};

export const atualAR = (id) => {
  const gasto = Number(state.gasto.ar[id] ?? 0) || 0;
  return totalAR(id) - gasto;
};

export const atualMana = () => {
  const gasto = Number(state.gasto.mana ?? 0) || 0;
  return totalMana() - gasto;
};

export const atualPA = () => {
  if (exaustao()) return 0;
  const gasto = Number(state.gasto.pa ?? 0) || 0;
  return totalPA() - gasto;
};

// ==================================================
// 🎲 CÁLCULO DE DADOS
// ==================================================

export function calcularDados(v) {
  const val = num(v);

  if (val <= 0) return "-";

  const d12 = Math.floor(val / 5);
  const resto = val % 5;

  const map = {
    1: 4,
    2: 6,
    3: 8,
    4: 10,
  };

  const cont = {};

  if (d12) cont[12] = d12;

  if (resto) {
    cont[map[resto]] = (cont[map[resto]] || 0) + 1;
  }

  return [12, 10, 8, 6, 4]
    .filter((l) => cont[l])
    .map((l) => `${cont[l]}d${l}`)
    .join(" + ");
}
