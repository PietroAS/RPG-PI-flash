import assert from "node:assert/strict";
import { calcularGolpe, ataquesEspeciais } from "../js/data/ataques-especiais.js";
import { itens } from "../js/data/itens.js";
import { state } from "../js/state.js";
import { nivelFrenesi, totalPA, bonusDefesa } from "../js/calculations.js";
import { configurarFrenesi } from "../js/ui.js";
const arma=itens.find(a=>a.id==="espada-boa");
for(const g of ataquesEspeciais){
 const w=itens.find(a=>a.id===g.arma)??{id:"desarmado",alcance:"curta",ataques:{normal:.5,penetrante:.5,pesado:1}};
 assert.ok(w.id===g.arma);
 const r=calcularGolpe(w,g.modo,g.modificadores,5);
 assert.deepEqual(r.erros,[],g.nome);
}
console.log(ataquesEspeciais.length, "golpes oficiais válidos");
const calc=(m,modo="normal",f=2,n=0)=>calcularGolpe(arma,modo,m,5,f,n);
assert.ok(calc({lento:true,contra:true}).erros.some(x=>x.includes("incompatíveis")));
assert.equal(calc({lento:true,dano:6}).custo,4);
assert.equal(calc({contra:true,execucao:true}).custo,4);
assert.equal(calc({dano:1},"pesado").porGolpe,7);
assert.equal(calc({dano:1},"penetrante").porGolpe,2.5);
assert.equal(calc({aparar:true},"normal",2,3).porGolpe,0);
const inputs={forca:2,agilidade:3,destreza:3,corpo:3};
const span={classList:{add(){},remove(){}}};
globalThis.document=Object.assign(new EventTarget(),{getElementById:id=>({value:inputs[id]}),querySelector:()=>span,querySelectorAll:()=>[]});
let saved;
globalThis.localStorage={setItem(k,v){saved=JSON.parse(v)}};
const box=()=>({buttons:[{},{},{}],p:{},querySelectorAll(){return this.buttons},querySelector(){return this.p}});
const a=box(),b=box();
configurarFrenesi(a); configurarFrenesi(b);
assert.equal(totalPA(),5);
for(const [i,n] of [[1,0],[0,1],[0,2],[0,3],[0,3],[1,2],[1,1],[2,0]]){
 a.buttons[i].onclick();
 assert.equal(nivelFrenesi(),n);
 assert.equal(saved.arc.frenesi,n);
 assert.equal(bonusDefesa(),2-Number(n>=2));
 assert.equal(calc({multiplos:true,dano:1},"normal",2,n).porGolpe,(4+n)/2);
 assert.equal(b.p.textContent,a.p.textContent);
 assert.ok(b.p.textContent.includes(n+"/3"));
}
console.log("Versão E, reservas e Frenesi validados.");

import { atualPA, renovarPA } from "../js/calculations.js";
import { gastar, usados } from "../js/free-combat.js";
for(const nivel of [1,2]){
 const m={exaustivo:nivel,dano:7};
 const r=calc(m);
 assert.equal(usados(m).length,2);
 assert.equal(r.custo,nivel===1?5:3);
 assert.equal(gastar(r,m),5);
 assert.equal(atualPA(),0);
 for(let i=0;i<nivel;i++){
   renovarPA();
   assert.equal(atualPA(),0);
   assert.equal(gastar(r,m),false);
 }
 renovarPA();
 assert.equal(atualPA(),5);
}
assert.equal(calc({exaustivo:true,dano:7}).custo,5);
assert.equal(calc({exaustivo:2,lento:true,dano:12}).custo,5);
assert.ok(calc({exaustivo:3,dano:3}).erros.length);
assert.equal(calc({rapido:true,atordoar:1}).custo,2);
console.log("Exaustão, PA e Golpe Rápido validados.");
state.gasto.pa=3;
assert.equal(gastar(calc({exaustivo:2,dano:7}),{exaustivo:2,dano:7}),false);
assert.equal(atualPA(),2);
assert.equal(gastar(calc({exaustivo:1,dano:1}),{exaustivo:1,dano:1}),2);
assert.equal(saved.arc.exaustao,2);
state.arc.frenesi=3;
renovarPA();
assert.equal(nivelFrenesi(),3);
renovarPA();
assert.equal(nivelFrenesi(),0);
assert.equal(atualPA(),5);
