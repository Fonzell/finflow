import { Shield, CarFront, House, Plane, GraduationCap, Flag } from '@lucide/vue'
import { Wallet, ShieldCheck, TrendingUp, SlidersHorizontal } from '@lucide/vue'
import type { RadioCardOption } from '@/components/ui/RadioCards.vue'
import type { SelectOption } from '@/components/ui/Select.vue'

export const CURRENCY_SYMBOLS = { RUB: '₽', USD: '$', EUR: '€' } as const

export type Currency = keyof typeof CURRENCY_SYMBOLS

export const CURRENCY_OPTIONS = [
  { value: 'RUB', label: `${CURRENCY_SYMBOLS.RUB} RUB` },
  { value: 'USD', label: `${CURRENCY_SYMBOLS.USD} USD` },
  { value: 'EUR', label: `${CURRENCY_SYMBOLS.EUR} EUR` },
] as const satisfies SelectOption<Currency>[]

export const GOAL_OPTIONS = [
  { value: 'savings', label: 'Сбережения', icon: Shield },
  { value: 'car', label: 'Автомобиль', icon: CarFront },
  { value: 'housing', label: 'Жильё', icon: House },
  { value: 'travel', label: 'Путешествие', icon: Plane },
  { value: 'education', label: 'Образование', icon: GraduationCap },
  { value: 'custom', label: 'Своя цель', icon: Flag },
] as const satisfies RadioCardOption[]

type GoalOption = (typeof GOAL_OPTIONS)[number]
export type Goal = GoalOption['value']

export const GOAL_MAP = Object.fromEntries(
  GOAL_OPTIONS.map((object) => [object.value, object]),
) as Record<Goal, GoalOption>

export const YIELD_OPTIONS = [
  { value: 'none', label: 'Без дохода', icon: Wallet },
  { value: 'conservative', label: 'Консервативная', icon: ShieldCheck },
  { value: 'optimal', label: 'Оптимальная', icon: TrendingUp },
  { value: 'custom', label: 'Своя ставка', icon: SlidersHorizontal },
] as const satisfies RadioCardOption[]

export type YieldStrategy = (typeof YIELD_OPTIONS)[number]['value']

export const YIELD_RATES = {
  RUB: { none: 0, conservative: 8, optimal: 14, custom: null },
  USD: { none: 0, conservative: 3, optimal: 6, custom: null },
  EUR: { none: 0, conservative: 2, optimal: 5, custom: null },
} as const satisfies Record<Currency, Record<YieldStrategy, number | null>>

export const RATE_RANGE = { min: 0, max: 100, step: 1 }
