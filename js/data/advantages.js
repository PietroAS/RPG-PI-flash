export const origensLunares = {
  "Lua Cheia": {
    "elemento": "luz",
    "nome": "Luz",
    "efeito": "Por 3 turnos, ilumina a zona do cantor, elimina as penalidades da escuridão natural e revela pessoas e objetos escondidos nessa zona."
  },
  "Lua Nova": {
    "elemento": "sombra",
    "nome": "Sombra",
    "efeito": "Por 3 turnos, abafa os sons do próprio cantor e concede +2 em testes de furtividade que dependam de silêncio."
  },
  "Lua Crescente": {
    "elemento": "natureza",
    "nome": "Natureza",
    "efeito": "O cantor ou um aliado na mesma zona recupera 1 PV em uma parte do corpo à escolha, até o máximo daquela parte."
  },
  "Lua Minguante": {
    "elemento": "morte",
    "nome": "Morte",
    "efeito": "Um inimigo na mesma zona sofre −1 no próximo teste de ataque que fizer em até 3 turnos."
  },
  "Eclipse": {
    "elemento": "arcana",
    "nome": "Arcana",
    "efeito": "A próxima magia que o cantor conjurar em até 3 turnos custa 1 mana a menos, com custo mínimo de 1 mana."
  }
};

export const advantages = [
  {
    numero: 1,
    id: "corajoso",
    nome: "Corajoso",
    custo: 1,
    categoria: "Sobrevivência",
    descricao: "Recebe +2 em testes contra medo ou intimidação.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["medo", "intimidacao"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 2,
    id: "boa-memoria",
    nome: "Boa Memória",
    custo: 1,
    categoria: "Profissão",
    descricao:
      "Lembra detalhes importantes com facilidade; +2 em testes de lembrança e conhecimento.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["lembranca", "conhecimento"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 3,
    id: "sorte",
    nome: "Sorte",
    custo: 1,
    categoria: "Sobrevivência",
    descricao: "Uma vez por sessão, pode refazer uma rolagem falha.",
    parametros: [],
    usos: {
      quantidade: 1,
      periodo: "sessao",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["rerrolagem"],

        condicoes: [
          {
            condicao: "resultado",
            valor: "falha",
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 4,
    id: "ambidestro",
    nome: "Ambidestro",
    custo: 2,
    categoria: "Combate",
    descricao: "Não sofre penalidade ao usar a mão não dominante.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["ignorar_penalidade"],

        condicoes: [
          {
            condicao: "origem",
            valor: "mao_secundaria",
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 5,
    id: "reflexos-rapidos",
    nome: "Reflexos Rápidos",
    custo: 2,
    categoria: "Combate",
    descricao: "+2 em testes de Agilidade para esquivas e reações.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["agilidade"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["esquiva", "reacao"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 6,
    id: "voz-encantadora",
    nome: "Voz Encantadora",
    custo: 1,
    categoria: "Social",
    descricao: "+2 em testes de Carisma para convencer ou seduzir.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["carisma"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["convencer", "seduzir"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 7,
    id: "visao-aguçada",
    nome: "Visão Aguçada",
    custo: 1,
    categoria: "Sobrevivência",
    descricao: "+2 em testes de percepção visual e mira.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["percepcao"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valor: "percepcao_visual",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valor: "mira",
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 8,
    id: "audicao-apurada",
    nome: "Audição Apurada",
    custo: 1,
    categoria: "Sobrevivência",
    descricao: "+2 em testes de percepção auditiva e localização de sons.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["percepcao"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["percepcao_auditiva", "localizacao_sons"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 9,
    id: "equilibrio-perfeito",
    nome: "Equilíbrio Perfeito",
    custo: 1,
    categoria: "Movimento",
    descricao:
      "+2 em testes de Agilidade para manter-se de pé ou se mover em superfícies estreitas.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["agilidade"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["equilibrio", "superficie_estreita"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 10,
    id: "forca-de-vontade",
    nome: "Força de Vontade",
    custo: 2,
    categoria: "Sobrevivência",
    descricao:
      "+2 em testes de resistência mental contra medo, controle ou dor.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["resistencias"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["medo", "controle_mental", "dor"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 11,
    id: "pele-grossa",
    nome: "Pele Grossa",
    custo: 2,
    categoria: "Combate",

    descricao:
      "Reduz em 1 ponto todo dano físico recebido, exceto de golpes penetrantes.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "-",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["dano_recebido"],

        condicoes: [
          {
            condicao: "tipo_golpe",
            valor: "penetrante",
            comparacao: "!=",
          },
          {
            condicao: "tipo_dano",
            valor: "fisico",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 12,
    id: "instinto-de-perigo",
    nome: "Instinto de Perigo",
    custo: 2,
    categoria: "Sobrevivência",
    descricao: "Sempre percebe emboscadas ou armadilhas a tempo de reagir.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: ["percepcao"],

        contexto: ["percepcao_automatica"],

        condicoes: [
          {
            condicao: "percepcao",
            valores: ["emboscada", "armadilha"],
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 13,
    id: "rapido-aprendizado",
    nome: "Rápido Aprendizado",
    custo: 2,
    categoria: "Profissão",
    descricao: "Aprende novas perícias ou magias 50% mais rápido.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "*",
          quantidade: 1.5,
        },

        afetados: [],

        contexto: ["aprendizado"],

        condicoes: [
          {
            condicao: "tipo_aprendizado",
            valores: ["pericia", "magia"],
          },
        ],

        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 14,
    id: "sangue-frio",
    nome: "Sangue Frio",
    custo: 1,
    categoria: "Sobrevivência",
    descricao:
      "Mantém a calma sob pressão. Nunca sofre penalidades por pânico.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["ignorar_penalidade"],

        condicoes: [
          {
            condicao: "origem",
            valor: "panico",
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 15,
    id: "aparencia-agradavel",
    nome: "Aparência Agradável",
    custo: 1,
    categoria: "Social",
    descricao:
      "+2 em interações sociais amigáveis. Pode facilitar negociações.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valor: "social",
          },
          {
            condicao: "interacao",
            valor: "amistosa",
          },
        ],

        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 16,
    id: "resistencia-fisica",
    nome: "Resistência Física",
    custo: 2,
    categoria: "Sobrevivência",

    descricao: "+2 em testes de resistência a venenos e doenças.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["resistencias"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["veneno", "doenca"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 17,
    id: "mente-analitica",
    nome: "Mente Analítica",
    custo: 1,
    categoria: "Profissão",

    descricao:
      "+2 em testes de Inteligência para resolver enigmas ou planejar.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["inteligencia"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["enigma", "planejamento"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 18,
    id: "inspiracao-natural",
    nome: "Inspiração Natural",
    custo: 1,
    categoria: "Social",

    descricao:
      "Companheiros próximos recebem +1 em testes sociais quando ele lidera.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Aliado",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "estado",
            valor: "liderando",
          },
          {
            condicao: "distancia",
            valor: "proximo",
          },
          {
            condicao: "tipo_teste",
            valor: "social",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 19,
    id: "determinado",
    nome: "Determinado",
    custo: 2,
    categoria: "Combate",

    descricao: "Pode continuar lutando com 0 PV por 1 turno antes de cair.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 1,
          unidade: "turno",
        },

        afetados: [],

        contexto: ["adiar_incapacitacao"],

        condicoes: [
          {
            condicao: "valor_campo",
            campo: "pv",
            comparacao: "=",
            valor: 0,
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 20,
    id: "olhos-noturnos",
    nome: "Olhos Noturnos",
    custo: 1,
    categoria: "Sobrevivência",

    descricao: "Enxerga parcialmente no escuro (até 10 metros).",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["visao_parcial"],

        condicoes: [
          {
            condicao: "ambiente",
            valor: "escuro",
          },
          {
            condicao: "distancia",
            valor: 10,
            unidade: "metros",
            comparacao: "<=",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 21,
    id: "furtivo",
    nome: "Furtivo",
    custo: 2,
    categoria: "Movimento",

    descricao: "+2 em testes de furtividade e camuflagem.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["furtividade", "camuflagem"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 22,
    id: "perito-em-armas",
    nome: "Perito em Armas",
    custo: 2,
    categoria: "Combate",

    descricao: "Escolha um tipo de arma. Recebe +1 em ataques com ela.",

    parametros: [
      {
        id: "tipoArma",
        nome: "Tipo de arma",
        tipo: "texto",
        obrigatorio: true,
      },
    ],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["ataque"],

        condicoes: [
          {
            condicao: "tipo_arma",
            alvoParametro: "tipoArma",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: null,
    },
  },

  {
    numero: 23,
    id: "aura-de-confianca",
    nome: "Aura de Confiança",
    custo: 1,
    categoria: "Social",

    descricao: "Pessoas tendem a acreditar e seguir suas palavras.",

    parametros: [],

    efeitos: [
      {
        tipo: "Narrativo",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: [],

        condicoes: [],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 24,
    id: "resistencia-magica",
    nome: "Resistência Mágica",
    custo: 2,
    categoria: "Sobrevivência",

    descricao: "Reduz em 2 o dano mágico recebido.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "-",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["dano_recebido"],

        condicoes: [
          {
            condicao: "tipo_dano",
            valor: "magico",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 25,
    id: "espirito-calmo",
    nome: "Espírito Calmo",
    custo: 1,
    categoria: "Sobrevivência",

    descricao: "Não pode ser afetado por magias de pânico ou confusão.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["imunidade"],

        condicoes: [
          {
            condicao: "origem",
            valor: "magia",
          },
          {
            condicao: "efeito_recebido",
            valores: ["panico", "confusao"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 26,
    id: "ligacao-elemental",
    nome: "Ligação Elemental",
    custo: 2,
    categoria: "Magia",

    descricao:
      "Escolha um dos dez elementos. Recebe +2 em magias desse tipo.",

    parametros: [
      {
        id: "elemento",
        nome: "Elemento",
        tipo: "selecao",
        obrigatorio: true,
        opcoes: ["terra", "fogo", "agua", "ar", "raio", "vida", "arcana", "luz", "sombra", "morte"],
      },
    ],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "elemento",
            alvoParametro: "elemento",
          },
          {
            condicao: "tipo_teste",
            valor: "magico",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: 4,
    },
  },

  {
    numero: 27,
    id: "treinamento-militar",
    nome: "Treinamento Militar",
    custo: 2,
    categoria: "Combate",

    descricao: "+2 em testes de estratégia, armas e disciplina.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["estrategia", "armas", "disciplina"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 28,
    id: "sorte-em-combate",
    nome: "Sorte em Combate",
    custo: 2,
    categoria: "Combate",

    descricao:
      "Uma vez por combate, pode ignorar um ataque que teria acertado.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "combate",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["anular_ataque"],

        condicoes: [
          {
            condicao: "resultado_ataque",
            valor: "acertaria",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 29,
    id: "sentido-mistico",
    nome: "Sentido Místico",
    custo: 1,
    categoria: "Sobrevivência",

    descricao: "Percebe presenças mágicas e energias ocultas próximas.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: ["percepcao"],

        contexto: ["percepcao_especial"],

        condicoes: [
          {
            condicao: "distancia",
            valor: "proximo",
          },
          {
            condicao: "percepcao",
            valores: ["presenca_magica", "energia_oculta"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 30,
    id: "espirito-de-equipe",
    nome: "Espírito de Equipe",
    custo: 1,
    categoria: "Social",

    descricao:
      "Aliados próximos recebem +1 em rolagens quando trabalham junto com você.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Aliado",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "estado",
            valor: "cooperando",
          },
          {
            condicao: "distancia",
            valor: "proximo",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  //--------------------------------
  //--------------------------------
  //VANTAGENS MAIORES
  //--------------------------------
  //--------------------------------

  {
    numero: 31,
    id: "regeneracao",
    nome: "Regeneração",
    custo: 4,
    categoria: "Sobrevivência",

    descricao:
      "Recupera 1 PV por turno fora de combate, ou 2 PV com descanso. Imune a sangramento.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: ["pv"],

        contexto: ["recuperacao"],

        condicoes: [
          {
            condicao: "estado",
            valor: "em_combate",
            comparacao: "!=",
          },
          {
            condicao: "estado",
            valor: "descansando",
            comparacao: "!=",
          },
          {
            condicao: "periodicidade",
            valor: "turno",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["pv"],

        contexto: ["recuperacao"],

        condicoes: [
          {
            condicao: "estado",
            valor: "descansando",
          },
          {
            condicao: "periodicidade",
            valor: "turno",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["imunidade"],

        condicoes: [
          {
            condicao: "efeito_recebido",
            valor: "sangramento",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 32,
    id: "mestre-das-armas",
    nome: "Mestre das Armas",
    custo: 3,
    categoria: "Combate",

    descricao:
      "Escolha uma categoria de armas (leve, média ou pesada). +1 em ataque e dano com ela.",

    parametros: [
      {
        id: "categoriaArma",
        nome: "Categoria de arma",
        tipo: "selecao",
        obrigatorio: true,
        opcoes: ["leve", "media", "pesada"],
      },
    ],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["ataque", "dano_causado"],

        condicoes: [
          {
            condicao: "categoria_arma",
            alvoParametro: "categoriaArma",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: 3,
    },
  },

  {
    numero: 33,
    id: "instinto-de-combate",
    nome: "Instinto de Combate",
    custo: 3,
    categoria: "Combate",

    descricao:
      "Sempre age no primeiro turno do combate, independentemente da iniciativa.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["agir_primeiro_turno"],

        condicoes: [],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 34,
    id: "reflexo-sobrenatural",
    nome: "Reflexo Sobrenatural",
    custo: 3,
    categoria: "Combate",

    descricao: "Pode esquivar de ataques mágicos e físicos mesmo surpreendido.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["permitir_acao"],

        condicoes: [
          {
            condicao: "estado",
            valor: "surpreendido",
          },
          {
            condicao: "acao",
            valor: "esquiva",
          },
          {
            condicao: "tipo_ataque",
            valores: ["fisico", "magico"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 35,
    id: "furia-controlada",
    nome: "Fúria Controlada",
    custo: 3,
    categoria: "Combate",

    descricao:
      "Pode entrar em estado de fúria (Força +2, Defesa -2) por 3 turnos. Uma vez por combate.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "combate",
    },

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: ["forca"],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "estado",
            valor: "furia",
          },
          {
            condicao: "tempo",
            valor: 3,
            unidade: "turno",
            comparacao: "<",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Debuff",
        alvo: "Self",

        valor: {
          operador: "-",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["defesa"],

        condicoes: [
          {
            condicao: "estado",
            valor: "furia",
          },
          {
            condicao: "tempo",
            valor: 3,
            unidade: "turno",
            comparacao: "<",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 36,
    id: "aura-curativa",
    nome: "Aura Curativa",
    custo: 4,
    categoria: "Magia",

    descricao: "Cura aliados próximos em 1 PV por turno enquanto concentrado.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Aliado",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: ["pv"],

        contexto: ["recuperacao"],

        condicoes: [
          {
            condicao: "estado",
            valor: "concentrando",
          },
          {
            condicao: "distancia",
            valor: "proximo",
          },
          {
            condicao: "periodicidade",
            valor: "turno",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 37,
    id: "pele-de-aco",
    nome: "Pele de Aço",
    custo: 5,
    categoria: "Combate",

    descricao: "Reduz todo dano recebido em 2 pontos.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "-",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["dano_recebido"],

        condicoes: [],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 38,
    id: "resistencia-elemental",
    nome: "Resistência Elemental",
    custo: 3,
    categoria: "Sobrevivência",

    descricao: "Escolha um elemento. Recebe metade do dano desse tipo.",

    parametros: [
      {
        id: "elemento",
        nome: "Elemento",
        tipo: "selecao",
        obrigatorio: true,
        opcoes: ["terra", "fogo", "agua", "ar", "raio", "vida", "arcana", "luz", "sombra", "morte"],
      },
    ],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "*",
          quantidade: 0.5,
        },

        afetados: [],

        contexto: ["dano_recebido"],

        condicoes: [
          {
            condicao: "elemento",
            alvoParametro: "elemento",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: 4,
    },
  },

  {
    numero: 39,
    id: "sorte-extraordinaria",
    nome: "Sorte Extraordinária",
    custo: 3,
    categoria: "Sobrevivência",

    descricao:
      "Uma vez por sessão, pode transformar uma falha ou falha crítica em sucesso crítico.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "sessao",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["resultado_sucesso_critico"],

        condicoes: [
          {
            condicao: "resultado",
            valores: ["falha", "falha_critica"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 40,
    id: "espirito-indomavel",
    nome: "Espírito Indomável",
    custo: 4,
    categoria: "Sobrevivência",

    descricao:
      "Não pode ser dominado mentalmente ou possuído. Imune a controle mental.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["imunidade"],

        condicoes: [
          {
            condicao: "efeito_recebido",
            valores: ["controle_mental", "possessao"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 41,
    id: "percepcao-total",
    nome: "Percepção Total",
    custo: 3,
    categoria: "Sobrevivência",

    descricao:
      "Pode perceber presenças invisíveis e ocultas ao redor (curta distância).",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: ["percepcao"],

        contexto: ["percepcao_especial"],

        condicoes: [
          {
            condicao: "distancia",
            valor: "curta",
          },
          {
            condicao: "percepcao",
            valores: ["invisivel", "oculto"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 42,
    id: "canalizador",
    nome: "Magia Eficiente",
    custo: 3,
    categoria: "Magia",

    descricao: "Reduz o custo de cada magia em 1 de mana, respeitando o mínimo aplicável.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "-",
          quantidade: 1,
          minimo: 1,
        },

        afetados: [],

        contexto: ["custo"],

        condicoes: [
          {
            condicao: "recurso",
            valor: "mana",
          },
          {
            condicao: "acao",
            valor: "magia",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 43,
    id: "magia-rapida",
    nome: "Magia Rápida",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Pode lançar uma magia simples como ação bônus, além da principal.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 1,
        },

        afetados: [],

        contexto: ["acao_extra"],

        condicoes: [
          {
            condicao: "acao",
            valor: "magia_simples",
          },
        ],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 44,
    id: "defletir",
    nome: "Defletir",
    custo: 5,
    categoria: "Combate",

    descricao:
      "Pode redirecionar um ataque que receberia para outro alvo, uma vez por turno.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "turno",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["redirecionar_ataque"],

        condicoes: [
          {
            condicao: "alvo_original",
            valor: "Self",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 45,
    id: "arma-viva",
    nome: "Arma Viva",
    custo: 3,
    categoria: "Combate",

    descricao:
      "Sua arma tem vínculo mágico e nunca pode ser perdida; retorna ao dono em 1 turno.",

    parametros: [
      {
        id: "arma",
        nome: "Arma vinculada",
        tipo: "texto",
        obrigatorio: true,
      },
    ],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["retorno_item"],

        condicoes: [
          {
            condicao: "arma",
            alvoParametro: "arma",
          },
          {
            condicao: "tempo",
            valor: 1,
            unidade: "turno",
            comparacao: ">=",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 46,
    id: "passos-silenciosos",
    nome: "Passos Silenciosos",
    custo: 3,
    categoria: "Movimento",

    descricao:
      "Move-se sem emitir som algum; quase impossível de detectar por audição.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["movimento_silencioso"],

        condicoes: [],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 47,
    id: "aura-inspiradora",
    nome: "Aura Inspiradora",
    custo: 3,
    categoria: "Social",

    descricao: "Aliados próximos recebem +2 em testes de ataque e coragem.",

    parametros: [],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Aliado",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["ataque"],

        condicoes: [
          {
            condicao: "distancia",
            valor: "proximo",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Buff",
        alvo: "Aliado",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "distancia",
            valor: "proximo",
          },
          {
            condicao: "tipo_teste",
            valor: "coragem",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 48,
    id: "sangue-ancestral",
    nome: "Sangue Ancestral",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Possui poder herdado. Escolha um efeito menor mágico permanente, como chamas nas mãos ou voz ecoante.",

    parametros: [
      {
        id: "efeitoAncestral",
        nome: "Efeito ancestral",
        tipo: "texto",
        obrigatorio: true,
      },
    ],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: [],

        condicoes: [],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 49,
    id: "golpe-especial",
    nome: "Golpe Especial",
    custo: 1,
    categoria: "Combate",

    descricao:
      "Aprenda dois modificadores de Combate Livre por ponto, positivos ou negativos. Combine-os em quantos golpes quiser.",

    parametros: [
      {
        id: "golpe",
        nome: "Modificadores aprendidos",
        tipo: "texto",
        obrigatorio: true,
      },
    ],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: [],

        condicoes: [],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: null,
    },
  },

  {
    numero: 50,
    id: "barreira-magica",
    nome: "Barreira Mágica",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Ganha uma proteção invisível que absorve 5 de dano mágico por combate.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 5,
          renovacao: "combate",
        },

        afetados: [],

        contexto: ["absorcao_dano"],

        condicoes: [
          {
            condicao: "tipo_dano",
            valor: "magico",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 51,
    id: "espirito-protetor",
    nome: "Espírito Protetor",
    custo: 3,
    categoria: "Magia",

    descricao:
      "Uma entidade invisível o guarda; uma vez por sessão, bloqueia um ataque fatal.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "sessao",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["anular_ataque"],

        condicoes: [
          {
            condicao: "resultado_ataque",
            valor: "fatal",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 52,
    id: "imunidade-natural",
    nome: "Imunidade Natural",
    custo: 3,
    categoria: "Sobrevivência",

    descricao: "Imune a doenças e venenos naturais.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["imunidade"],

        condicoes: [
          {
            condicao: "origem",
            valor: "natural",
          },
          {
            condicao: "efeito_recebido",
            valores: ["doenca", "veneno"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 53,
    id: "corpo-etereo",
    nome: "Corpo Etéreo",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Pode se tornar intangível por 1 turno, evitando qualquer ataque físico. 3 vezes por dia.",

    parametros: [],

    usos: {
      quantidade: 3,
      periodo: "dia",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["intangibilidade"],

        condicoes: [
          {
            condicao: "estado",
            valor: "intangibilidade",
          },
          {
            condicao: "tempo",
            valor: 1,
            unidade: "turno",
            comparacao: "<",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["imunidade"],

        condicoes: [
          {
            condicao: "estado",
            valor: "intangibilidade",
          },
          {
            condicao: "tempo",
            valor: 1,
            unidade: "turno",
            comparacao: "<",
          },
          {
            condicao: "efeito_recebido",
            valor: "ataque_fisico",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 54,
    id: "afinidade-elemental-avancada",
    nome: "Afinidade Elemental Avançada",
    custo: 5,
    categoria: "Magia",

    descricao:
      "Dobra o efeito de magias de seu elemento (ex: fogo causa o dobro de dano).",

    parametros: [
      {
        id: "elemento",
        nome: "Elemento",
        tipo: "selecao",
        obrigatorio: true,
        opcoes: ["terra", "fogo", "agua", "ar", "raio", "vida", "arcana", "luz", "sombra", "morte"],
      },
    ],

    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "*",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["efeito_magia"],

        condicoes: [
          {
            condicao: "elemento",
            alvoParametro: "elemento",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: true,
      maximo: 4,
    },
  },

  {
    numero: 55,
    id: "vontade-dos-deuses",
    nome: "Vontade dos Deuses",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Uma vez por campanha, pode pedir uma intervenção divina — o Mestre decide o efeito.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "campanha",
    },

    efeitos: [
      {
        tipo: "Narrativo",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: [],

        condicoes: [],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 56,
    id: "dom-empatico",
    nome: "Dom Empático",
    custo: 3,
    categoria: "Social",

    descricao:
      "Sente emoções e intenções de pessoas próximas. Recebe +2 em testes sociais relacionados a isso.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: [],

        condicoes: [
          {
            condicao: "distancia",
            valor: "proximo",
          },
        ],

        automatizavel: false,
      },

      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "+",
          quantidade: 2,
        },

        afetados: [],

        contexto: ["teste"],

        condicoes: [
          {
            condicao: "tipo_teste",
            valores: ["social_emocao", "social_intencao"],
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 57,
    id: "regeneracao-de-energia",
    nome: "Regeneração de Energia",
    custo: 3,
    categoria: "Magia",

    descricao: "Recupera 2 × Espírito de mana por rodada no total.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: ["mana"],
        contexto: ["recuperacao"],
        condicoes: [],
        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 58,
    id: "mestre-das-sombras",
    nome: "Mestre das Sombras",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Pode fundir-se às sombras por até 3 turnos, ficando invisível em áreas escuras.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["invisibilidade"],

        condicoes: [
          {
            condicao: "estado",
            valor: "invisibilidade",
          },
          {
            condicao: "ambiente",
            valor: "escuro",
          },
          {
            condicao: "tempo",
            valor: 3,
            unidade: "turno",
            comparacao: "<",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 59,
    id: "passo-dimensional",
    nome: "Passo Dimensional",
    custo: 4,
    categoria: "Magia",

    descricao:
      "Pode se teleportar até 10 metros como ação bônus, uma vez por combate.",

    parametros: [],

    usos: {
      quantidade: 1,
      periodo: "combate",
    },

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["permitir_acao"],

        condicoes: [
          {
            condicao: "distancia",
            valor: 10,
            unidade: "metros",
            comparacao: "<=",
          },
          {
            condicao: "acao",
            valor: "teleporte",
          },
          {
            condicao: "tipo_acao",
            valor: "bonus",
          },
        ],

        automatizavel: false,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 60,
    id: "olhar-intimidador",
    nome: "Olhar Intimidador",
    custo: 3,
    categoria: "Social",

    descricao:
      "Na primeira vez que o encararem, inimigos devem testar coragem usando Espírito.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Inimigo",

        valor: null,

        afetados: ["espirito"],

        contexto: ["forcar_teste"],

        condicoes: [
          {
            condicao: "ocorrencias",
            comparacao: "=",
            valor: 1,
          },
          {
            condicao: "tipo_teste",
            valor: "coragem",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 61,
    id: "voar",
    nome: "Voar",
    custo: 3,
    categoria: "Movimento",

    descricao:
      "Possui capacidade de voar. Sua movimentação é triplicada enquanto estiver voando.",

    parametros: [],

    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",

        valor: null,

        afetados: [],

        contexto: ["permitir_acao"],

        condicoes: [
          {
            condicao: "acao",
            valor: "voar",
          },
        ],

        automatizavel: true,
      },

      {
        tipo: "Buff",
        alvo: "Self",

        valor: {
          operador: "*",
          quantidade: 3,
        },

        afetados: [],

        contexto: ["deslocamento"],

        condicoes: [
          {
            condicao: "estado",
            valor: "voando",
          },
        ],

        automatizavel: true,
      },
    ],

    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  //-------------------------------
  // Vantagens Raciais (exclusivas da seleção de raças)
  //-------------------------------
  {
    numero: 62,
    id: "versatil",
    nome: "Versátil",
    custo: 1,
    categoria: "Racial",
    descricao: "Escolha 1 vantagem de até 1 ponto gratuitamente.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: [],
        condicoes: [],
        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 63,
    id: "passos-leves",
    nome: "Passos Leves",
    custo: 1,
    categoria: "Racial",
    descricao: "Elfos não fazem ruído ao se mover devagar.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: ["movimento_silencioso"],
        condicoes: [],
        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 64,
    id: "determinacao-ana",
    nome: "Determinação Anã",
    custo: 1,
    categoria: "Racial",
    descricao: "Pode ignorar penalidade por dor uma vez por combate.",
    parametros: [],
    usos: {
      quantidade: 1,
      periodo: "combate",
    },
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: ["ignorar_penalidade"],
        condicoes: [
          {
            condicao: "origem",
            valor: "dor",
          },
        ],
        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 65,
    id: "furia-menor",
    nome: "Fúria Menor",
    custo: 1,
    categoria: "Racial",
    descricao: "1 vez por combate, +1 no ataque físico por 2 turnos.",
    parametros: [],
    usos: {
      quantidade: 1,
      periodo: "combate",
    },
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",
        valor: {
          operador: "+",
          quantidade: 1,
        },
        afetados: [],
        contexto: ["ataque"],
        condicoes: [
          {
            condicao: "tipo_ataque",
            valor: "fisico",
          },
          {
            condicao: "tempo",
            comparacao: "<",
            valor: 2,
            unidade: "turno",
          },
        ],
        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 66,
    id: "pequeno-e-esperto",
    nome: "Pequeno e Esperto",
    custo: 1,
    categoria: "Racial",
    descricao: "Ataques pesados contra você têm -1 de dano.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",
        valor: {
          operador: "-",
          quantidade: 1,
        },
        afetados: [],
        contexto: ["dano_recebido"],
        condicoes: [
          {
            condicao: "tipo_golpe",
            valor: "pesado",
          },
        ],
        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 67,
    id: "improviso-goblin",
    nome: "Improviso Goblin",
    custo: 1,
    categoria: "Racial",
    descricao: "Armas improvisadas causam +0.5 de dano.",
    parametros: [],
    efeitos: [
      {
        tipo: "Buff",
        alvo: "Self",
        valor: {
          operador: "+",
          quantidade: 0.5,
        },
        afetados: [],
        contexto: ["dano_causado"],
        condicoes: [
          {
            condicao: "tipo_arma",
            valor: "improvisada",
          },
        ],
        automatizavel: true,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },

  {
    numero: 68,
    id: "redemoinho",
    nome: "Redemoinho",
    custo: 1,
    categoria: "Racial",
    descricao: "1x por combate, pode se mover 2 zonas ignorando obstáculos e inimigos.",
    parametros: [],
    usos: {
      quantidade: 1,
      periodo: "combate",
    },
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: ["deslocamento"],
        condicoes: [],
        automatizavel: false,
      },
    ],
    repeticoes: {
      permitido: false,
      maximo: 1,
    },
  },
  {
    numero: 69,
    id: "mudar-de-tamanho",
    nome: "Mudar de Tamanho",
    custo: 1,
    categoria: "Racial",
    descricao: "Uma vez por turno, sem consumir PA, pode alternar entre os tamanhos Minúsculo e Médio. Enquanto estiver no tamanho Médio, recebe +1 em Vitalidade e suspende os efeitos de Corpo Enfraquecido e Reflexos Rápidos. Ao voltar ao tamanho Minúsculo, esses efeitos terminam.\n\nAo crescer, multiplique os PV atuais de cada parte do corpo por 2 e some 1. Ao encolher, divida os PV atuais por 2 e arredonde para o inteiro inferior. Partes com 0 PV ou menos mantêm seus PV atuais nas duas transformações.",
    parametros: [],
    usos: {
      quantidade: 1,
      periodo: "turno"
    },
    efeitos: [
      {
        momento: "enquanto_ativo",
        tipo: "Buff",
        alvo: "Self",
        valor: {
          operador: "+",
          quantidade: 1
        },
        afetados: [
          "vitalidade"
        ],
        contexto: [],
        condicoes: [
          {
            condicao: "estado",
            valor: "tamanho_medio"
          }
        ],
        automatizavel: true
      },
      {
        momento: "enquanto_ativo",
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: [
          "suspender_vantagem"
        ],
        condicoes: [
          {
            condicao: "estado",
            valor: "tamanho_medio"
          }
        ],
        automatizavel: true,
        habilidadeId: "reflexos-rapidos"
      },
      {
        momento: "enquanto_ativo",
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: [],
        contexto: [
          "suspender_desvantagem"
        ],
        condicoes: [
          {
            condicao: "estado",
            valor: "tamanho_medio"
          }
        ],
        automatizavel: true,
        habilidadeId: "corpo-enfraquecido"
      },
      {
        momento: "ao_ativar",
        tipo: "Especial",
        alvo: "Self",
        valor: {
          operador: "*",
          quantidade: 2,
          adicional: 1,
          arredondarAbaixo: false
        },
        afetados: [
          "pv_partes_corpo"
        ],
        contexto: [
          "pv_atuais_partes"
        ],
        condicoes: [
          {
            condicao: "estado",
            valor: "tamanho_medio"
          }
        ],
        automatizavel: true
      },
      {
        momento: "ao_desativar",
        tipo: "Especial",
        alvo: "Self",
        valor: {
          operador: "/",
          quantidade: 2,
          adicional: 0,
          arredondarAbaixo: true
        },
        afetados: [
          "pv_partes_corpo"
        ],
        contexto: [
          "pv_atuais_partes"
        ],
        condicoes: [
          {
            condicao: "estado",
            valor: "tamanho_medio"
          }
        ],
        automatizavel: true
      }
    ],
    repeticoes: {
      permitido: false,
      maximo: 1
    }
  },
  {
    numero: 70,
    id: "canto-lunar",
    nome: "Canto Lunar",
    custo: 1,
    categoria: "Racial",
    descricao: "Escolha uma origem lunar ao criar o personagem. O canto pode ser usado uma vez a cada 5 turnos. " +
      Object.entries(origensLunares).map(([fase, dados]) => fase + " (" + dados.nome + ") — " + dados.efeito).join(" "),
    parametros: [{id:"origemLunar", nome:"Origem lunar", tipo:"selecao", obrigatorio:true, opcoes:Object.keys(origensLunares)}],
    usos: {quantidade:1, periodo:"turno", intervalo:5},
    efeitos: [{tipo:"Especial", alvo:"Self", momento:"ao_ativar", valor:null,
      afetados:[], contexto:[], condicoes:[], automatizavel:false}],
    repeticoes: {permitido:false, maximo:1},
  },
  {
    "numero": 71,
    "id": "metamagia",
    "nome": "Metamagia",
    "custo": 2,
    "categoria": "Magia",
    "descricao": "Ajuste os valores numéricos de qualquer feitiço conhecido sem adicionar efeitos ou propriedades. Recalcule a mana sem cobrar PA extra.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    "numero": 72,
    "id": "dominio-elemental",
    "nome": "Domínio Elemental",
    "custo": 5,
    "categoria": "Magia",
    "descricao": "Improvisar com o elemento escolhido custa 2 PA básicos, sem exigir feitiços prévios. Cada novo elemento custa 5 pontos.",
    "parametros": [
      {
        "id": "elemento",
        "nome": "Elemento",
        "tipo": "selecao",
        "obrigatorio": true,
        "opcoes": ["terra", "fogo", "agua", "ar", "raio", "vida", "arcana", "luz", "sombra", "morte"]
      }
    ],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": true,
      "maximo": 10
    }
  },
  {
    "numero": 73,
    "id": "magia-de-sangue",
    "nome": "Magia de Sangue",
    "custo": 4,
    "categoria": "Magia",
    "descricao": "Cada PV próprio sacrificado fornece 2 de mana. Escolha a região, ignore armadura e reduções de dano e faça o salvamento normal se ela chegar a zero. O sangue de um oponente fornece 1 de mana por PV que ele perdeu. É possível combinar sangue e mana na conjuração.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    "numero": 74,
    "id": "grimorio",
    "nome": "Grimório",
    "custo": 3,
    "categoria": "Magia",
    "descricao": "Registre feitiços em um livro, pergaminho ou equivalente. Só os memorizados ocupam espaços de conhecimento. Conjurar diretamente do grimório exige acesso a ele e custa 1 PA adicional. Sem o grimório, os feitiços registrados apenas nele ficam indisponíveis.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    "numero": 75,
    "id": "mana-selvagem",
    "nome": "Mana Selvagem",
    "custo": 3,
    "categoria": "Magia",
    "descricao": "Durante a canalização, absorva mana ambiental a cada turno. O mestre define a concentração local. Inexistente concede 0, baixa +1, normal +2, elevada +3 e extrema +5.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    "numero": 76,
    "id": "canalizacao-coletiva",
    "nome": "Canalização Coletiva",
    "custo": 3,
    "categoria": "Magia",
    "descricao": "Apenas o condutor precisa desta vantagem e de conhecer a magia. Os demais contribuem voluntariamente com mana. Todos comprometem seus PA e fazem seus próprios testes de concentração. Se o condutor for interrompido, o ritual termina.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    "numero": 77,
    "id": "frenesi",
    "nome": "Frenesi",
    "custo": 2,
    "categoria": "Combate",
    "descricao": "Cada acerto aumenta Frenesi em 1 nível, até 3. Some +1 de dano físico por nível a partir do próximo golpe. No nível 1, a defesa permanece normal. Nos níveis 2 e 3, aplique −1 à defesa. Cada erro reduz 1 nível, até zero. Um turno inteiro sem atacar encerra o efeito. Em ataques múltiplos, atualize o nível após cada golpe e some o bônus antes de dividir o dano.",
    "parametros": [],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "combate"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    numero: 78,
    id: "mana-expandida",
    nome: "Mana Expandida",
    custo: 3,
    categoria: "Magia",
    descricao: "Mana máxima = 5 × Espírito + Especialização + 1.",
    parametros: [],
    efeitos: [
      {
        tipo: "Especial",
        alvo: "Self",
        valor: null,
        afetados: ["mana"],
        contexto: ["mana_maxima"],
        condicoes: [],
        automatizavel: false,
      },
    ],
    repeticoes: { permitido: false, maximo: 1 },
  },
  {
    "numero": 79,
    "id": "especialista-em-feitico",
    "nome": "Especialista em Feitiço",
    "custo": 1,
    "categoria": "Magia",
    "descricao": "Escolha um feitiço conhecido. Aumente ou reduza seus valores numéricos sem adicionar efeitos ou propriedades. Recalcule a mana sem cobrar PA extra.",
    "parametros": [
      {
        "id": "feitico",
        "nome": "Feitiço conhecido",
        "tipo": "texto",
        "obrigatorio": true
      }
    ],
    "efeitos": [
      {
        "tipo": "Especial",
        "alvo": "Self",
        "valor": null,
        "afetados": [],
        "contexto": [
          "magia"
        ],
        "condicoes": [],
        "automatizavel": false
      }
    ],
    "repeticoes": {
      "permitido": false,
      "maximo": 1
    }
  },
  {
    numero: 80,
    id: "conjuracao-gratuita",
    nome: "Conjuração Gratuita",
    custo: 3,
    categoria: "Magia",
    descricao: "Permite custo final de 0 mana se a soma dos custos e descontos for zero ou negativa. Não concede desconto adicional nem gera mana. PA, recargas e demais requisitos continuam valendo.",
    parametros: [],
    efeitos: [{ tipo: "Especial", alvo: "Self", valor: null, afetados: ["mana"], contexto: ["magia"], condicoes: [], automatizavel: false }],
    repeticoes: { permitido: false, maximo: 1 },
  },
  {"numero": 81, "id": "mente-alerta", "nome": "Mente Alerta", "custo": 2, "categoria": "Combate", "descricao": "Some +2 a cada teste de Espírito para remover Atordoar, inclusive no primeiro turno. No segundo, some também o bônus normal de +1.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
  {"numero": 82, "id": "imunidade-a-atordoar", "nome": "Imunidade a Atordoar", "custo": 4, "categoria": "Combate", "descricao": "Atordoar não retira seus PA. O ataque ainda causa dano e aplica seus outros efeitos. Esta vantagem não protege contra Exaustivo ou Cansativo.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
  {"numero": 83, "id": "base-firme", "nome": "Base Firme", "custo": 2, "categoria": "Combate", "descricao": "Quando um golpe com Derrubar acertar, role Corpo + Agilidade. Se igualar ou superar o acerto final, permaneça de pé. O dano e os outros efeitos continuam valendo.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
  {"numero": 84, "id": "pegada-firme", "nome": "Pegada Firme", "custo": 1, "categoria": "Combate", "descricao": "Ao sofrer Desarmar, role Corpo + Força. Se igualar ou superar o acerto final, mantenha o equipamento na mão. Faça um teste por equipamento ameaçado.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
  {"numero": 85, "id": "escapista", "nome": "Escapista", "custo": 1, "categoria": "Combate", "descricao": "Some +2 ao teste de Força para escapar de Imobilizado. A tentativa ainda ocupa um turno e o sucesso concede os dois turnos normais de imunidade.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
  {"numero": 86, "id": "formacao-defensiva", "nome": "Formação Defensiva", "custo": 2, "categoria": "Combate", "descricao": "No início do seu turno, escolha outro aliado próximo sem gastar PA. Até o início do seu próximo turno, ele soma a cada defesa o dado correspondente à metade do seu nível de Corpo, arredondada para baixo. A proteção exige proximidade e que você esteja consciente e capaz de defender. Some os dados de todos os protetores válidos.", "parametros": [], "efeitos": [{"tipo": "Especial", "alvo": "Self", "valor": null, "afetados": [], "contexto": ["combate"], "condicoes": [], "automatizavel": false}], "repeticoes": {"permitido": false, "maximo": 1}},
];
