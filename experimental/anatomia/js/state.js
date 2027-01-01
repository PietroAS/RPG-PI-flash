// ==================================================
// 📦 MODELO E ESTADO
// ==================================================

// Define partes do corpo com base e ID
export const PARTES = [
  { id: 6, nome: "Cabeça", vida: 2, ar: 0 },
  { id: 5, nome: "Tronco", vida: 3, ar: 0 },
  { id: 4, nome: "Perna 1", vida: 2, ar: 0 },
  { id: 3, nome: "Perna 2", vida: 2, ar: 0 },
  { id: 2, nome: "Braço 1", vida: 2, ar: 0 },
  { id: 1, nome: "Braço 2", vida: 2, ar: 0 },
];

// Estado da ficha (extras, gasto e dark mode)
export const state = {
  arc: {},
  extras: { pv: {}, ar: {}, mana: 0, pa: 0 },
  gasto: { pv: {}, ar: {}, mana: 0, pa: 0 },
  dark: false,
};

// Inicializa todas as partes com 0
PARTES.forEach((p) => {
  state.extras.pv[p.id] = 0;
  state.extras.ar[p.id] = 0;
  state.gasto.pv[p.id] = 0;
  state.gasto.ar[p.id] = 0;
});

export const humanoide = PARTES.map(p => ({ ...p }));

// Mantém a referência usada pelos cálculos. Os valores pertencem ao ID, não à posição.
export function definirPartes(lista = humanoide, extras = state.extras, gasto = state.gasto) {
  const ids = new Set();
  if (!Array.isArray(lista) || !lista.length) throw Error("Anatomia vazia");
  const partes = lista.map(({ id, nome, vida, ar }) => {
    if (!Number.isSafeInteger(id) || id < 1 || ids.has(id) ||
        typeof nome !== "string" || !nome.trim() ||
        !Number.isFinite(vida) || vida <= 0 || !Number.isFinite(ar) || ar < 0)
      throw Error("Região inválida");
    ids.add(id);
    return { id, nome: nome.trim(), vida, ar };
  });
  for (const [alvo, origem] of [[state.extras, extras], [state.gasto, gasto]]) {
    for (const tipo of ["pv", "ar"]) {
      alvo[tipo] = Object.fromEntries(partes.map(({ id }) => {
        const valor = Number(origem?.[tipo]?.[id]);
        return [id, Number.isFinite(valor) ? valor : 0];
      }));
    }
  }
  PARTES.splice(0, PARTES.length, ...partes);
}
