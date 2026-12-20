/**
 * Os números de prazo que a home usa para fazer a conta com o visitante.
 *
 * ## De onde vêm
 *
 * Da semana de 17 a 21/08/2026, medida na coleta própria do PNCP e publicada
 * com método no guia `quantas-licitacoes-sao-publicadas-por-dia`. A home não
 * recalcula nada: ela cita o guia, e o link vai junto de cada número para o
 * visitante conferir a fonte.
 *
 * ## Por que moram aqui e não no JSX
 *
 * Porque número escrito no meio do texto é verdade no dia em que foi escrito e
 * ninguém lembra de onde veio. Aqui ele tem procedência, e
 * `semana-medida.guarda.test.ts` confere que o guia continua dizendo a mesma
 * coisa. Se alguém refizer a medição e reescrever o guia, a guarda fica
 * vermelha até a home ser atualizada junto.
 */
export const SEMANA_MEDIDA = {
  /** Como a semana aparece no texto. */
  periodo: "17 a 21/08/2026",
  /** O guia que publica a medição, com método e tabela. */
  fonte: "/blog/quantas-licitacoes-sao-publicadas-por-dia/",
  /** Fatia dos editais que encerrou propostas em menos de oito dias da publicação. */
  percentualEmMenosDeOitoDias: "29,4%",
  /** Mediana, em dias, entre a publicação e o encerramento das propostas. */
  medianaEmDias: 14,
} as const;

/**
 * Semanas de trabalho num ano, para converter horas por semana em horas por
 * ano. Quarenta e oito, e não cinquenta e duas, para descontar férias e
 * feriados: a conta fica mais baixa que a real, nunca mais alta.
 */
export const SEMANAS_DE_TRABALHO_NO_ANO = 48;
