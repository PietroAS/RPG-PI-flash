export const TIPOS_EFEITO = ["Buff", "Debuff", "Dano", "Especial", "Narrativo"];

export const ALVOS_EFEITO = ["Self", "Inimigo", "Aliado", "Qualquer", "Todos"];

export const OPERADORES_EFEITO = ["+", "-", "*", "/"];

// Campos da ficha que podem ser afetados por efeitos.
// Os campos de PV e AR por parte do corpo são provisórios.
export const CAMPOS_AFETAVEIS = [
  "corpo",
  "mente",
  "espirito",
  "forca",
  "agilidade",
  "destreza",
  "resistencias",
  "vitalidade",
  "sabedoria",
  "inteligencia",
  "carisma",
  "percepcao",
  "mana",
  "pa",
  "pv",
  "pv_partes_corpo",
  "pv_cabeca",
  "pv_tronco",
  "pv_perna_1",
  "pv_perna_2",
  "pv_braco_1",
  "pv_braco_2",
  "ar",
  "ar_partes_corpo",
  "ar_cabeca",
  "ar_tronco",
  "ar_perna_1",
  "ar_perna_2",
  "ar_braco_1",
  "ar_braco_2",
];
