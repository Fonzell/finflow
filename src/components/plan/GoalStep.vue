<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import GoalPresets from '@/components/plan/GoalPresets.vue'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Select, { type SelectOption } from '@/components/ui/Select.vue'
import { useSavingsPlanStore, CURRENCY_SYMBOLS, type Currency } from '@/store.ts'
import BaseInput from '@/components/ui/BaseInput.vue'
import ErrorText from '@/components/ui/ErrorText.vue'

defineExpose({ validate })

const currencies = [
  { value: 'RUB', label: `${CURRENCY_SYMBOLS.RUB} RUB` },
  { value: 'USD', label: `${CURRENCY_SYMBOLS.USD} USD` },
  { value: 'EUR', label: `${CURRENCY_SYMBOLS.EUR} EUR` },
] as const satisfies SelectOption<Currency>[]

const { plan } = storeToRefs(useSavingsPlanStore())
const customTitleInput = useTemplateRef('customTitleInput')
const targetAmountInput = useTemplateRef('targetAmountInput')
const showErrors = ref(false)

const isCustomTitleInvalid = computed(
  () => showErrors.value && plan.value.goal === 'custom' && !plan.value.customGoalTitle.trim(),
)

const isAmountInvalid = computed(() => showErrors.value && !plan.value.targetAmount)

const amountErrorMessage = computed(() =>
  showErrors.value && plan.value.targetAmount === 0 ? 'Сумма должна быть больше нуля' : '',
)

function validate(): boolean {
  showErrors.value = true

  if (isCustomTitleInvalid.value) {
    customTitleInput.value?.focus()
    return false
  }

  if (isAmountInvalid.value) {
    targetAmountInput.value?.focus()
    return false
  }

  return true
}

watch(
  () => plan.value.goal === 'custom',
  (isCustom) => isCustom && customTitleInput.value?.focus(),
  { flush: 'post' },
)
</script>

<template>
  <RadioCards v-model="plan.goal" :options="GOAL_OPTIONS" aria-label="Финансовая цель" />

  <div v-if="plan.goal === 'custom'">
    <label for="goal-title">Название цели</label>
    <BaseInput
      id="goal-title"
      ref="customTitleInput"
      v-model="plan.customGoalTitle"
      :invalid="isCustomTitleInvalid"
    />
  </div>

  <div>
    <label for="goal-amount">Целевая сумма</label>
    <div class="amount-row">
      <MoneyInput
        id="goal-amount"
        ref="targetAmountInput"
        v-model="plan.targetAmount"
        :currency="plan.currency"
        :invalid="isAmountInvalid"
      />
      <Select v-model="plan.currency" :options="currencies" aria-label="Валюта" />
    </div>
    <ErrorText :message="amountErrorMessage" />
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-secondary);
  font-size: var(--text-s);
  font-weight: 500;
}

.amount-row {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 10px;
}
</style>
