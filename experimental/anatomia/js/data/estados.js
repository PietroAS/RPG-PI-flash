export const grupos = {
  voluntario:"Voluntários", forcado:"Forçados", natural:"Naturais"
};
const listas = {
  voluntario:{
    atacando:"Atacando", defendendo:"Defendendo", furtivo:"Furtivo", procurando:"Procurando",
    movimento:"Em movimento", correndo:"Correndo", saltando:"Saltando", escalando:"Escalando",
    nadando:"Nadando", voando:"Voando", concentrando:"Concentrando-se", canalizando:"Canalizando",
    conjurando:"Conjurando", mirando:"Mirando", esquivando:"Esquivando", aparando:"Aparando",
    cooperando:"Cooperando", liderando:"Liderando", descansando:"Descansando", meditando:"Meditando",
    agachado:"Agachado", deitado:"Deitado", montado:"Montado", carregando_peso:"Carregando peso",
    interagindo:"Interagindo", intimidando:"Intimidando", em_combate:"Em combate", furia:"Em fúria",
    invisibilidade:"Invisível", intangibilidade:"Intangível", tamanho_medio:"Tamanho médio"
  },
  forcado:{
    sangrando:"Sangrando", imobilizado:"Imobilizado", surpreendido:"Surpreendido", medo:"Com medo",
    cego:"Cego", paralisado:"Paralisado", molhado:"Molhado", queimando:"Queimando",
    envenenado:"Envenenado", congelado:"Congelado", eletrificado:"Eletrificado",
    atordoado:"Atordoado", desorientado:"Desorientado", surdo:"Surdo", silenciado:"Silenciado",
    confuso:"Confuso", dominado:"Dominado", encantado:"Encantado", amaldicoado:"Amaldiçoado",
    petrificado:"Petrificado", derrubado:"Derrubado", agarrado:"Agarrado", desarmado:"Desarmado",
    inconsciente:"Inconsciente", asfixiado:"Asfixiado", vulneravel:"Vulnerável", exausto:"Exausto",
    panico:"Em pânico"
  },
  natural:{
    sono:"Com sono", dormindo:"Dormindo", fome:"Com fome", faminto:"Faminto", sede:"Com sede",
    desidratado:"Desidratado", cansado:"Cansado", esgotado:"Esgotado", doente:"Doente",
    febril:"Febril", ferido:"Ferido", debilitado:"Debilitado", satisfeito:"Satisfeito",
    descansado:"Descansado", frio:"Com frio", calor:"Com calor", hipotermia:"Hipotermia",
    insolacao:"Insolação", alcoolizado:"Alcoolizado", abstinencia:"Em abstinência",
    envelhecido:"Envelhecido", morrendo:"Morrendo"
  }
};
export const oficiais=Object.entries(listas).flatMap(([categoria,lista])=>
  Object.entries(lista).map(([id,nome])=>({id,nome,categoria})));
export const normalizar=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");
const limpar=(s,max)=>typeof s==="string"?s.trim().replace(/\s+/g," ").slice(0,max):"";

export function lerEstados(arc){
  const catalogo=new Map(oficiais.map(e=>[e.id,e]));
  const nomes=new Set(oficiais.map(e=>normalizar(e.nome)));
  const personalizados=[];
  for(const item of Array.isArray(arc.estadosPersonalizados)?arc.estadosPersonalizados:[]){
    if(!item||typeof item.id!=="string"||!/^local-[a-z0-9-]{1,64}$/.test(item.id)||
       !Object.hasOwn(grupos,item.categoria)||catalogo.has(item.id))continue;
    const nome=limpar(item.nome,48);
    if(!normalizar(nome)||nomes.has(normalizar(nome)))continue;
    const e={id:item.id,nome,categoria:item.categoria,descricao:limpar(item.descricao,240),local:true};
    nomes.add(normalizar(nome));catalogo.set(e.id,e);personalizados.push(e);
  }
  const ativos=new Set((Array.isArray(arc.estados)?arc.estados:[]).filter(id=>catalogo.has(id)));
  return {catalogo,personalizados,ativos};
}

export function guardarEstados(arc,{personalizados,ativos}){
  arc.estados=[...ativos];
  arc.estadosPersonalizados=personalizados.map(({id,nome,categoria,descricao})=>({id,nome,categoria,descricao}));
}
