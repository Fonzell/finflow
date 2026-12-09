import {
  CURRENCY_SYMBOLS,
  YIELD_OPTIONS,
  YIELD_RATES,
  type Currency,
  type YieldStrategy,
} from '@/constants.ts'

export function formatMoney(value: number | null, currency: Currency): string {
  const formatted = (value ?? 0).toLocaleString('ru-RU')
  return `${formatted} ${CURRENCY_SYMBOLS[currency]}`
}

export function findYieldStrategy(currency: Currency, rate: number | null): YieldStrategy {
  const rates = YIELD_RATES[currency]
  const matched = YIELD_OPTIONS.find((option) => rates[option.value] === rate)
  return matched ? matched.value : 'custom'
}
