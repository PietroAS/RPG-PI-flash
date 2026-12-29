export const discounts = [
  [
    "Canalização Forçada",
    "−2/turno",
    "Exige turnos adicionais de conjuração."
  ],
  [
    "Preparação",
    "−1/elemento",
    "Exige etapas distintas antes do combate."
  ],
  [
    "Imobilidade",
    "−1",
    "Impede o movimento durante a conjuração."
  ],
  [
    "Cântico",
    "−1",
    "Exige pronunciar palavras audíveis."
  ],
  [
    "Gestual",
    "−1/mão",
    "Exige uma ou duas mãos livres, até −2."
  ],
  [
    "Concentração Frágil",
    "−2",
    "Qualquer dano interrompe automaticamente a conjuração."
  ],
  [
    "Exaustão",
    "−2 a −4",
    "No próximo turno, perca 1 PA (−2), 2 PA (−3) ou o turno inteiro (−4). Escolha uma opção."
  ],
  [
    "Catalisador",
    "−1",
    "Exige um objeto específico."
  ],
  [
    "Componente Material",
    "Variável",
    "Consome material comum (−1), incomum (−2), raro (−3) ou um equipamento, com desconto conforme seu valor."
  ],
  [
    "Sacrifício Vital",
    "−2/PV",
    "Consome pontos de vida do conjurador."
  ],
  [
    "Recarga",
    "−1/turno",
    "Impede reutilizar a magia durante o período indicado."
  ],
  [
    "Limite de Utilizações",
    "−1 a −4",
    "Por descanso, permite 1 uso (−4), 2 (−3), 3 (−2) ou 4 (−1)."
  ],
  [
    "Condicional",
    "−1 a −3",
    "Restringe uso ou alcance por horário, ambiente, clima ou outra condição. O mestre avalia a dificuldade na campanha como leve (−1), moderada (−2) ou severa (−3)."
  ],
  [
    "Restrição de Alvo",
    "−1 a −3",
    "Limita os alvos a uma categoria (−1), espécie (−2) ou indivíduo específico (−3)."
  ],
  [
    "Autolesiva",
    "−4",
    "O conjurador recebe metade do dano causado."
  ],
  [
    "Vulnerabilidade",
    "−(1 + X)",
    "Impõe desvantagem à defesa do conjurador por X turnos após a conjuração."
  ],
  [
    "Instabilidade",
    "−2",
    "Defina o risco ao criar a magia. Pode haver falha adicional, alvo, área ou potência aleatórios, ou outro efeito inesperado."
  ],
  [
    "Recuo",
    "−1",
    "Desloca o conjurador 1 zona na direção oposta."
  ],
  [
    "Esgotamento Mágico",
    "−2/turno",
    "Impede a regeneração de mana."
  ],
  [
    "Silenciamento",
    "−2/turno",
    "Impede novas conjurações."
  ],
  [
    "Efeito Retardado",
    "−1/turno",
    "O efeito ocorre após determinado número de turnos."
  ],
  [
    "Previsível",
    "−1 ou −2",
    "Revela antecipadamente a trajetória (−1) ou a área atingida (−2). Os descontos não se somam."
  ],
  [
    "Sustentação",
    "0",
    "Exige pagamento periódico de mana para manter a magia."
  ],
  [
    "Dissipação Fácil",
    "−X",
    "Aplica −2 × X ao teste para resistir à anulação da magia."
  ],
  [
    "Efeito Interrompível",
    "−2",
    "Interromper a concentração do conjurador pode encerrar o efeito."
  ]
];
export function fibonacci(n){
  if(!Number.isInteger(n)||n<0||n>76) return NaN;
  let a=0,b=1;
  for(let i=0;i<n;i++) [a,b]=[b,a+b];
  return n>1?a:0;
}
export function calcularMagia(m,config={}){
  const hit=m.damage, force=m.n0, turns=(m.power?2:1)+force;
  const costs={
    Potência:hit?fibonacci(m.powerLevel):0, Outros:m.base,
    Controle:m.control, Duração:2*m.duration, Poderosa:m.power?3:0,
    Rápida:m.fast?2:0, Alvos:m.targets, Área:3*m.area, Alcance:m.range,
    Tipos:Math.max(0,[hit,m.heal,m.utility,m.control].filter(Boolean).length-1),
    Canalizar:m.channel?2:0, Seletiva:m.select?2:0, Colossal:1000*m.huge,
    'Magia Eficiente':config.reduce?-1:0
  };
  discounts.forEach(([name,price],i)=>{
    const value=m['n'+i]||0;
    if(i===15 && value) costs[name]=-(1+Number(value));
    else if(i===22) costs[name]=0;
    else if(value) costs[name]=-value*(price.includes('/')||/^−\d$/.test(price)?Number(price[1]):1);
  });
  const mana=Math.max(config.zeroCost?0:1,Object.values(costs).reduce((sum,x)=>sum+x,0));
  const damage=hit?m.powerLevel*(m.power?2:1)*(m.fast?.5:1)*(m.affinity?2:1):0;
  const full=turns>1||m.channel;
  const pa=full?'Todos':m.fast?0:m.mode==='free'||m.mode==='book'?2:1;
  const error=!Number.isSafeInteger(mana)?'Confira os valores.':
    !hit&&!m.control&&!m.heal&&!m.utility?'Escolha um tipo de efeito.':
    hit&&!m.powerLevel?'Escolha a potência do dano.':
    !hit&&(m.power||m.fast||m.affinity||m.n14)?'Este modificador exige dano.':
    m.fast&&full?'Rápida é incompatível com conjuração prolongada.':
    (m.select||m.n21===2)&&!m.area?'Seletiva e área anunciada exigem uma área.':
    m.n5&&!full?'Concentração Frágil exige canalização ou vários turnos.':
    m.n24&&!m.duration?'Efeito Interrompível exige duração.':'';
  return {mana,pa,turns,damage,costs,error,full};
}
