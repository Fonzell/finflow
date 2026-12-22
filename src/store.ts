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

function createDefaultPlans(): SavedPlan[] {
  return [
    {
      id: crypto.randomUUID(),
      goal: 'housing',
      customGoalTitle: '',
      targetAmount: 15_000_000,
      currency: 'RUB',
      initialAmount: 1_500_000,
      monthlyContribution: 85_000,
      yieldStrategy: 'optimal',
      annualRate: 14,
    },
    {
      id: crypto.randomUUID(),
      goal: 'car',
      customGoalTitle: '',
      targetAmount: 25_000,
      currency: 'USD',
      initialAmount: 4_000,
      monthlyContribution: 350,
      yieldStrategy: 'none',
      annualRate: 0,
    },
    {
      id: crypto.randomUUID(),
      goal: 'travel',
      customGoalTitle: '',
      targetAmount: 5_500,
      currency: 'EUR',
      initialAmount: 800,
      monthlyContribution: 150,
      yieldStrategy: 'custom',
      annualRate: 6,
    },
    {
      id: crypto.randomUUID(),
      goal: 'savings',
      customGoalTitle: '',
      targetAmount: 500_000,
      currency: 'RUB',
      initialAmount: 100_000,
      monthlyContribution: 25_000,
      yieldStrategy: 'conservative',
      annualRate: 8,
    },
  ]
}

export const useSavingsPlanStore = defineStore('savings-plan', () => {
  const plan = useStorage<Plan>('savings-plan', DEFAULT_PLAN)
  const plans = useStorage<SavedPlan[]>('savings-plans', createDefaultPlans)
  const selectedPlanId = useStorage('selected-plan-id', plans.value[0]?.id)

  if (plan.value.targetAmount === 0) plan.value.targetAmount = null
  if (plan.value.monthlyContribution === 0) plan.value.monthlyContribution = null

  function savePlan() {
    const id = crypto.randomUUID()
    plans.value.push({
      ...plan.value,
      id,
      targetAmount: plan.value.targetAmount!,
      initialAmount: plan.value.initialAmount ?? 0,
      monthlyContribution: plan.value.monthlyContribution!,
      annualRate: plan.value.annualRate!,
    })
    selectedPlanId.value = id
    plan.value = { ...DEFAULT_PLAN }
  }

  function removePlan(id: string) {
    plans.value = plans.value.filter((item) => item.id !== id)
    if (selectedPlanId.value === id) selectedPlanId.value = plans.value[0]?.id
  }

  function restoreDefaultPlans() {
    plans.value = createDefaultPlans()
    selectedPlanId.value = plans.value[0]?.id
  }

  return {
    plan,
    plans,
    savePlan,
    removePlan,
    restoreDefaultPlans,
    selectedPlanId,
  }
})
