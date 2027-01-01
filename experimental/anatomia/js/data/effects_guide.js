export const TIPOS_EFEITO = ["Buff", "Debuff", "Dano", "Especial", "Narrativo"];

export const ALVOS_EFEITO = ["Self", "Inimigo", "Aliado", "Qualquer", "Todos"];

export const OPERADORES_EFEITO = ["+", "-", "*", "/"];

// Comparações verificam condições; não alteram valores.
// São símbolos do modelo de dados ( "=" representa igualdade estrita no processamento).
export const OPERADORES_COMPARACAO = ["=", "!=", "<", "<=", ">", ">="];

// Unidades temporais atualmente usadas nas condições.
// Distâncias numéricas podem utilizar "metros", que não é uma unidade de tempo.
export const UNIDADES_TEMPO = ["turno", "hora", "dia"];

// Propriedades padronizadas para condições.
// "condicao": obrigatório; identifica o filtro ou gatilho.
// "valor": valor escalar esperado (texto, número ou booleano).
// "valores": alternativas aceitas; basta uma corresponder quando a condição é positiva.
// "alvoParametro": ID de um parâmetro da vantagem/desvantagem usado como referência.
// "comparacao": operador comparativo; "=" é o padrão quando omitido em comparações.
// "unidade": unidade de medida quando necessária.
// "campo": referência a CAMPOS_AFETAVEIS para comparações de campos.
// Não usar valor, valores e alvoParametro simultaneamente para a mesma comparação.
// Condições sem esses campos são verificações de evento/estado, não comparações numéricas.
// Use somente condições objetivamente verificáveis por dados do sistema (número, estado,
// categoria ou evento identificável). Circunstâncias puramente narrativas ficam na descrição.
// Em "forcar_teste", afetados indica o campo usado na rolagem; a decisão do Mestre
// pode acionar manualmente o efeito sem inventar uma condição para a circunstância narrativa.
// "escola" compara a escola da magia com o valor ou parâmetro cadastrado.
// Condições distintas devem ser satisfeitas em conjunto (AND).
// Para listas com comparacao: "!=", nenhum dos valores pode corresponder.
// "estado" verifica presença/ausência de um estado; "!=" significa ausência.
// O estado deve ser avaliado no participante apropriado (ex.: concentração do
// conjurador, liderança do personagem, cooperação entre os participantes).
// "tempo" compara um intervalo transcorrido, sem repetir a referência no cadastro.
// Por padrão refere-se à ativação; o processador recebe o relógio relevante da regra.
// Arma Viva: tempo desde a perda da arma vinculada.
// Dependente de Magia: tempo desde a última conjuração.
// Vampírico: tempo desde o último consumo de sangue.
// A origem dos relógios específicos deverá ser vinculada no processador de efeitos.
// "elemento" e "origem" referem-se à mecânica indicada por contexto.
// "valor_campo" compara o campo da ficha indicado em campo.
// "ocorrencias" compara o número de eventos contabilizados pelo processador.
// Sem unidade, o contador usa o escopo da regra; "dia" significa o dia de jogo atual.
// Olhar Intimidador: contador de encontros visuais por inimigo/personagem.
// Insônia Crônica: contador de descansos mágicos realizados pelo personagem no dia.
// Os eventos e escopos específicos devem ser vinculados no processador, sem criar
// valores descritivos exclusivos. Não confundir contagem desconhecida com zero.
// "percepcao" filtra o objeto percebido; não é o atributo de Percepção da ficha.
// "arma" compara a identidade da arma com a referência indicada no parâmetro.
// Parâmetros obrigatórios são validados no cadastro, não por condições de efeito.
// Doença Crônica: -1 base automatizável; agravamento cumulativo até -4 pelo Mestre
// (futuro modificador manual genérico, sem propriedades exclusivas no cadastro).
export const PROPRIEDADES_CONDICAO = [
  "condicao",
  "valor",
  "valores",
  "alvoParametro",
  "comparacao",
  "unidade",
  "campo",
];

// Campos da ficha que podem ser afetados por efeitos.
// Os campos de PV e AR por parte do corpo são provisórios.
export const CAMPOS_AFETAVEIS = [
  "corpo",
  "mente",
  "espirito",
  "forca",
  "agilidade",
  "destreza",
  "resistencias",
  "vitalidade",
  "sabedoria",
  "inteligencia",
  "carisma",
  "percepcao",
  "mana",
  "pa",
  "pv",
  "pv_partes_corpo",
  "pv_cabeca",
  "pv_tronco",
  "pv_perna_1",
  "pv_perna_2",
  "pv_braco_1",
  "pv_braco_2",
  "ar",
  "ar_partes_corpo",
  "ar_cabeca",
  "ar_tronco",
  "ar_perna_1",
  "ar_perna_2",
  "ar_braco_1",
  "ar_braco_2",
];

// Contextos representam mecânicas reutilizáveis, não atributos ou circunstâncias.
// Listas em `contexto` indicam operações distintas/alternativas do mesmo efeito.
// `condicoes` são filtros/gatilhos cumulativos; `valores` aceita qualquer item da lista.
// `afetados: []` não restringe a um campo específico; filtros podem estar em condicoes.
// Atributos que agrupam especializações (ex.: corpo) incluem seus testes associados;
// um modificador com contexto "teste" altera a rolagem, não o valor base do atributo.
// `periodicidade` indica quando aplicar (ex.: turno, hora), não a duração do efeito.
// Em `valor`, unidade, minimo e renovacao são metadados opcionais da operação.
// Quando efeitos equivalentes da mesma aquisição coincidirem na mesma operação,
// aplicar o modificador apenas uma vez; não acumular novamente por rótulo/contexto.
// Contextos de resultado e estados especiais permanecem separados para distinguir
// operações que não podem ser representadas por um modificador numérico.
export const CONTEXTOS_EFEITO = [
  // Testes e rolagens
  "teste", // Modificar rolagem de teste
  "ataque", // Modificar teste de ataque
  "defesa", // Modificar defesa
  "forcar_teste", // Exigir uma rolagem de teste
  "rerrolagem", // Permitir nova rolagem
  "rolagem_com_desvantagem", // Rolar duas vezes e usar o pior resultado
  "resultado_falha_critica", // Forçar falha crítica
  "resultado_sucesso_critico", // Transformar resultado em sucesso crítico
  "resultado_sucesso_normal", // Transformar resultado em sucesso normal
  "agir_primeiro_turno", // Garantir ação no primeiro turno, independentemente da iniciativa

  // Danos e proteção
  "dano_causado", // Modificar dano causado
  "dano_recebido", // Modificar dano recebido
  "absorcao_dano", // Reserva de absorção de dano
  "anular_ataque", // Anular um ataque recebido
  "redirecionar_ataque", // Redirecionar ataque para outro alvo
  "imunidade", // Impedir efeito recebido específico
  "ignorar_penalidade", // Ignorar penalidade específica
  "penalidade_recebida", // Modificar a magnitude de uma penalidade recebida (positiva; +1 agrava)

  // Ações e movimento
  "acao_extra", // Ação adicional restrita ou geral
  "permitir_acao", // Permitir ação ou capacidade específica
  "impedir_acao", // Impedir ação ou capacidade específica
  "deslocamento", // Modificar deslocamento
  "movimento_silencioso", // Conceder deslocamento sem ruído

  "pv_atuais_partes", // Apenas na entrada ou saída. Ignora partes com PV <= 0.

  // Recursos e modificadores
  "recuperacao", // Recuperar recurso indicado em afetados
  "perda_recurso", // Reduzir recurso diretamente
  "recurso_recebido", // Modificar quantidade de recurso recebida
  "necessidade_recurso", // Representar necessidade de recurso
  "custo", // Modificar custo de uma ação ou recurso
  "aprendizado", // Modificar a velocidade de aprendizado
  "efeito_magia", // Modificar efeito de magia

  // Percepção
  "percepcao_automatica", // Perceber algo automaticamente
  "percepcao_especial", // Permitir percepção especial
  "visao_parcial", // Permitir visão parcial em ambiente específico

  // Suspensão temporária de uma habilidade do catálogo oficial.
  // tipo Especial, habilidadeId aponta para o id do catálogo correspondente.
  // valor null, afetados vazio. A suspensão só vale enquanto o efeito e
  // todas as condições estiverem ativos. Não altera aquisições nem custos.
  "suspender_vantagem",
  "suspender_desvantagem",

  // Estados e itens especiais
  "intangibilidade", // Conceder estado de intangibilidade
  "invisibilidade", // Conceder estado de invisibilidade
  "adiar_incapacitacao", // Adiar a incapacitação
  "retorno_item", // Retornar item vinculado ao dono
];



// A condição é a mesma nos três momentos. Na saída, considera-se o estado
// anterior. Sem condição, use a ativação da própria habilidade como referência.
// A ausência de momento nos catálogos antigos equivale a enquanto_ativo.
export const MOMENTOS_EFEITO = {
  enquanto_ativo: "Enquanto ativo",
  ao_ativar: "Ao ativar",
  ao_desativar: "Ao desativar"
};

export function momentoAplicavel(efeito, antes, agora) {
  switch (efeito.momento ?? "enquanto_ativo") {
    case "ao_ativar": return !antes && agora;
    case "ao_desativar": return antes && !agora;
    case "enquanto_ativo": return agora; // modificador derivado, não cumulativo
    default: return false;
  }
}

// Operação pontual nos PV atuais de cada região, independente dos PV máximos.
// Nunca arredondar antes da operação ou reaplicar o bônus de Vitalidade aqui.
export function calcularPVTransicao(pv, efeito, antes, agora) {
  if (pv <= 0 || !efeito.contexto.includes("pv_atuais_partes") ||
      !["ao_ativar","ao_desativar"].includes(efeito.momento) ||
      !momentoAplicavel(efeito,antes,agora)) return pv;
  const {operador,quantidade,adicional=0,arredondarAbaixo=false}=efeito.valor;
  if (!["*","/"].includes(operador) || !(quantidade>0)) throw Error("Fator de PV inválido");
  const novo=(operador==="*" ? pv*quantidade : pv/quantidade)+adicional;
  return arredondarAbaixo ? Math.floor(novo) : novo;
}

// Ao criar efeitos de ataques múltiplos, informe quando cada aplicação se repete.
// Uma execução pode incluir vários golpes. O limite de Desarmar vale por item.
export const APLICACAO_EM_ATAQUES = {
  porAcerto: ["dano", "perfurante"],
  porGolpeComDano: ["sangramento"],
  porExecucao: ["atordoar", "derrubar", "imobilizar", "empurrao"],
  porEquipamentoNaExecucao: ["desarmar"]
};
