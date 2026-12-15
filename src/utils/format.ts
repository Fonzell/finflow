import { CURRENCY_SYMBOLS, GOAL_MAP } from '@/constants.ts'
import type { Currency } from '@/constants.ts'
import type { Plan } from '@/store.ts'

const MONTHS_IN_YEAR = 12

const pluralRules = new Intl.PluralRules('ru-RU')
type YearForms = Partial<Record<Intl.LDMLPluralRule, string>>
const YEAR_FORMS: YearForms = { one: 'год', few: 'года', many: 'лет' }

const longDateFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' })
const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'short', year: 'numeric' })

export function formatMoney(value: number | null, currency: Currency): string {
  const formatted = Math.round(value ?? 0).toLocaleString('ru-RU')
  return `${formatted}\u00A0${CURRENCY_SYMBOLS[currency]}`
}

export function formatDuration(months: number): string {
  if (!months) return '—'

  const years = Math.floor(months / MONTHS_IN_YEAR)
  const restMonths = months % MONTHS_IN_YEAR
  const parts: string[] = []

  if (years > 0) parts.push(`${years} ${YEAR_FORMS[pluralRules.select(years)] ?? 'лет'}`)
  if (restMonths > 0) parts.push(`${restMonths} мес.`)

  return parts.join(' ')
}

export function formatDate(months: number, short = false): string {
  const now = new Date()
  const date = new Date(now.getFullYear(), now.getMonth() + months, 1)
  const formatter = short ? shortDateFormatter : longDateFormatter
  const parts = formatter.formatToParts(date)

  const month = (parts.find((p) => p.type === 'month')?.value ?? '').replace('.', '')
  const year = parts.find((p) => p.type === 'year')?.value ?? ''

  return `${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`.trim()
}

export function getGoalTitle(plan: Plan): string {
  return plan.goal === 'custom' ? plan.customGoalTitle : GOAL_MAP[plan.goal].label
}
