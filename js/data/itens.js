// Custos sugeridos para escudos e mochila. Armaduras simples vestidas ocupam zero espaços.
// Em conjuntos, agrupe as peças pesadas antes de arredondar os espaços.
export const itens = [
  {id: "adaga", nome: "Adaga", tipo: "arma", material: "Aço", descricao: "Adaga de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "leve", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "espada", nome: "Espada", tipo: "arma", material: "Aço", descricao: "Espada de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "machado", nome: "Machado", tipo: "arma", material: "Aço", descricao: "Machado de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "arco-curto", nome: "Arco curto", tipo: "arma", material: "Madeira", descricao: "Arco curto de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "leve", maos: 2, alcance: "media", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "arco-longo", nome: "Arco longo", tipo: "arma", material: "Madeira", descricao: "Arco longo de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 2, alcance: "longa", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "espada-longa", nome: "Espada longa", tipo: "arma", material: "Aço", descricao: "Espada longa de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "avancada", categoria: "pesada", maos: 2, alcance: "curta", custo: 3, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "besta", nome: "Besta", tipo: "arma", material: "Madeira e aço", descricao: "Besta de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "avancada", categoria: "media", maos: 2, alcance: "longa", custo: 3, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "espada-aco-negro", nome: "Espada Aço negro", tipo: "arma", material: "Aço Negro", descricao: "Espada de alta qualidade. Causa +1 de dano nos golpes feitos com esta espada.", magico: false, espacos: 1, efeitos: [{momento: "enquanto_ativo", tipo: "Buff", alvo: "Self", valor: {operador: "+", quantidade: 1}, afetados: [], contexto: ["dano_causado"], condicoes: [], automatizavel: true}], classe: "avancada", categoria: "media", maos: 1, alcance: "curta", custo: 3, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "capacete", nome: "Capacete", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["cabeca"], duravel: false, armadura: 1, custo: 0.5},
  {id: "peitoral", nome: "Peitoral", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["tronco"], duravel: false, armadura: 1, custo: 0.5},
  {id: "bracal-1", nome: "Braçal 1", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["braco_1"], duravel: false, armadura: 1, custo: 0.5},
  {id: "bracal-2", nome: "Braçal 2", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["braco_2"], duravel: false, armadura: 1, custo: 0.5},
  {id: "greva-1", nome: "Greva 1", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["perna_1"], duravel: false, armadura: 1, custo: 0.5},
  {id: "greva-2", nome: "Greva 2", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["perna_2"], duravel: false, armadura: 1, custo: 0.5},
  {id: "capacete-pesado", nome: "Capacete de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["cabeca"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "peitoral-pesado", nome: "Peitoral de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["tronco"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "bracal-1-pesado", nome: "Braçal 1 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["braco_1"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "bracal-2-pesado", nome: "Braçal 2 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["braco_2"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "greva-1-pesado", nome: "Greva 1 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["perna_1"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "greva-2-pesado", nome: "Greva 2 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["perna_2"], duravel: false, armadura: 2, custo: 3, pecasPesadas: 1},
  {id: "escudo-pequeno", nome: "Escudo pequeno", tipo: "escudo", material: "Madeira e aço", descricao: "Escolha entre defender com o escudo ou esquivar.", magico: false, espacos: 1, efeitos: [], tamanho: "pequeno", defesa: "1d4", manual: 1, custo: 1},
  {id: "escudo-medio", nome: "Escudo médio", tipo: "escudo", material: "Madeira e aço", descricao: "Escolha entre defender com o escudo ou esquivar.", magico: false, espacos: 1, efeitos: [], tamanho: "medio", defesa: "1d6", manual: 1, custo: 1},
  {id: "escudo-grande", nome: "Escudo grande", tipo: "escudo", material: "Madeira e aço", descricao: "Impede a esquiva.", magico: false, espacos: 2, efeitos: [], tamanho: "grande", defesa: "1d8", manual: 2, custo: 2},
  {id: "mochila", nome: "Mochila", tipo: "mochila", material: "Couro", descricao: "Comporta até 15 itens pequenos.", magico: false, espacos: 1, efeitos: [], capacidade: 15, manual: 1, custo: 1}
];

export const conjuntos = [{
  "id": "guerreiro",
  "nome": "Guerreiro",
  "itens": [
    "capacete",
    "peitoral",
    "espada",
    "escudo-medio",
    "bracal-1",
    "bracal-2"
  ],
  "desconto": 1,
  "custo": 3
}];
