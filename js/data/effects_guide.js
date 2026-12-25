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
  "absorcao_dano", // Reserva de absorção de dano
  "acao_extra", // Ação adicional restrita ou geral
  "adiar_incapacitacao", // Adiar a incapacitação
  "agir_primeiro_turno", // Garantir ação no primeiro turno, independentemente da iniciativa
  "anular_ataque", // Anular um ataque recebido
  "aprendizado", // Modificar a velocidade de aprendizado
  "ataque", // Modificar teste de ataque
  "custo", // Modificar custo de uma ação ou recurso
  "dano_causado", // Modificar dano causado
  "dano_recebido", // Modificar dano recebido
  "defesa", // Modificar defesa
  "deslocamento", // Modificar deslocamento
  "efeito_magia", // Modificar efeito de magia
  "forcar_teste", // Exigir uma rolagem de teste
  "ignorar_penalidade", // Ignorar penalidade específica
  "impedir_acao", // Impedir ação ou capacidade específica
  "imunidade", // Impedir efeito recebido específico
  "intangibilidade", // Conceder estado de intangibilidade
  "invisibilidade", // Conceder estado de invisibilidade
  "movimento_silencioso", // Conceder deslocamento sem ruído
  "necessidade_recurso", // Representar necessidade de recurso
  "percepcao_automatica", // Perceber algo automaticamente
  "percepcao_especial", // Permitir percepção especial
  "perda_recurso", // Reduzir recurso diretamente
  "permitir_acao", // Permitir ação ou capacidade específica
  "recuperacao", // Recuperar recurso indicado em afetados
  "recurso_recebido", // Modificar quantidade de recurso recebida
  "redirecionar_ataque", // Redirecionar ataque para outro alvo
  "rerrolagem", // Permitir nova rolagem
  "resultado_falha_critica", // Forçar falha crítica
  "resultado_sucesso_critico", // Transformar resultado em sucesso crítico
  "resultado_sucesso_normal", // Transformar resultado em sucesso normal
  "retorno_item", // Retornar item vinculado ao dono
  "rolagem_com_desvantagem", // Rolar duas vezes e usar o pior resultado
  "teste", // Modificar rolagem de teste
  "visao_parcial", // Permitir visão parcial em ambiente específico
];
