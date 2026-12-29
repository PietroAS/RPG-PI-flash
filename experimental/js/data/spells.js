// Modelos compartilhados. Os custos são calculados pelo motor de magia.
export const spells = [
  {
    id: "agulha-de-brasa",
    name: "Agulha de Brasa",
    elements: ["Fogo"],
    description: "Uma faísca se alonga como uma agulha e atinge um único alvo. Resolva o ataque mágico contra a defesa e aplique a armadura da região atingida.",
    damage: true,
    powerLevel: 3,
    range: 1,
  },
  {
    id: "laco-do-crepusculo",
    name: "Laço do Crepúsculo",
    elements: ["Sombra"],
    description: "A sombra do alvo se prende ao chão. Em caso de sucesso, o alvo fica imobilizado durante a duração da magia. Ele ainda pode agir sem se deslocar.",
    control: 3,
    range: 1,
    duration: 1,
  },
  {
    id: "coroa-da-tempestade",
    name: "Coroa da Tempestade",
    elements: ["Raio", "Ar"],
    description: "Entoe um cântico audível enquanto acumula mana. Ao liberar a magia, um anel de relâmpagos atinge apenas as criaturas escolhidas na zona. Resolva o ataque para cada alvo.",
    damage: true,
    powerLevel: 5,
    area: 1,
    range: 1,
    select: true,
    channel: true,
    n3: true, // Cântico
  },
];
