/**
 * The move-out plan: housing up to R$ 5.000 all-in, keys in June 2027.
 *
 * This is DATA, not a table. The curve below changes when the plan is
 * re-decided — once a quarter at most — and a plan you can edit from a form is
 * a plan you edit instead of following. Changing it should look like what it is:
 * a commit, with a diff, next to the reasoning that produced it.
 *
 * Re-decided on 08/12/2026 from the real bank balance and the Bkper ledger,
 * with no bonus in it. The write-up at PLAN_ARTIFACT_URL is the original plan
 * of 04/09/2026 (January move); where they disagree, this file wins.
 */

export const PLAN_ARTIFACT_URL =
  'https://claude.ai/code/artifact/48fbb121-d947-4a36-a00e-dab9b2c88d06'

export interface PlanMilestone {
  monthKey: string
  /** Cash expected in the account at the end of this month. */
  targetCash: number
  /** What has to happen for the number to land. */
  headline: string
}

/**
 * The cash curve of the plan.
 *
 * Recurring income only: no bonus, no 13º, no money from the vehicle cota and
 * no course refund. From January it adds R$ 3.500/month, which is R$ 11.000 of
 * income minus a month that stays inside the budget (~R$ 7.483, including the
 * R$ 1.500 of rent paid today). It assumes the vehicle cota is
 * cancelled, so its R$ 1.178,97 boleto is out. June already has ~R$ 10.000 of move-in costs
 * taken out, an estimate still to be quoted.
 *
 * September to November are the original plan: past milestones never change.
 */
export const PLAN_MILESTONES: PlanMilestone[] = [
  { monthKey: '2026-09', targetCash: -3_043, headline: 'Fatura do curso. Anunciar a cota.' },
  { monthKey: '2026-10', targetCash: -2_433, headline: 'Cortes começam. Cobrar o reembolso.' },
  { monthKey: '2026-11', targetCash: 27_800, headline: '13º + cessão da cota. Visitar imóveis.' },
  { monthKey: '2026-12', targetCash: 500, headline: 'Chegar ao salário sem entrar no limite.' },
  { monthKey: '2027-01', targetCash: 4_000, headline: 'Primeiro mês inteiro dentro do orçamento.' },
  { monthKey: '2027-02', targetCash: 7_500, headline: 'Guardar R$ 3.500. Nenhuma parcela nova.' },
  { monthKey: '2027-03', targetCash: 11_000, headline: 'Guardar R$ 3.500. Cotar o custo da mudança.' },
  { monthKey: '2027-04', targetCash: 14_500, headline: 'Guardar R$ 3.500. Visitar imóveis.' },
  { monthKey: '2027-05', targetCash: 18_000, headline: 'Escolher o imóvel e a garantia.' },
  { monthKey: '2027-06', targetCash: 11_500, headline: 'Mudança — cerca de R$ 10.000 saem daqui.' },
  { monthKey: '2027-07', targetCash: 12_300, headline: 'Primeiro mês inteiro na casa nova.' },
]

export const MOVE_PLAN = {
  /** Rent + condomínio + IPTU. */
  housingTarget: 5_000,
  /** Where the surplus hits zero, once the running installments have ended. */
  housingCeiling: 5_800,
  /** Recurring net income the whole budget is sized against. */
  monthlyIncome: 11_000,
  /** Month the keys are picked up. */
  moveMonth: '2027-06',
  /** Cash left after the move-in costs — 1,1 months of fixed cost. */
  reserveGoal: 11_500,
  /** Next target after the move: four months of fixed cost. */
  reserveStretch: 40_800,
  /** What the plan says a month costs once the rent is being paid. */
  fixedCostAfterMove: 10_200,
}

export interface PlanTask {
  id: string
  title: string
  detail: string
  /** Month it has to be done by. */
  dueMonth: string
}

/**
 * The open moves, in the order they unblock each other.
 *
 * Deliberately short. A checklist of twenty items is a checklist nobody reads;
 * these four are the ones where doing nothing costs real money every month.
 */
export const PLAN_TASKS: PlanTask[] = [
  {
    id: 'cessao-cota',
    title: 'Cancelar formalmente a cota do consórcio de veículo',
    detail:
      'Grupo AF292, cota 0261-00, por escrito e com protocolo. A curva conta com o fim do boleto ' +
      'de R$ 1.178,97 e com nenhum dinheiro de volta. A cota de imóvel (I398) não entra nisso.',
    dueMonth: '2026-12',
  },
  {
    id: 'reembolso-curso',
    title: 'Cobrar o reembolso de 50% do curso',
    detail: 'US$ 862,50 ≈ R$ 4.933. Não está em nenhuma projeção — quando entrar, é folga por cima.',
    dueMonth: '2026-12',
  },
  {
    id: 'sair-cheque-especial',
    title: 'Não voltar ao cheque especial',
    detail: 'R$ 3.606 de juros nos últimos 12 meses. É o corte que não custa estilo de vida nenhum.',
    dueMonth: '2027-01',
  },
  {
    id: 'assinar-contrato',
    title: 'Assinar o contrato de aluguel',
    detail:
      'Até R$ 5.000 com condomínio e IPTU, só com R$ 18.000 em caixa no fim de maio. ' +
      'O custo de entrada precisa caber em R$ 10.000.',
    dueMonth: '2027-06',
  },
]

/** The milestone for a month, when the plan has one. */
export function milestoneFor(monthKey: string): PlanMilestone | null {
  return PLAN_MILESTONES.find(m => m.monthKey === monthKey) ?? null
}
