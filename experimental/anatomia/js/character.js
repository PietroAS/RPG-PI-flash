export const atributos = {corpo:"Corpo", mente:"Mente", espirito:"Espírito"};
export const especializacoes = {
  forca:"Força", agilidade:"Agilidade", destreza:"Destreza",
  resistencias:"Resistência", vitalidade:"Vitalidade", sabedoria:"Sabedoria",
  inteligencia:"Inteligência", carisma:"Carisma", percepcao:"Percepção"
};
const niveis = (campos, n) => Object.fromEntries(Object.keys(campos).map(k=>[k,n]));
export function novo() {
  return { versao:2, nome:"", pontos:10, raca:"humano", bonus:"", livre:"",
    atributos:niveis(atributos,1), especializacoes:niveis(especializacoes,0),
    compras:[], pessoais:[], escolhas:{} };
}
const soma = obj => Object.values(obj).reduce((a,b)=>a+b,0);
export function distribuir(p, custoRaca, pessoais, bonus, compras=[]) {
  const gastos = {vantagens:compras.reduce((n,t)=>n+t.custo,0), raca:custoRaca, atributos:soma(p.atributos),
    especializacoes:2*soma(p.especializacoes)};
  const credito = pessoais.reduce((n,t)=>n+t.custo,0);
  const finais = {...p.especializacoes};
  if (Object.hasOwn(especializacoes,bonus)) finais[bonus]++;
  const saldo = p.pontos + credito - soma(gastos);
  const erros = [];
  if (!Number.isSafeInteger(p.pontos) || p.pontos < 1) erros.push("Informe os pontos iniciais.");
  if (Object.values(p.atributos).some(n=>!Number.isInteger(n)||n<1||n>4))
    erros.push("Cada atributo deve ficar entre 1 e 4.");
  if (Object.values(p.especializacoes).some(n=>!Number.isSafeInteger(n)||n<0))
    erros.push("Use níveis inteiros a partir de zero.");
  if (credito>5) erros.push("O limite de desvantagens pessoais é 5 pontos.");
  if (saldo<0) erros.push("Faltam "+(-saldo)+" pt. Redistribua os níveis.");
  return { gastos, credito, saldo, finais, erros, equipamentos:2 };
}

// Somente efeitos permanentes sobre os PV de todas as regiões.
// Efeitos de teste, ações e estados dependem de eventos e não entram no valor base.
export function efeitosVida(tracos) {
  return tracos.flatMap(t=>(t.efeitos||[]).filter(e=>e.automatizavel && e.alvo==="Self"
    && !e.condicoes?.length && !e.contexto?.length && !e.momento
    && e.afetados?.includes("pv_partes_corpo") && e.valor)
    .map(e=>({fonte:t.nome,...e.valor})));
}
export function aplicarVida(base, efeitos) {
  if (!Array.isArray(efeitos)) return base;
  return Math.max(0, efeitos.reduce((v,e)=>{
    const n=e?.quantidade;
    if (!Number.isFinite(n)) return v;
    switch(e.operador) {
      case "+": return v+n;
      case "-": return v-n;
      case "*": return v*n;
      case "/": return n ? v/n : v;
      default: return v;
    }
  },base));
}
