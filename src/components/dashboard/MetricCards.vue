<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, PiggyBank, TrendingUp, Wallet, type LucideIcon } from '@lucide/vue'
import type { SavedPlan } from '@/store.ts'
import { calculatePlan } from '@/utils/calculations'
import { formatMoney } from '@/utils/format'

interface Metric {
  label: string
  badge: string
  value: string
  hint: string
  icon: LucideIcon
}

const { plan } = defineProps<{ plan: SavedPlan }>()

const metrics = computed<Metric[]>(() => {
  const data = calculatePlan(plan)

  let finalBadge = `+${formatMoney(data.surplus, plan.currency, true)}`
  if (!data.surplus) finalBadge = data.finalBalance >= plan.targetAmount ? '100%' : '—'

  return [
    {
      label: 'Срок цели',
      badge: data.targetDate,
      value: data.duration,
      hint: `При взносе ${formatMoney(plan.monthlyContribution, plan.currency, true)}/мес.`,
      icon: Calendar,
    },
    {
      label: 'Собственные взносы',
      badge: `${data.contributedShare}%`,
      value: formatMoney(data.totalContributed, plan.currency, true),
      hint: 'Стартовый капитал и пополнения',
      icon: PiggyBank,
    },
    {
      label: 'Доход',
      badge: `+${formatMoney(data.avgMonthlyProfit, plan.currency, true)}/мес.`,
      value: `+${formatMoney(data.totalProfit, plan.currency, true)}`,
      hint: 'Прирост к собственным взносам',
      icon: TrendingUp,
    },
    {
      label: 'Итоговый капитал',
      badge: finalBadge,
      value: formatMoney(data.finalBalance, plan.currency, true),
      hint: `Цель: ${formatMoney(plan.targetAmount, plan.currency, true)}`,
      icon: Wallet,
    },
  ]
})
</script>

<template>
  <div class="grid">
    <div v-for="metric in metrics" :key="metric.label" class="card">
      <div class="header">
        <div class="title">
          <component :is="metric.icon" :size="15" class="icon" aria-hidden="true" />
          <span class="label">{{ metric.label }}</span>
        </div>
        <span class="badge">{{ metric.badge }}</span>
      </div>
      <span class="value">{{ metric.value }}</span>
      <p class="hint">{{ metric.hint }}</p>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  align-items: start;
  column-gap: 12px;
  row-gap: 0;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-surface);
  font-variant-numeric: tabular-nums;
}

.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}

.title {
  display: flex;
  gap: 8px;
  line-height: 1.2;
  min-height: 2lh;
  color: var(--color-text-secondary);
}

.icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.label {
  font-size: var(--text-s);
}

.badge {
  padding: 2px 8px;
  border-radius: 6px;
  background-color: var(--color-surface-elevated);
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-weight: 600;
  white-space: nowrap;
}

.card:nth-child(n + 3) .badge {
  background-color: var(--color-success-subtle);
  color: var(--color-success);
}

.value {
  align-self: center;
  font-size: var(--text-xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 8px;
}

.hint {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
