export const ataquesEspeciais = [
  {id:"estocada-precisa", nome:"Estocada precisa", arma:"espada", modo:"penetrante", modificadores:{mirado:true}, descricao:"Procure uma brecha na defesa e ignore a armadura."},
  {id:"laminas-gemeas", nome:"Lâminas gêmeas", arma:"adaga", modo:"normal", modificadores:{rapido:true,dano:1,dificil:true}, descricao:"Faça dois golpes rápidos com a mesma adaga."},
  {id:"varredura", nome:"Varredura", arma:"machado", modo:"pesado", modificadores:{area:true,vulneravel:true}, descricao:"Ataque todos na zona e fique exposto a contra-ataques."},
  {id:"flecha-de-desarme", nome:"Flecha de desarme", arma:"arco-longo", modo:"normal", modificadores:{extras:["Desarmar o alvo atingido"],mirado:true}, descricao:"Mire na arma empunhada pelo alvo."}
];

export const opcoes = [
  ["rapido","Golpe rápido",1,"Até dois golpes pela metade do dano cada."],
  ["mirado","Mirado",1,"Some 1d6 ao teste de acerto."],
  ["area","Ataque em área",1,"Atinge todos na zona de ataque."],
  ["estendido","Alcance estendido",1,"Aumenta o alcance em uma zona."],
  ["fraco","Fraco",-1,"Reduz o dano em 1."],
  ["dificil","Difícil",-1,"Subtraia 1 do teste de acerto."],
  ["lento","Lento",-2,"Consome todas as ações do turno."],
  ["vulneravel","Vulnerável",-1,"Deixa você exposto a contra-ataques."],
  ["dolorido","Dolorido",-1,"Se errar, sofra metade do dano."],
  ["suicida","Suicida",-2,"Você recebe o mesmo dano que o alvo."]
];
const zonas=["curta","media","longa","muito_longa"];
export function calcularGolpe(arma,modo,m){
  const base=modo==="pesado"?2:1;
  const extras=m.extras||[], dano=m.dano||0, alvos=m.alvos||0, cansativo=m.cansativo||0;
  const zona=zonas.indexOf(arma.alcance);
  const erros=[];
  if(![dano,alvos,cansativo].every(n=>Number.isSafeInteger(n)&&n>=0))erros.push("Use quantidades inteiras e positivas ou zero.");
  if(m.area && alvos)erros.push("Escolha área ou alvos adicionais.");
  if(m.estendido && m.curto)erros.push("Escolha apenas uma alteração de alcance.");
  if(m.estendido && zona===3 || m.curto && zona===0)erros.push("A arma já está no limite desse alcance.");
  if(dano && m.fraco)erros.push("Retire Fraco ou Dano extra para evitar compensação.");
  if(m.fraco && arma.ataques[modo]<=0.5)erros.push("Fraco não reduz um golpe que já causa o dano mínimo.");
  const positivos=dano+alvos+extras.length+opcoes.filter(([k,,n])=>m[k]&&n>0).length;
  if(!positivos)erros.push("Escolha pelo menos uma melhoria para o golpe.");
  const reducoes=cansativo+(m.curto==="desconto"?1:0)+opcoes.reduce((s,[k,,n])=>s+(m[k]&&n<0?-n:0),0);
  const custo=Math.max(1,base+positivos-reducoes);
  const porGolpe=Math.max(0.5,(arma.ataques[modo]+dano-(m.fraco?1:0))/(m.rapido?2:1));
  if(m.rapido && porGolpe*2>arma.ataques[modo]+dano-(m.fraco?1:0))erros.push("Golpe rápido exige dano suficiente para dividir em dois golpes de pelo menos 0,5.");
  return {base,positivos,reducoes,custo,porGolpe,golpes:m.rapido?2:1,alcance:zonas[zona+(m.estendido?1:0)-(m.curto?1:0)],alvos:m.area?"todos":alvos+1,erros};
}
