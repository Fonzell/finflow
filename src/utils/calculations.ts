import { YIELD_OPTIONS, YIELD_RATES, type Currency, type YieldStrategy } from '@/constants.ts'
import type { Plan, SavedPlan } from '@/store.ts'
import { formatDuration, formatDate } from '@/utils/format.ts'

const MONTHS_IN_YEAR = 12
const PERCENT_DIVISOR = 100
const MIN_CONTRIBUTION_STEP = 10
const MAX_CONTRIBUTION_STEP = 100_000
const MAX_CHART_INTERVALS = 19

export const MAX_MONTHS = 1200

interface GrowthPoint {
  label: string
  contributed: number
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

  while (balance < target && months < MAX_MONTHS) {
    balance = balance * (1 + monthlyRate) + contribution
    months++
  }

  return months
}

function buildGrowthPoints(plan: SavedPlan, months: number): GrowthPoint[] {
  const initial = Math.round(plan.initialAmount)
  const monthlyRate = plan.annualRate / PERCENT_DIVISOR / MONTHS_IN_YEAR
  const intervals = Math.min(months, MAX_CHART_INTERVALS)
  const points: GrowthPoint[] = []

  let balance = initial
  let contributed = initial

  for (let month = 0; month <= months; month++) {
    if (month > 0) {
      balance = balance * (1 + monthlyRate) + plan.monthlyContribution
      contributed += plan.monthlyContribution
    }

    if (month === Math.round((points.length * months) / intervals)) {
      points.push({
        label: formatDate(month, true),
        contributed: Math.round(contributed),
        total: Math.round(balance),
      })
    }
  }

  return points
}

export function calculatePlan(plan: SavedPlan): PlanSummary {
  const initial = Math.round(plan.initialAmount)
  const months = calculateMonthsToGoal(plan)

  const points = buildGrowthPoints(plan, months)
  const lastPoint = points.at(-1)!

  const finalBalance = lastPoint.total
  const totalContributed = lastPoint.contributed
  const totalProfit = finalBalance - totalContributed

  const regularContributions = totalContributed - initial

  return {
    duration: formatDuration(months),
    targetDate: months >= MAX_MONTHS ? '—' : formatDate(months),
    totalContributed,
    contributedShare: ((totalContributed / finalBalance) * 100).toFixed(1),
    totalProfit,
    avgMonthlyProfit: Math.round(totalProfit / months),
    surplus: Math.max(0, finalBalance - plan.targetAmount),
    finalBalance,
    points,
    capitalStructure: [
      { label: 'Ежемесячные взносы', value: regularContributions },
      { label: 'Доход от процентов', value: totalProfit },
      { label: 'Стартовый капитал', value: initial },
    ],
  }
}

export function getContributionStep(max: number): number {
  const step = max / 100
  if (step <= MIN_CONTRIBUTION_STEP) return MIN_CONTRIBUTION_STEP

  const placeValue = 10 ** Math.floor(Math.log10(step))
  const roundedStep = step / placeValue <= 2 ? placeValue : placeValue * 5

  return Math.min(roundedStep, MAX_CONTRIBUTION_STEP)
}
