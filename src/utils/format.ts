import { CURRENCY_SYMBOLS, GOAL_MAP } from '@/constants.ts'
import type { Currency } from '@/constants.ts'
import type { Plan } from '@/store.ts'
import { MAX_MONTHS } from './calculations'

const MONTHS_IN_YEAR = 12
const COMPACT_MONEY_THRESHOLD = 10_000_000

const compactMoneyFormatter = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const yearPluralRules = new Intl.PluralRules('ru-RU')
const YEAR_FORMS: Record<string, string> = { one: 'год', few: 'года', many: 'лет' }

const longDateFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' })
const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'short', year: 'numeric' })

export function formatMoney(value: number | null, currency: Currency, compact = false): string {
  const amount = Math.round(value ?? 0)
  const symbol = CURRENCY_SYMBOLS[currency]

  if (compact && Math.abs(amount) >= COMPACT_MONEY_THRESHOLD)
    return `${compactMoneyFormatter.format(amount)}\u00A0${symbol}`

  return `${amount.toLocaleString('ru-RU')}\u00A0${symbol}`
}

export function formatDuration(months: number): string {
  if (!months) return '—'
  if (months >= MAX_MONTHS) return 'Более 100 лет'

  const years = Math.floor(months / MONTHS_IN_YEAR)
  const restMonths = months % MONTHS_IN_YEAR
  const parts: string[] = []

  if (years > 0) parts.push(`${years} ${YEAR_FORMS[yearPluralRules.select(years)] ?? 'лет'}`)
  if (restMonths > 0) parts.push(`${restMonths} мес.`)

  return parts.join(' ')
}

export function formatDate(months: number, short = false): string {
  const now = new Date()
  const date = new Date(now.getFullYear(), now.getMonth() + months, 1)
  const formatter = short ? shortDateFormatter : longDateFormatter
  const label = formatter.format(date).replace(' г.', '')

  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function getGoalTitle(plan: Plan): string {
  return plan.goal === 'custom' ? plan.customGoalTitle : GOAL_MAP[plan.goal].label
}

export function getColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}
