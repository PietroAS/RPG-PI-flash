import { advantages } from "./data/advantages.js?v=tamanho69";
import { disadvantages } from "./data/disadvantages.js?v=tamanho69";

export const destino = type => type === "desvantagens" ? "disadvantages" : "advantages";
export const slug = nome => nome.normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "habilidade";

export function planejar(rows) {
  const catalogs = {advantages,disadvantages};
  const ids = new Set([...advantages,...disadvantages].map(x=>x.id));
  const seq = {};
  for (const [name,list] of Object.entries(catalogs)) {
    seq[name] = Math.max(...list.map(x=>x.numero));
  }
  return rows.map(({type,item,exportId})=>{
    const file = destino(type);
    const base = slug(exportId || item.nome);
    let id = base;
    for (let i=2;ids.has(id);i++) id=base+"-"+i;
    ids.add(id);
    const {nome,custo,categoria,descricao,parametros,efeitos,repeticoes,usos} = item;
    const data = {numero:++seq[file],id,nome,custo,categoria,descricao,parametros,
      ...(usos?{usos}:{}),efeitos,repeticoes};
    return {file,data,local:item.id,ajustado:id!==base};
  });
}

// Serializa valores como dados, sem interpretar o texto digitado como código.
export function trecho(items) {
  return items.map(({data})=>JSON.stringify(data,null,2)
    .replace(/^( *)"([A-Za-z][A-Za-z0-9_]*)":/gm,"$1$2:")
    .replace(/^/gm,"  ")+",").join("\n\n")+"\n";
}
export function modulo(items) {
  return "export const "+items[0].file+" = [\n"+trecho(items)+"];\n";
}

export function baixar(name,code) {
  const link=document.createElement("a");
  const url=URL.createObjectURL(new Blob([code],{type:name.endsWith(".js")?"text/javascript;charset=utf-8":"text/plain;charset=utf-8"}));
  link.href=url;
  link.download=name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
