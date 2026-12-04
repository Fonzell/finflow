<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import GoalPresets from '@/components/plan/GoalPresets.vue'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Select, { type SelectOption } from '@/components/ui/Select.vue'
import { useSavingsPlanStore, type Currency } from '@/store.ts'
import BaseInput from '@/components/ui/BaseInput.vue'

defineExpose({ validate })

const currencies = [
  { value: 'RUB', label: '₽ RUB' },
  { value: 'USD', label: '$ USD' },
  { value: 'EUR', label: '€ EUR' },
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
  <GoalPresets v-model="plan.goal" />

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
        placeholder="100 000"
        :invalid="isAmountInvalid"
      />
      <Select v-model="plan.currency" :options="currencies" aria-label="Валюта" />
    </div>
    <p v-if="amountErrorMessage" class="error-text">{{ amountErrorMessage }}</p>
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
}

.amount-row {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 10px;
}

.error-text {
  margin-top: 6px;
  color: var(--color-error);
  font-size: 0.8125rem;
  font-weight: 500;
}
</style>
