<script setup lang="ts">
import { toRefs, useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import GoalPresets from '@/components/plan/GoalPresets.vue'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Select, { type SelectOption } from '@/components/ui/Select.vue'
import { usePlanStore, type Currency } from '@/store.ts'

// const currencies: SelectOption<Currency>[] = [
//   { value: 'RUB', label: '₽ RUB' },
//   { value: 'USD', label: '$ USD' },
//   { value: 'EUR', label: '€ EUR' },
// ]

const currencies = [
  { value: 'RUB', label: '₽ RUB' },
  { value: 'USD', label: '$ USD' },
  { value: 'EUR', label: '€ EUR' },
] as const satisfies SelectOption<Currency>[]

const { plan } = storeToRefs(usePlanStore())
const { goal, customGoalTitle, targetAmount, currency } = toRefs(plan.value)
const customTitleInput = useTemplateRef('custom-title-input')

watch(
  () => goal.value === 'custom',
  (isCustom) => isCustom && customTitleInput.value?.focus(),
  { flush: 'post' },
)
</script>

<template>
  <GoalPresets v-model="goal" />

  <div v-if="goal === 'custom'">
    <label for="goal-title">Название цели</label>
    <input id="goal-title" ref="custom-title-input" v-model="customGoalTitle" type="text" />
  </div>

  <div>
    <label for="goal-amount">Целевая сумма</label>
    <div class="amount-row">
      <MoneyInput id="goal-amount" v-model="targetAmount" placeholder="100 000" />
      <Select v-model="currency" :options="currencies" aria-label="Валюта" />
    </div>
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-secondary);
  font-size: 14px;
}

.amount-row {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 10px;
}

input {
  width: 100%;
  padding: 12px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
  transition: border-color 150ms;
  outline: none;
}

input:focus-visible {
  border-color: var(--color-primary);
}
</style>
