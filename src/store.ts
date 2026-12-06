import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import type { GoalPreset } from '@/components/plan/GoalPresets.vue'

export const CURRENCY_SYMBOLS = {
  RUB: '₽',
  USD: '$',
  EUR: '€',
} as const

export type Currency = keyof typeof CURRENCY_SYMBOLS

export interface SavingsPlan {
  goal: GoalPreset
  customGoalTitle: string
  targetAmount: number | null
  currency: Currency
}

export const useSavingsPlanStore = defineStore('savings-plan', () => {
  const plan = useStorage<SavingsPlan>('savings-plan', {
    goal: 'savings',
    customGoalTitle: '',
    targetAmount: null,
    currency: 'RUB',
  })

  if (plan.value.targetAmount === 0) plan.value.targetAmount = null

  return {
    plan,
  }
})
