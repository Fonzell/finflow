import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import type { Currency, Goal, YieldStrategy } from '@/constants.ts'

export interface Plan {
  goal: Goal
  customGoalTitle: string
  targetAmount: number | null
  currency: Currency

  initialAmount: number | null
  monthlyContribution: number | null

  yieldStrategy: YieldStrategy
  annualRate: number | null
}

export interface SavedPlan extends Plan {
  id: string
}

const DEFAULT_PLAN: Plan = {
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
