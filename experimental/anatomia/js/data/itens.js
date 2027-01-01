// Custos sugeridos para escudos e mochila. Armaduras simples vestidas ocupam zero espaços.
// Em conjuntos, agrupe as peças pesadas antes de arredondar os espaços.
export const itens = [
  {id: "adaga", nome: "Adaga", tipo: "arma", material: "Aço", descricao: "Adaga de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "leve", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "espada", nome: "Espada", tipo: "arma", material: "Aço", descricao: "Espada de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "machado", nome: "Machado", tipo: "arma", material: "Aço", descricao: "Machado de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "arco-curto", nome: "Arco curto", tipo: "arma", material: "Madeira", descricao: "Arco curto de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "leve", maos: 2, alcance: "media", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "arco-longo", nome: "Arco longo", tipo: "arma", material: "Madeira", descricao: "Arco longo de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "media", maos: 2, alcance: "longa", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "espada-boa", nome: "Espada de boa qualidade", tipo: "arma", material: "Aço", descricao: "Espada de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "boa", categoria: "media", maos: 1, alcance: "curta", custo: 2, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "machado-boa", nome: "Machado de boa qualidade", tipo: "arma", material: "Aço", descricao: "Machado de uma mão.", magico: false, espacos: 1, efeitos: [], classe: "boa", categoria: "media", maos: 1, alcance: "curta", custo: 2, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "arco-longo-boa", nome: "Arco longo de boa qualidade", tipo: "arma", material: "Madeira", descricao: "Arco longo de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "boa", categoria: "media", maos: 2, alcance: "longa", custo: 2, ataques: {penetrante: 1, normal: 2, pesado: 4}},
  {id: "capacete-malha", nome: "Capacete de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["cabeca"], duravel: false, armadura: 2, custo: 1.5},
  {id: "peitoral-malha", nome: "Peitoral de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["tronco"], duravel: false, armadura: 2, custo: 1.5},
  {id: "bracal-1-malha", nome: "Braçal 1 de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["braco_1"], duravel: false, armadura: 2, custo: 1.5},
  {id: "bracal-2-malha", nome: "Braçal 2 de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["braco_2"], duravel: false, armadura: 2, custo: 1.5},
  {id: "greva-1-malha", nome: "Greva 1 de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["perna_1"], duravel: false, armadura: 2, custo: 1.5},
  {id: "greva-2-malha", nome: "Greva 2 de malha", tipo: "armadura", material: "Aço", descricao: "Concede 2 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "boa", partes: ["perna_2"], duravel: false, armadura: 2, custo: 1.5},
  {id: "espada-longa", nome: "Espada longa", tipo: "arma", material: "Aço", descricao: "Espada longa de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "avancada", categoria: "pesada", maos: 2, alcance: "curta", custo: 3, ataques: {penetrante: 1.5, normal: 3, pesado: 6}},
  {id: "besta", nome: "Besta", tipo: "arma", material: "Madeira e aço", descricao: "Besta de duas mãos.", magico: false, espacos: 1, efeitos: [], classe: "avancada", categoria: "media", maos: 2, alcance: "longa", custo: 3, ataques: {penetrante: 1.5, normal: 3, pesado: 6}},
  {id: "espada-aco-negro", nome: "Espada Aço negro", tipo: "arma", material: "Aço Negro", descricao: "Espada de alta qualidade. Causa +1 de dano nos golpes feitos com esta espada.", magico: false, espacos: 1, efeitos: [{momento: "enquanto_ativo", tipo: "Buff", alvo: "Self", valor: {operador: "+", quantidade: 1}, afetados: [], contexto: ["dano_causado"], condicoes: [], automatizavel: true}], classe: "avancada", categoria: "media", maos: 1, alcance: "curta", custo: 3, ataques: {penetrante: 1.5, normal: 3, pesado: 6}},
  {id: "capacete", nome: "Capacete", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["cabeca"], duravel: false, armadura: 1, custo: 0.5},
  {id: "peitoral", nome: "Peitoral", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["tronco"], duravel: false, armadura: 1, custo: 0.5},
  {id: "bracal-1", nome: "Braçal 1", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["braco_1"], duravel: false, armadura: 1, custo: 0.5},
  {id: "bracal-2", nome: "Braçal 2", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["braco_2"], duravel: false, armadura: 1, custo: 0.5},
  {id: "greva-1", nome: "Greva 1", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["perna_1"], duravel: false, armadura: 1, custo: 0.5},
  {id: "greva-2", nome: "Greva 2", tipo: "armadura", material: "Couro", descricao: "Concede 1 AR na parte protegida.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["perna_2"], duravel: false, armadura: 1, custo: 0.5},
  {id: "capacete-pesado", nome: "Capacete de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["cabeca"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "peitoral-pesado", nome: "Peitoral de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["tronco"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "bracal-1-pesado", nome: "Braçal 1 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["braco_1"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "bracal-2-pesado", nome: "Braçal 2 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["braco_2"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "greva-1-pesado", nome: "Greva 1 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["perna_1"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "greva-2-pesado", nome: "Greva 2 de placas", tipo: "armadura", material: "Aço", descricao: "Concede 3 AR na parte protegida.", magico: false, espacos: 1, efeitos: [], classe: "pesada", partes: ["perna_2"], duravel: false, armadura: 3, custo: 3, pecasPesadas: 1},
  {id: "escudo-pequeno", nome: "Escudo pequeno", tipo: "escudo", material: "Madeira e aço", descricao: "Escolha entre defender com o escudo ou esquivar.", magico: false, espacos: 1, efeitos: [], tamanho: "pequeno", defesa: "1d4", manual: 1, custo: 1},
  {id: "escudo-medio", nome: "Escudo médio", tipo: "escudo", material: "Madeira e aço", descricao: "Escolha entre defender com o escudo ou esquivar.", magico: false, espacos: 1, efeitos: [], tamanho: "medio", defesa: "1d6", manual: 1, custo: 1},
  {id: "escudo-grande", nome: "Escudo grande", tipo: "escudo", material: "Madeira e aço", descricao: "Impede a esquiva.", magico: false, espacos: 2, efeitos: [], tamanho: "grande", defesa: "1d8", manual: 2, custo: 2},
  {id: "mochila", nome: "Mochila", tipo: "mochila", material: "Couro", descricao: "Comporta até 15 itens pequenos.", magico: false, espacos: 1, efeitos: [], capacidade: 15, manual: 1, custo: 1},
  {id: "capuz", nome: "Capuz", tipo: "armadura", material: "Couro", descricao: "Capuz reforçado. Concede 1 AR na cabeça.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["cabeca"], duravel: false, armadura: 1, custo: 0.5},
  {id: "zarabatana", nome: "Zarabatana", tipo: "arma", material: "Bambu", descricao: "Dispara dardos a curta distância.", magico: false, espacos: 1, efeitos: [], classe: "simples", categoria: "leve", maos: 1, alcance: "curta", custo: 1, ataques: {penetrante: 0.5, normal: 1, pesado: 2}},
  {id: "manto", nome: "Manto", tipo: "armadura", material: "Tecido acolchoado", descricao: "Concede 1 AR no tronco.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["tronco"], duravel: false, armadura: 1, custo: 0.5},
  {id: "chapeu", nome: "Chapéu", tipo: "armadura", material: "Feltro reforçado", descricao: "Concede 1 AR na cabeça.", magico: false, espacos: 0, efeitos: [], classe: "simples", partes: ["cabeca"], duravel: false, armadura: 1, custo: 0.5},
  // Custos sugeridos para os acessórios do Mago.
  {id: "cristal-comum", nome: "Cristal comum de conjuração", tipo: "acessorio", material: "Cristal", descricao: "Foco sem magia própria para direcionar a magia do conjurador.", magico: false, espacos: 1, efeitos: [], manual: 1, custo: 1},
  {id: "foco-magico", nome: "Foco mágico", tipo: "acessorio", material: "Cristal", descricao: "Cristal usado para direcionar a magia do conjurador.", magico: true, espacos: 1, efeitos: [], manual: 1, custo: 1},
  {id: "livro-de-magias", nome: "Livro de magias", tipo: "acessorio", material: "Couro e pergaminho", descricao: "Livro para registrar fórmulas e anotações sobre as magias conhecidas.", magico: false, espacos: 1, efeitos: [], manual: 1, custo: 1},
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
}, {
  id: "ladino", nome: "Ladino",
  itens: ["capuz", "peitoral", "adaga", "adaga", "zarabatana"],
  desconto: 1, custo: 3
}, {
  id: "mago", nome: "Mago",
  itens: ["cristal-comum", "livro-de-magias", "adaga", "manto", "chapeu"],
  desconto: 1, custo: 3
}, {
  id: "paladino", nome: "Paladino",
  itens: ["capacete", "peitoral", "bracal-1", "bracal-2", "greva-1", "greva-2", "espada", "escudo-medio"],
  desconto: 1, custo: 4
}, {
  id: "patrulheiro", nome: "Patrulheiro",
  itens: ["peitoral", "capacete", "greva-1", "greva-2", "arco-longo", "machado"],
  desconto: 1, custo: 3
}];

export const cobrePorPonto = 250;
export const precoBase = custo => Math.round(custo * cobrePorPonto);
export const precoItem = item => item.precoCu ?? precoBase(item.custo);
export function moedas(cu) {
  if (!Number.isFinite(cu)) return "—";
  const ag = Math.floor(cu / 100), resto = cu % 100;
  return [ag && ag+" Ag", (resto || !ag) && resto+" Cu"].filter(Boolean).join(" e ");
}

const classesIniciais = new Set(["improvisada","simples","rustica","mediana","boa","comum"]);
const normalizar = v => String(v).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export function permitidoNaCriacao(i) {
  if (!i || i.magico || i.especial || i.avancado || i.complexo) return false;
  if (["arma","armadura"].includes(i.tipo) && !i.classe && !i.qualidade) return false;
  if ([i.classe,i.qualidade].some(v=>v && !classesIniciais.has(normalizar(v)))) return false;
  return !["especial","avancada","avancado","magica","magico","complexa","complexo"].includes(normalizar(i.categoria));
}

// Distribui desconto e pontos proporcionalmente entre os itens.
export function pagamentoInicial(items, desconto, pontos) {
  if (!items.every(permitidoNaCriacao)) throw new RangeError("Equipamento indisponível na criação.");
  const mercado = items.reduce((s,i)=>s+precoItem(i),0);
  const subtotal = items.reduce((s,i)=>s+i.custo,0);
  const fixo = items.filter(i=>!i.custo).reduce((s,i)=>s+precoItem(i),0);
  const restante = Math.max(0,subtotal-desconto-pontos);
  const pagar = fixo + (subtotal ? Math.round((mercado-fixo)*restante/subtotal) : 0);
  return {mercado,pagar};
}
