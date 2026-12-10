import { CURRENCY_SYMBOLS, GOAL_MAP, YIELD_OPTIONS, YIELD_RATES } from '@/constants.ts'
import { type Currency, type YieldStrategy } from '@/constants.ts'
import type { Plan } from '@/store.ts'

const MONTHS_IN_YEAR = 12
const PERCENT_DIVISOR = 100

const pluralRules = new Intl.PluralRules('ru-RU')
type YearForms = Partial<Record<Intl.LDMLPluralRule, string>>
const YEAR_FORMS: YearForms = { one: 'год', few: 'года', many: 'лет' }

export function formatMoney(value: number | null, currency: Currency): string {
  const formatted = (value ?? 0).toLocaleString('ru-RU')
  return `${formatted} ${CURRENCY_SYMBOLS[currency]}`
}

export function findYieldStrategy(currency: Currency, rate: number | null): YieldStrategy {
  const rates = YIELD_RATES[currency]
  const matched = YIELD_OPTIONS.find((option) => rates[option.value] === rate)
  return matched ? matched.value : 'custom'
}

export function calculateMonthsToGoal(plan: Plan) {
  const target = plan.targetAmount ?? 0
  const initial = plan.initialAmount ?? 0
  const contribution = plan.monthlyContribution ?? 0
  const rate = plan.annualRate ?? 0

  if (target <= 0 || initial >= target) return 0
  if (contribution <= 0) return null

  const monthlyRate = Math.max(0, rate) / PERCENT_DIVISOR / MONTHS_IN_YEAR

  if (monthlyRate === 0) return Math.ceil((target - initial) / contribution)

  const months =
    Math.log((target * monthlyRate + contribution) / (initial * monthlyRate + contribution)) /
    Math.log(1 + monthlyRate)

  return Math.ceil(months)
}

export function formatDuration(months: number | null): string {
  if (months === null) return '—'
  if (months === 0) return 'Уже накоплено'

  const years = Math.floor(months / MONTHS_IN_YEAR)
  const restMonths = months % MONTHS_IN_YEAR
  const parts = []

  if (years > 0) parts.push(`${years} ${YEAR_FORMS[pluralRules.select(years)] ?? 'лет'}`)
  if (restMonths > 0) parts.push(`${restMonths} мес.`)

  return parts.join(' ')
}

export function getGoalTitle(plan: Plan): string {
  return plan.goal === 'custom' ? plan.customGoalTitle : GOAL_MAP[plan.goal].label
}
