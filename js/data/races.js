// Catálogo de raças de referência, baseado em REGRAS.md.
// especializacao concede +1; null permite escolher qualquer especialização da ficha.
// Vantagens e desvantagens referenciam os IDs dos respectivos catálogos.
// parametros em uma referência substitui somente as opções indicadas para a raça.
// A habilidade única é uma vantagem de categoria Racial e não entra no custo final.
// Custo final = soma dos custos das vantagens - soma dos custos das desvantagens.
// O construtor deve validar escolhas, resolver referências e calcular o custo.
// Nenhuma raça é aplicada automaticamente à ficha por este arquivo.
export const races = [
  {
    numero: 1,
    id: "humano",
    nome: "Humano",
    especializacao: null,
    vantagens: [{ id: "rapido-aprendizado" }],
    desvantagens: [{ id: "raca-sem-magia" }],
    habilidade: { id: "versatil" },
  },

  {
    numero: 2,
    id: "elfo",
    nome: "Elfo",
    especializacao: "destreza",
    vantagens: [
      { id: "visao-aguçada" },
      { id: "olhos-noturnos" },
      {
        id: "ligacao-elemental",
        parametros: [
          {
            id: "elemento",
            opcoes: ["natureza", "ar"],
          },
        ],
      },
    ],
    desvantagens: [
      { id: "orgulhoso" },
      { id: "vaidoso" },
    ],
    habilidade: { id: "passos-leves" },
  },

  {
    numero: 3,
    id: "anao",
    nome: "Anão",
    especializacao: "resistencias",
    vantagens: [
      { id: "pele-grossa" },
      { id: "resistencia-fisica" },
    ],
    desvantagens: [{ id: "lento" }],
    habilidade: { id: "determinacao-ana" },
  },

  {
    numero: 4,
    id: "orc",
    nome: "Orc",
    especializacao: "forca",
    vantagens: [
      { id: "forca-de-vontade" },
      { id: "determinado" },
    ],
    desvantagens: [
      { id: "ma-fama" },
      { id: "debil-mental" },
    ],
    habilidade: { id: "furia-menor" },
  },

  {
    numero: 5,
    id: "pequenino",
    nome: "Pequenino (Halfling)",
    especializacao: "agilidade",
    vantagens: [
      { id: "furtivo" },
      { id: "sorte" },
    ],
    desvantagens: [{ id: "fraco" }],
    habilidade: { id: "pequeno-e-esperto" },
  },

  {
    numero: 6,
    id: "goblin",
    nome: "Goblin",
    especializacao: "destreza",
    vantagens: [
      { id: "audicao-apurada" },
      { id: "olhos-noturnos" },
      { id: "furtivo" },
      { id: "instinto-de-perigo" },
    ],
    desvantagens: [
      { id: "corpo-fragil" },
      { id: "odiado-universalmente" },
      { id: "fraco" },
    ],
    habilidade: { id: "improviso-goblin" },
  },

  {
    numero: 7,
    id: "saci",
    nome: "Saci",
    especializacao: "percepcao",
    vantagens: [{ id: "instinto-de-perigo" }],
    desvantagens: [
      { id: "fraco" },
      { id: "curioso" },
      { id: "perneta" },
    ],
    habilidade: { id: "redemoinho" },
  },
  {
    numero: 8,
    id: "lunari",
    nome: "Lunari (Povo da Lua)",
    especializacao: "percepcao",
    vantagens: [
      {id:"olhos-noturnos"},
      {id:"visao-aguçada"},
      {id:"ligacao-elemental", parametros:[{id:"elemento", opcoes:["luz","sombra","natureza","morte","arcana"]}]},
    ],
    desvantagens: [{id:"fotossensibilidade"}],
    habilidade: {id:"canto-lunar"},
  },
  {
    numero: 9,
    id: "fada",
    nome: "Fada",
    especializacao: "carisma",
    vantagens: [
      { id: "voar" },
      { id: "afinidade-elemental-avancada", parametros: [{ id: "elemento", escolhaDoJogador: true }] },
      { id: "reflexos-rapidos" },
    ],
    desvantagens: [{ id: "corpo-enfraquecido" }, { id: "ingenuo" }, { id: "curioso" }],
    habilidade: { id: "mudar-de-tamanho" },
  },
];

