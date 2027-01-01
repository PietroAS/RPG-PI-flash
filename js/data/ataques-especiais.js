export const ataquesEspeciais = [
  {id:"chuva-carmesim", nome:"Chuva Carmesim", arma:"espada-boa", modo:"normal", modificadores:{multiplos:true,sangramento:true,perfurante:true,lento:true}, descricao:"Faça três ataques com metade do dano cada. Cada golpe ignora 1 AR e cada ferimento acumula Sangramento. Ajuste Potência ao saldo de PA."},
  {id:"estocada-precisa", nome:"Estocada precisa", arma:"espada", modo:"penetrante", modificadores:{mirado:2}, descricao:"Procure uma brecha na defesa e ignore a armadura."},
  {id:"laminas-gemeas", nome:"Lâminas gêmeas", arma:"adaga", modo:"normal", modificadores:{adicional:true,dificil:true}, descricao:"Faça dois golpes com a mesma adaga."},
  {id:"varredura", nome:"Varredura", arma:"machado", modo:"pesado", modificadores:{area:true,vulneravel:true}, descricao:"Ataque todos ao redor e fique Vulnerável."},
  {id:"flecha-de-desarme", nome:"Flecha de desarme", arma:"arco-longo", modo:"normal", modificadores:{desarmar:true,mirado:2}, descricao:"Mire na arma empunhada pelo alvo."},
  {id:"desarme-rapido", nome:"Desarme rápido", arma:"espada", modo:"normal", modificadores:{rapido:true,desarmar:true}, descricao:"Por 1 PA, role um único ataque. Se acertar, desarme o alvo e aplique metade do dano antes do crítico e da armadura."},
  {id:"rajada", nome:"Rajada", arma:"arco-curto", modo:"normal", modificadores:{multiplos:true}, descricao:"Dispare três vezes com metade do dano por disparo."},
  {"id":"agulha-de-aco","nome":"Agulha de aço","arma":"espada-boa","modo":"normal","modificadores":{"perfurante":true},"descricao":"Ignore 1 ponto de armadura com uma estocada."},
  {"id":"racha-placas","nome":"Racha-placas","arma":"machado","modo":"normal","modificadores":{"destruidor":true},"descricao":"Dobre o dano à durabilidade da armadura."},
  {"id":"corte-aberto","nome":"Corte aberto","arma":"adaga","modo":"normal","modificadores":{"sangramento":true},"descricao":"Cada golpe que ferir a região acrescenta 0,5 de dano por turno por 2 turnos. Um novo ferimento com Sangramento na mesma região soma o dano e renova os 2 turnos de todos os acúmulos dali."},
  {"id":"golpe-de-misericordia","nome":"Golpe de misericórdia","arma":"espada","modo":"normal","modificadores":{"execucao":true},"descricao":"Após aplicar a armadura, dobre o dano restante de cada golpe. Se a proteção absorver tudo, o dano continua zero. Vale em qualquer faixa de PV."},
  {"id":"pancada-surda","nome":"Pancada surda","arma":"machado","modo":"normal","modificadores":{"impacto":true},"descricao":"Transfira metade do dano absorvido pela armadura para os PV."},
  {"id":"cadencia","nome":"Cadência","arma":"espada","modo":"normal","modificadores":{"crescente":true},"descricao":"Cada acerto consecutivo soma 0,5 de dano, até +2."},
  {"id":"disparo-calculado","nome":"Disparo calculado","arma":"arco-longo","modo":"normal","modificadores":{"preciso":true},"descricao":"Reduza em 2 a penalidade de região do ataque guiado."},
  {"id":"ponto-exato","nome":"Ponto exato","arma":"adaga","modo":"normal","modificadores":{"cirurgico":true},"descricao":"Escolha a parte atingida sem penalidade de região."},
  {"id":"falso-avanco","nome":"Falso avanço","arma":"espada","modo":"normal","modificadores":{"finta":true},"descricao":"Induza o alvo a defender com desvantagem."},
  {"id":"por-baixo-do-escudo","nome":"Por baixo do escudo","arma":"adaga","modo":"normal","modificadores":{"indefensavel":true},"descricao":"Passe pela guarda e impeça o uso do escudo."},
  {"id":"tiro-certeiro","nome":"Tiro certeiro","arma":"arco-curto","modo":"normal","modificadores":{"inesquivavel":true},"descricao":"Impeça a esquiva do alvo."},
  {"id":"flecha-desviada","nome":"Flecha desviada","arma":"arco-curto","modo":"normal","modificadores":{"ricochete":true},"descricao":"Após acertar, atinja um segundo alvo com metade do dano."},
  {"id":"avanco-do-javali","nome":"Avanço do javali","arma":"espada","modo":"normal","modificadores":{"investida":true},"descricao":"Avance uma zona antes de atacar."},
  {"id":"corte-em-retirada","nome":"Corte em retirada","arma":"adaga","modo":"normal","modificadores":{"recuo":true},"descricao":"Afaste-se uma zona após o ataque."},
  {"id":"ombro-de-ferro","nome":"Ombro de ferro","arma":"desarmado","modo":"normal","modificadores":{"empurrao":true},"descricao":"Empurre o alvo uma zona ao acertar."},
  {"id":"puxao-de-gola","nome":"Puxão de gola","arma":"desarmado","modo":"normal","modificadores":{"puxao":true},"descricao":"Traga o alvo uma zona para perto."},
  {"id":"giro-de-quadril","nome":"Giro de quadril","arma":"desarmado","modo":"normal","modificadores":{"transposicao":true},"descricao":"Troque de posição com o alvo atingido."},
  {"id":"salto-do-lince","nome":"Salto do lince","arma":"adaga","modo":"normal","modificadores":{"acrobatico":true},"descricao":"Atravesse a posição do inimigo e termine atrás dele."},
  {"id":"tiro-longo","nome":"Tiro longo","arma":"arco-longo","modo":"normal","modificadores":{"estendido":true},"descricao":"Aumente o alcance do disparo em uma zona."},
  {"id":"rasteira","nome":"Rasteira","arma":"desarmado","modo":"normal","modificadores":{"derrubar":true},"descricao":"Derrube o adversário."},
  {"id":"quebra-de-guarda","nome":"Quebra de guarda","arma":"espada","modo":"normal","modificadores":{"desarmar":true},"descricao":"Faça o alvo soltar um equipamento empunhado."},
  {"id":"chave-de-braco","nome":"Chave de braço","arma":"desarmado","modo":"normal","modificadores":{"imobilizar":true},"descricao":"O alvo não pode se deslocar. Para escapar, gasta um turno e precisa igualar ou superar o teste de Força de quem o prende. Ao escapar, fica imune a Imobilizado por 2 turnos. Aplique uma vez por técnica."},
  {"id":"soco-atordoante","nome":"Soco atordoante","arma":"desarmado","modo":"normal","modificadores":{"atordoar":true},"descricao":"Por nível, retire 1 PA por turno durante 2 turnos, até 0 PA. Aplique uma vez por técnica. Outras aplicações somam a perda sem renovar a duração. No início do turno, Espírito + Resistência deve superar o ataque causador para remover a aplicação. Some +1 ao teste no segundo turno."},
  {"id":"flecha-de-interrupcao","nome":"Flecha de interrupção","arma":"arco-curto","modo":"normal","modificadores":{"interromper":true},"descricao":"Interrompa uma ação em andamento, inclusive canalização."},
  {"id":"golpe-no-queixo","nome":"Golpe no queixo","arma":"desarmado","modo":"normal","modificadores":{"desorientar":true},"descricao":"O alvo sofre −2 no próximo teste de ataque."},
  {"id":"corte-no-tendao","nome":"Corte no tendão","arma":"adaga","modo":"normal","modificadores":{"debilitar":true,"especializacao":"agilidade"},"descricao":"Reduza a Agilidade do alvo em 1 por um turno."},
  {"id":"guarda-alta","nome":"Guarda alta","arma":"espada","modo":"normal","modificadores":{"defensivo":true},"descricao":"Ganhe +1 na defesa até seu próximo turno."},
  {"id":"resposta-do-duelista","nome":"Resposta do duelista","arma":"espada","modo":"normal","modificadores":{"contra":true},"descricao":"Reserve o custo total da técnica. Até o início do seu próximo turno, cada defesa bem-sucedida permite uma execução com +1 no acerto, até 3 sem pagar novamente. Um contra-ataque não gera outro. Incompatível com Lento."},
  {"id":"revide","nome":"Revide","arma":"machado","modo":"normal","modificadores":{"retaliacao":true},"descricao":"Reaja após sofrer dano."},
  {"id":"salva-guarda","nome":"Salva-guarda","arma":"espada","modo":"normal","modificadores":{"interceptacao":true},"descricao":"Reserve 1 PA se usar apenas Interceptação ou pague o custo total da técnica que a inclui. Até o início do seu próximo turno, use até 3 cargas sem pagar de novo. Antes da rolagem de defesa, gaste uma carga para assumir um golpe contra um aliado próximo. Use sua própria defesa e armadura."},
  {"id":"cruzamento-de-laminas","nome":"Cruzamento de lâminas","arma":"espada","modo":"normal","modificadores":{"aparar":true},"descricao":"Reserve 1 PA com uma arma para usar até 3 vezes antes do próximo turno. Some +2 à defesa. Se conseguir defender, o atacante sofre −1 na defesa até o fim do seu próximo turno. A penalidade não se acumula."},
  {"id":"escudo-do-aliado","nome":"Escudo do aliado","arma":"espada","modo":"normal","modificadores":{"guarda":true},"descricao":"Conceda +1 de defesa a um aliado próximo até seu próximo turno."},
  {"id":"corte-duplo","nome":"Corte duplo","arma":"espada","modo":"normal","modificadores":{"adicional":true},"descricao":"Realize dois ataques com dano integral."},
  {"id":"circulo-de-aco","nome":"Círculo de aço","arma":"espada","modo":"normal","modificadores":{"area":true},"descricao":"Ataque todos ao redor, inclusive aliados."},
  {"id":"disparo-em-linha","nome":"Disparo em linha","arma":"arco-longo","modo":"normal","modificadores":{"linha":true},"descricao":"Atinja todos em linha reta dentro do alcance."},
  {"id":"arco-de-lamina","nome":"Arco de lâmina","arma":"machado","modo":"normal","modificadores":{"cone":true},"descricao":"Atinja todos em uma área frontal."},
  {"id":"corte-potente","nome":"Corte potente","arma":"espada","modo":"normal","modificadores":{"dano":1},"descricao":"Some 1 ao dano do golpe."},
  {"id":"tiro-duplo","nome":"Tiro duplo","arma":"arco-curto","modo":"normal","modificadores":{"alvos":1},"descricao":"Escolha um segundo alvo para o ataque."},
  {"id":"marca-de-giz","nome":"Marca de giz","arma":"desarmado","modo":"normal","modificadores":{"extras":["Marcar com giz"]},"descricao":"Marque com giz a parte atingida, se o mestre permitir."},
  {"id":"corredor-seguro","nome":"Corredor seguro","arma":"arco-longo","modo":"normal","modificadores":{"linha":true,"seletivo":true},"descricao":"Atinja os inimigos em linha e poupe os aliados."}
];

export const grupos = {
  "Dano e ofensividade": [
    ["perfurante","Perfurante",1,"Cada acerto ignora 1 AR da região, até o mínimo de 0 AR. Não combine com ataque penetrante."],
    ["destruidor","Destruidor",1,"Com durabilidade ativa, dobre apenas o desgaste da armadura."],
    ["sangramento","Sangramento",1,"Cada golpe que ferir a região acrescenta 0,5 de dano por turno por 2 turnos. Um novo ferimento com Sangramento na mesma região soma o dano e renova os 2 turnos de todos os acúmulos dali."],
    ["execucao","Execução",2,"Após aplicar a armadura, dobre o dano restante de cada golpe. Se a proteção absorver tudo, o dano continua zero. Vale em qualquer faixa de PV."],
    ["impacto","Impacto",2,"Metade do dano que a armadura absorveu também atinge os PV da região."],
    ["crescente","Crescente",2,"Cada acerto consecutivo com a técnica soma 0,5 de dano, até +2."]
  ],
  "Precisão e técnica": [
    ["mirado","Mirado",2,"Some o dado ao acerto. Todos os níveis ocupam uma única vaga. Incompatível com Difícil."],
    ["preciso","Preciso",1,"Em ataques guiados, reduza em 2 a penalidade por errar a região, até zerá-la."],
    ["cirurgico","Cirúrgico",3,"Escolha a parte atingida sem penalidade de região."],
    ["finta","Finta",2,"Em cada golpe, o alvo rola a defesa duas vezes e usa o menor resultado."],
    ["indefensavel","Indefensável",1,"O alvo ainda rola a defesa, mas não soma o dado do escudo."],
    ["inesquivavel","Inesquivável",2,"O alvo não pode gastar PA para esquivar. A defesa normal continua valendo."],
    ["ricochete","Ricochete",1,"Após o primeiro acerto, atinja um segundo alvo com metade do dano."]
  ],
  "Movimento e posicionamento": [
    ["investida","Investida",1,"Avance uma zona em direção ao alvo antes de atacar."],
    ["recuo","Recuo",1,"Afaste-se uma zona após atacar."],
    ["empurrao","Empurrão",1,"Ao acertar, afaste o alvo uma zona. Aplique uma vez por técnica."],
    ["puxao","Puxão",1,"Aproxime o alvo uma zona."],
    ["transposicao","Transposição",1,"Troque de posição com o alvo atingido."],
    ["acrobatico","Acrobático",1,"Atravesse a posição do inimigo e termine atrás dele."],
    ["estendido","Alcance estendido",1,"Aumente o alcance em uma zona."]
  ],
  "Controle": [
    ["derrubar","Derrubar",1,"Ao acertar, deixe o alvo Caído uma vez por técnica. Enquanto caído, ele tem desvantagem nas ações, metade dos PA e metade do movimento. Levantar consome um turno, salvo vantagem."],
    ["desarmar","Desarmar",1,"O alvo solta um equipamento empunhado. Cada equipamento só pode cair uma vez por técnica. Recolher custa 1 PA e pode provocar um ataque de oportunidade de um inimigo próximo. O alvo fica Vulnerável durante a coleta."],
    ["imobilizar","Imobilizar",2,"O alvo não pode se deslocar. Para escapar, gasta um turno e precisa igualar ou superar o teste de Força de quem o prende. Ao escapar, fica imune a Imobilizado por 2 turnos. Aplique uma vez por técnica."],
    ["atordoar","Atordoar",2,"Por nível, retire 1 PA por turno durante 2 turnos, até 0 PA. Aplique uma vez por técnica. Outras aplicações somam a perda sem renovar a duração. No início do turno, Espírito + Resistência deve superar o ataque causador para remover a aplicação. Some +1 ao teste no segundo turno."],
    ["interromper","Interromper",1,"Interrompa uma ação em andamento, inclusive canalização."],
    ["desorientar","Desorientar",1,"O alvo sofre −2 no próximo teste de ataque."],
    ["debilitar","Debilitar",2,"Reduza uma especialização do alvo em 1 por um turno."]
  ],
  "Defesa e reação": [
    ["defensivo","Defensivo",1,"Receba +1 na defesa até seu próximo turno."],
    ["contra","Contra-ataque",1,"Reserve o custo total da técnica. Até o início do seu próximo turno, cada defesa bem-sucedida permite uma execução com +1 no acerto, até 3 sem pagar novamente. Um contra-ataque não gera outro. Incompatível com Lento."],
    ["retaliacao","Retaliação",1,"Reaja após sofrer dano."],
    ["interceptacao","Interceptação",1,"Reserve 1 PA se usar apenas Interceptação ou pague o custo total da técnica que a inclui. Até o início do seu próximo turno, use até 3 cargas sem pagar de novo. Antes da rolagem de defesa, gaste uma carga para assumir um golpe contra um aliado próximo. Use sua própria defesa e armadura."],
    ["aparar","Aparar",1,"Reserve 1 PA com uma arma para usar até 3 vezes antes do próximo turno. Some +2 à defesa. Se conseguir defender, o atacante sofre −1 na defesa até o fim do seu próximo turno. A penalidade não se acumula."],
    ["guarda","Guarda",1,"Conceda +1 de defesa a um aliado próximo até seu próximo turno."]
  ],
  "Múltiplos ataques e área": [
    ["multiplos","Golpes Múltiplos",1,"Role 3 ataques. Cada um causa metade do dano calculado e enfrenta a armadura separadamente."],
    ["adicional","Golpe adicional",2,"Role 2 ataques ao todo. Cada um causa o dano integral e enfrenta a armadura separadamente."],
    ["area","Varredura",2,"Atinge todos ao redor do atacante, inclusive aliados."],
    ["linha","Linha",2,"Atinge todos em linha reta dentro do alcance."],
    ["cone","Cone",2,"Atinge todos em uma área frontal."],
    ["seletivo","Seletivo",1,"Exclua aliados do ataque em área."]
  ],
  "Preparação e recuperação": [
    ["preparacao","Preparação",-1,"Gaste uma ação antes de executar a técnica para reduzir seu custo em 1 PA. A preparação pode ser realizada antes do início do combate, desde que as circunstâncias permitam."],
    ["carregado","Carregado",-2,"Dedique um turno anterior inteiro à preparação."],
    ["recargaCurta","Recarga curta",-1,"Após usar a técnica, passe 1 turno completo sem repeti-la. Outras técnicas continuam disponíveis."],
    ["recargaLonga","Recarga longa",-2,"Após usar a técnica, passe 3 turnos completos sem repeti-la. Outras técnicas continuam disponíveis."],
    ["exaustivo","Exaustivo",-1,"Ganhe PA só para este golpe. I concede metade dos PA máximos, arredondada para cima. II concede o total. Após o golpe, perca o saldo atual e fique sem ações por mais 1 ou 2 turnos, respectivamente."]
  ],
  "Condições de utilização": [
    ["emboscada","Emboscada",-2,"O alvo precisa desconhecer sua presença."],
    ["costas","Pelas costas",-1,"Ataque por trás do alvo."],
    ["finalizador","Finalizador",-1,"Só use se a região visada tiver menos de metade dos PV máximos. A restrição concede desconto, sem multiplicar o dano."],
    ["sequencial","Sequencial",-1,"Acerte outro ataque antes deste no mesmo turno."],
    ["desesperado","Desesperado",-2,"Só use quando estiver gravemente ferido."],
    ["estacionario","Estacionário",-1,"Não se mova durante o turno."],
    ["investidaObrigatoria","Investida obrigatória",-1,"Avance pelo menos uma zona antes de atacar."],
    ["terreno","Terreno específico",-1,"Exija uma condição ambiental relevante."],
    ["armaEspecifica","Arma específica",-1,"Escolha o tipo de arma ao aprender o modificador. O desconto só vale com esse tipo em mãos. Cada novo tipo exige outra vaga."]
  ],
  "Riscos e sacrifícios": [
    ["vulneravel","Vulnerável",-1,"Ao usar a técnica, você fica Vulnerável e rola as defesas com desvantagem."],
    ["guardaAberta","Guarda aberta",-1,"Defenda com desvantagem até seu próximo turno."],
    ["desequilibrio","Desequilíbrio",-1,"Caia se errar."],
    ["comprometido","Comprometido",-1,"Não esquive até seu próximo turno."],
    ["autolesao","Autolesão",-1,"Sacrifique 1 PV para executar a técnica."],
    ["dolorido","Dolorido",-1,"Se errar, sofra metade do dano."],
    ["suicida","Suicida",-4,"Receba o mesmo dano causado ao alvo."],
    ["soltar","Desarmamento próprio",-1,"Solte a arma usada depois do ataque."],
    ["destrutivo","Destrutivo",-1,"Danifique sua arma ao atacar."]
  ],
  "Velocidade e outras limitações": [
    ["rapido","Golpe Rápido",-2,"O golpe custa 2 PA a menos (mínimo 1 PA) e causa metade do dano. Faça um ataque por execução. Você pode repetir a técnica no mesmo turno enquanto puder pagar os PA e cumprir os demais requisitos. Divida o dano com bônus por 2 antes do crítico e da armadura. Efeitos de controle mantêm suas condições normais."],
    ["fraco","Fraco",-1,"Reduza o dano em 1."],
    ["dificil","Difícil",-1,"Subtraia 1 do acerto."],
    ["lento","Lento",-1,"Desconte metade dos PA máximos, arredondada para cima. Aplique −1 ao acerto de cada golpe, inclusive com Mirado. Antes da técnica, só cabe um movimento de 1 PA. Com Estacionário, não se mova. Cubra o custo mínimo e gaste todo o saldo. Incompatível com Contra-ataque."]
  ]
};
export const opcoes = Object.values(grupos).flat();
export const raridades = ["","Comum","Incomum","Raro","Muito raro"];
export const niveisMirado=[
  {nivel:1,nome:"Mirado I",dado:"1d4",pa:2},
  {nivel:2,nome:"Mirado II",dado:"1d6",pa:3},
  {nivel:3,nome:"Mirado III",dado:"1d8",pa:4}
];
// Antes dos níveis, mirado:true concedia 1d6.
export const obterMirado=valor=>niveisMirado.find(x=>x.nivel===(valor===true?2:valor));
const zonas=["curta","media","longa","muito_longa"];
export function calcularGolpe(arma,modo,m,paMaximos=2,forca=0,frenesi=0){
  const descontoLento=m.lento?Math.ceil(paMaximos/2):0;
  const exaustivo=m.exaustivo===true?1:(m.exaustivo||0);
  const bonusExaustivo=exaustivo===1?Math.ceil(paMaximos/2):exaustivo===2?paMaximos:0;
  const atordoar=m.atordoar===true?1:(m.atordoar??0);
  const soReserva=!!(m.aparar||m.interceptacao)&&!m.dano&&!m.alvos&&!m.extras?.length&&!m.raridade&&!m.cansativo&&!m.curto&&!opcoes.some(([k])=>k!=="aparar"&&k!=="interceptacao"&&m[k]);
  const soAparar=soReserva&&!!m.aparar;
  const base=soReserva?0:modo==="pesado"?2:1;
  const {extras=[],dano=0,alvos=0,cansativo=0,raridade=0}=m;
  const zona=zonas.indexOf(arma.alcance);
  const erros=[];
  if(!Number.isInteger(atordoar)||atordoar<0||atordoar>3)erros.push("Escolha de 1 a 3 níveis de Atordoar.");
  if(![0,1,2].includes(exaustivo)||Number.isNaN(m.exaustivo))erros.push("Escolha Exaustivo I ou II.");
  if((m.lento||exaustivo)&&(!Number.isFinite(paMaximos)||paMaximos<0))erros.push("Confira os PA máximos da ficha.");
  const mirado=obterMirado(m.mirado);
  if(m.mirado&&!mirado)erros.push("Escolha um nível de Mirado entre I e III.");
  if(![dano,alvos,cansativo,raridade].every(n=>Number.isSafeInteger(n)&&n>=0)||raridade>4)erros.push("Confira os valores numéricos.");
  const area=m.area||m.linha||m.cone;
  function limite(campos,erro){
    if(campos.split(" ").filter(k=>m[k]).length>1)erros.push(erro);
  }
  limite("area linha cone alvos","Escolha uma única forma de atingir vários alvos.");
  limite("estendido curto","Escolha apenas uma alteração de alcance.");
  limite("dano fraco","Escolha Potência ou Fraco.");
  limite("rapido multiplos adicional","Escolha Golpe Rápido, Golpes Múltiplos ou Golpe adicional.");
  limite("lento contra","Lento e Contra-ataque são incompatíveis.");
  limite("rapido lento","Golpe Rápido é incompatível com Lento.");
  limite("recargaCurta recargaLonga","Escolha apenas uma recarga.");
  limite("preparacao carregado","Escolha uma única preparação.");
  limite("mirado dificil","Mirado e Difícil são incompatíveis. Desative um deles em Detalhes.");
  limite("preciso cirurgico","Cirúrgico já elimina a penalidade de região.");
  limite("investida investidaObrigatoria","A mesma investida não pode conceder desconto.");
  limite("empurrao puxao","Escolha Empurrão ou Puxão.");
  if(m.estacionario&&(m.investida||m.investidaObrigatoria||m.acrobatico||m.recuo||m.transposicao))erros.push("Estacionário impede o deslocamento.");
  if(m.seletivo&&!area)erros.push("Seletivo requer Varredura, Linha ou Cone.");
  if(m.estendido&&zona===3||m.curto&&zona===0)erros.push("A arma já está no limite desse alcance.");
  if(m.perfurante&&modo==="penetrante")erros.push("O golpe penetrante já ignora a armadura.");
  if(arma.id==="desarmado"&&(m.armaEspecifica||m.soltar||m.destrutivo||m.aparar))erros.push("Essa combinação exige uma arma.");
  if(raridade&&!m.itemExtra?.trim())erros.push("Informe o item extra exigido.");
  if(m.terreno&&!m.ambiente?.trim())erros.push("Descreva o terreno exigido.");
  if(m.debilitar&&!m.especializacao)erros.push("Selecione a especialização afetada.");
  const fator=modo==="pesado"?2:modo==="penetrante"?0.5:1;
  const armaBase=arma.id==="desarmado"&&modo==="penetrante"?0.25:arma.ataques[modo];
  const inicial=Math.max(0.5,armaBase+forca*0.5*fator);
  if(m.fraco&&inicial<=0.5)erros.push("Fraco não reduz o dano mínimo.");
  const ativos=opcoes.filter(([k])=>m[k]);
  const positivos=dano+alvos+extras.length+ativos.reduce((s,[k,,n])=>s+(k==="atordoar"?2*atordoar:k==="mirado"?(mirado?.pa??0):Math.max(0,n)),0);
  if(!positivos)erros.push("Escolha pelo menos uma melhoria.");
  const reducoes=cansativo+raridade+(m.curto==="desconto"?1:0)+ativos.reduce((s,[k,,n])=>s+(k==="exaustivo"?0:k==="lento"?descontoLento:Math.max(0,-n)),0);
  const custo=Math.max(1,base+positivos-reducoes-bonusExaustivo);
  const inteiro=Math.max(0.5,inicial+dano+frenesi-(m.fraco?1:0));
  if((m.rapido||m.multiplos)&&inteiro<1)erros.push("É necessário pelo menos 1 de dano antes de dividir.");
  const porGolpe=m.rapido||m.multiplos?inteiro/2:inteiro;
  const quantidade=ativos.length+extras.length+[dano,alvos,cansativo,raridade,m.curto].filter(Boolean).length;
  return {exaustivo,bonusExaustivo,inicial,frenesi,soAparar,soReserva,descontoLento,mirado,base,positivos,reducoes,custo,quantidade,porGolpe:soReserva?0:porGolpe,golpes:soReserva?0:m.multiplos?3:m.adicional?2:1,alcance:zonas[zona+(m.estendido?1:0)-(m.curto?1:0)],alvos:area?"todos":alvos+1,erros};
}
