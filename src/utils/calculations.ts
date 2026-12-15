import { YIELD_OPTIONS, YIELD_RATES, type Currency, type YieldStrategy } from '@/constants.ts'
import type { Plan, SavedPlan } from '@/store.ts'
import { formatDuration, formatDate } from '@/utils/format.ts'

const MONTHS_IN_YEAR = 12
const PERCENT_DIVISOR = 100

interface GrowthPoint {
  label: string
  contributed: number
  profit: number
  total: number
}

interface CapitalStructure {
  label: string
  value: number
}

interface PlanSummary {
  duration: string
  targetDate: string
  totalContributed: number
  contributedShare: string
  totalProfit: number
  avgMonthlyProfit: number
  surplus: number
  finalBalance: number
  points: GrowthPoint[]
  capitalStructure: CapitalStructure[]
}

export function findYieldStrategy(currency: Currency, rate: number | null): YieldStrategy {
  const rates = YIELD_RATES[currency]
  const matched = YIELD_OPTIONS.find((option) => rates[option.value] === rate)
  return matched ? matched.value : 'custom'
}

export function calculateMonthsToGoal(plan: Plan): number {
  const target = plan.targetAmount ?? 0
  const initial = plan.initialAmount ?? 0
  const contribution = plan.monthlyContribution ?? 0
  const rate = plan.annualRate ?? 0

  if (initial >= target || !contribution) return 0

  const monthlyRate = rate / 100 / 12
  let balance = initial
  let months = 0

  while (balance < target) {
    balance = balance * (1 + monthlyRate) + contribution
    months++
  }

  return months
}

function getStepMonths(totalMonths: number): number {
  if (totalMonths <= 18) return 1
  if (totalMonths <= 36) return 3
  if (totalMonths <= 72) return 6
  return MONTHS_IN_YEAR
}

function buildGrowthPoints(plan: SavedPlan, months: number): GrowthPoint[] {
  const initial = Math.round(plan.initialAmount)
  const monthlyRate = plan.annualRate / PERCENT_DIVISOR / MONTHS_IN_YEAR
  const step = getStepMonths(months)
  const points: GrowthPoint[] = []

  let balance = initial
  let contributed = initial

  for (let month = 0; month <= months; month++) {
    if (month > 0) {
      balance = balance * (1 + monthlyRate) + plan.monthlyContribution
      contributed += plan.monthlyContribution
    }

    if (month % step === 0 || month === months) {
      const total = Math.round(balance)
      const roundedContributed = Math.round(contributed)

      points.push({
        label: formatDate(month, true),
        contributed: roundedContributed,
        profit: Math.max(0, total - roundedContributed),
        total,
      })
    }
  }

  return points
}

export function calculatePlan(plan: SavedPlan): PlanSummary {
  const initial = Math.round(plan.initialAmount)
  const months = calculateMonthsToGoal(plan)

  const points = buildGrowthPoints(plan, months)
  const last = points.at(-1)!

  const finalBalance = last.total
  const totalContributed = last.contributed
  const totalProfit = last.profit

  const regularContributions = totalContributed - initial

  return {
    duration: formatDuration(months),
    targetDate: formatDate(months),
    totalContributed,
    contributedShare: ((totalContributed / finalBalance) * 100).toFixed(1),
    totalProfit,
    avgMonthlyProfit: Math.round(totalProfit / months),
    surplus: Math.max(0, finalBalance - plan.targetAmount),
    finalBalance,
    points,
    capitalStructure: [
      { label: 'Ежемесячные взносы', value: regularContributions },
      { label: 'Стартовый капитал', value: initial },
      { label: 'Доход от процентов', value: totalProfit },
    ],
  }
}
