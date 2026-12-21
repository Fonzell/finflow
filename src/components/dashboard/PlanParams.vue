<script setup lang="ts">
import { computed } from 'vue'
import { CalendarPlus, Percent, Target, Wallet, type LucideIcon } from '@lucide/vue'
import type { SavedPlan } from '@/store.ts'
import { formatMoney } from '@/utils/format'

interface ParamRow {
  label: string
  value: string
  icon: LucideIcon
}

const { plan } = defineProps<{ plan: SavedPlan }>()

const rows = computed<ParamRow[]>(() => [
  {
    label: 'Целевая сумма',
    value: formatMoney(plan.targetAmount, plan.currency),
    icon: Target,
  },
  {
    label: 'Стартовый капитал',
    value: formatMoney(plan.initialAmount, plan.currency),
    icon: Wallet,
  },
  {
    label: 'Ежемесячный взнос',
    value: formatMoney(plan.monthlyContribution, plan.currency),
    icon: CalendarPlus,
  },
  {
    label: 'Доходность',
    value: `${plan.annualRate}% годовых`,
    icon: Percent,
  },
])
</script>

<template>
  <section aria-labelledby="plan-params-title">
    <div>
      <h2 id="plan-params-title" class="title">Параметры плана</h2>
      <p class="subtitle">Исходные условия расчёта</p>
    </div>

    <div class="list-head" aria-hidden="true">
      <span>Параметр</span>
      <span>Значение</span>
    </div>

    <dl>
      <div v-for="row in rows" :key="row.label" class="row">
        <dt>
          <component :is="row.icon" :size="16" class="icon" aria-hidden="true" />
          <span>{{ row.label }}</span>
        </dt>
        <dd>{{ row.value }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
section {
  padding: 16px 16px 24px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-surface);
}

.title {
  font-size: var(--text-l);
  font-weight: 600;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  margin-block: 4px 16px;
}

.list-head,
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.list-head {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
}

.row {
  gap: 12px;
  padding-block: 14px;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-s);
}

.row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

dt {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text-secondary);
}

.icon {
  color: var(--color-text-primary);
  flex-shrink: 0;
}

dd {
  color: var(--color-text-primary);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
</style>
