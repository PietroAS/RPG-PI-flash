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
assert.equal(calc({rapido:true,atordoar:1}).custo,1);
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

// Golpe Rápido B preserva o efeito, mesmo com o custo no piso.
const rapido=calc({rapido:true,dano:2,atordoar:1});
assert.deepEqual([rapido.custo,rapido.porGolpe,rapido.golpes,rapido.erros],[3,2.5,1,[]]);
assert.equal(calc({rapido:true,desarmar:true}).custo,1);
import { comprarArma, possuiArma, selecionar, combate, vagas, disponivel } from "../js/free-combat.js";
assert.equal(comprarArma("desarmado","Desarmado"),false);
assert.ok(comprarArma("espada","Espada"));
assert.equal(comprarArma("espada-boa","Espada boa"),false);
selecionar("armaEspecifica",false);
selecionar("dano",true);
assert.equal(vagas(),2);
assert.equal(combate().pontos,1);
const golpe={arma:"machado",modificadores:{armaEspecifica:true,dano:2}};
assert.ok(!disponivel(golpe,combate().aprendidos));
assert.equal(gastar(calc(golpe.modificadores),golpe.modificadores,"machado"),false);
assert.equal(atualPA(),5);
assert.ok(comprarArma("machado","Machado"));
assert.ok(disponivel(golpe,combate().aprendidos));
assert.equal(combate().pontos,2);
state.arc=structuredClone(saved.arc);
assert.ok(possuiArma("espada-boa")&&possuiArma("machado-boa"));
assert.ok(!possuiArma("arco-longo"));
import {conjuntos,pagamentoInicial,permitidoNaCriacao} from "../js/data/itens.js";
for(const c of conjuntos){
 const items=c.itens.map(id=>itens.find(i=>i.id===id));
 assert.ok(items.every(permitidoNaCriacao),c.nome);
 assert.ok(pagamentoInicial(items,c.desconto,2).pagar>=0);
}
for(const item of [{especial:true},{classe:"avancada"},{classe:"complexa"},{tipo:"acessorio",magico:true},{tipo:"armadura",classe:"pesada"},{qualidade:"Especial"}]){
 assert.throws(()=>pagamentoInicial([item],0,0),RangeError);
}
import {advantages} from "../js/data/advantages.js";
for(let i=81;i<=85;i++)assert.equal(advantages.filter(a=>a.numero===i).length,1);
console.log("Golpe Rápido B, compras por tipo, cinco conjuntos e vantagens validados.");

import { cargas, interceptar } from "../js/free-combat.js";
import { dadoProtecao, defesaRecebida } from "../js/calculations.js";
const proteger={interceptacao:true}, combinado={...proteger,dano:2};
const reserva=calc(proteger);
assert.deepEqual([reserva.custo,reserva.golpes,reserva.porGolpe],[1,0,0]);
assert.equal(calc(combinado).custo,4);
renovarPA();
state.gasto.pa=2;
assert.equal(gastar(calc(combinado),combinado),false);
assert.equal(cargas(),0);
assert.equal(gastar(reserva,proteger),1);
assert.equal(saved.arc.cargasInterceptacao,3);
for(const n of [2,1,0]){
 assert.ok(interceptar());
 assert.equal(cargas(),n);
 assert.equal(atualPA(),2);
}
assert.equal(interceptar(),false);
renovarPA();
assert.equal(gastar(calc(combinado),combinado),4);
assert.equal(cargas(),3);
state.arc.aliadoProtegido="Lia";
state.arc.protetores=[2,5,2];
assert.equal(defesaRecebida(),"1d4 + 1d6 + 1d4");
assert.equal(dadoProtecao(1),"-");
assert.equal(dadoProtecao(10),"1d12");
assert.equal(advantages.find(a=>a.numero===86).custo,2);
renovarPA();
assert.equal(cargas(),0);
assert.equal(state.arc.aliadoProtegido,undefined);
assert.equal(defesaRecebida(),"1d4 + 1d6 + 1d4");
const rapidoRepetido={rapido:true,atordoar:1};
for(let i=0;i<5;i++)assert.equal(gastar(calc(rapidoRepetido),rapidoRepetido),1);
assert.equal(atualPA(),0);
assert.equal(gastar(calc(rapidoRepetido),rapidoRepetido),false);
console.log("Interceptação, proteção cumulativa e cinco execuções de Golpe Rápido validadas.");
