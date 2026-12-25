export const TIPOS_EFEITO = ["Buff", "Debuff", "Dano", "Especial", "Narrativo"];

export const ALVOS_EFEITO = ["Self", "Inimigo", "Aliado", "Qualquer", "Todos"];

export const OPERADORES_EFEITO = ["+", "-", "*", "/"];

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

  // Ações e movimento
  "acao_extra", // Ação adicional restrita ou geral
  "permitir_acao", // Permitir ação ou capacidade específica
  "impedir_acao", // Impedir ação ou capacidade específica
  "deslocamento", // Modificar deslocamento
  "movimento_silencioso", // Conceder deslocamento sem ruído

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

  // Estados e itens especiais
  "intangibilidade", // Conceder estado de intangibilidade
  "invisibilidade", // Conceder estado de invisibilidade
  "adiar_incapacitacao", // Adiar a incapacitação
  "retorno_item", // Retornar item vinculado ao dono
];
