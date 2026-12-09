import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import type { Currency, Goal, YieldStrategy } from '@/constants.ts'

export interface SavingsPlan {
  goal: Goal
  customGoalTitle: string
  targetAmount: number | null
  currency: Currency

  initialAmount: number | null
  monthlyContribution: number | null

  yieldStrategy: YieldStrategy
  annualRate: number | null
}

export const useSavingsPlanStore = defineStore('savings-plan', () => {
  const plan = useStorage<SavingsPlan>('savings-plan', {
    goal: 'savings',
    customGoalTitle: '',
    targetAmount: null,
    currency: 'RUB',

    initialAmount: null,
    monthlyContribution: null,

    yieldStrategy: 'none',
    annualRate: 0,
  })

  if (plan.value.targetAmount === 0) {
    plan.value.targetAmount = null
  }

  if (plan.value.monthlyContribution === 0) {
    plan.value.monthlyContribution = null
  }

  return {
    plan,
  }
})
