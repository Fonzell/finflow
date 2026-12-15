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
  targetAmount: number
  initialAmount: number
  monthlyContribution: number
  annualRate: number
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
}

const DEFAULT_PLANS: SavedPlan[] = [
  {
    id: crypto.randomUUID(),
    goal: 'savings',
    customGoalTitle: '',
    targetAmount: 300_000,
    currency: 'RUB',
    initialAmount: 50_000,
    monthlyContribution: 15_000,
    yieldStrategy: 'conservative',
    annualRate: 8,
  },
  {
    id: crypto.randomUUID(),
    goal: 'car',
    customGoalTitle: '',
    targetAmount: 1_500_000,
    currency: 'RUB',
    initialAmount: 300_000,
    monthlyContribution: 40_000,
    yieldStrategy: 'balanced',
    annualRate: 14,
  },
]

export const useSavingsPlanStore = defineStore('savings-plan', () => {
  const plan = useStorage<Plan>('savings-plan', DEFAULT_PLAN)
  const plans = useStorage<SavedPlan[]>('savings-plans', DEFAULT_PLANS)

  //Удалить
  plans.value = structuredClone(DEFAULT_PLANS)

  if (plan.value.targetAmount === 0) {
    plan.value.targetAmount = null
  }

  if (plan.value.monthlyContribution === 0) {
    plan.value.monthlyContribution = null
  }

  function savePlan() {
    plans.value.push({
      ...plan.value,
      id: crypto.randomUUID(),
      targetAmount: plan.value.targetAmount!,
      initialAmount: plan.value.initialAmount ?? 0,
      monthlyContribution: plan.value.monthlyContribution!,
      annualRate: plan.value.annualRate!,
    })
    plan.value = { ...DEFAULT_PLAN }
  }

  function removePlan(id: string) {
    plans.value = plans.value.filter((item) => item.id !== id)
  }

  return {
    plan,
    plans,
    savePlan,
    removePlan,
  }
})
