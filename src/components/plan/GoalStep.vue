<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import RadioCards from '@/components/ui/RadioCards.vue'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Select from '@/components/ui/Select.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import ErrorText from '@/components/ui/ErrorText.vue'
import { useSavingsPlanStore } from '@/store'
import { CURRENCY_OPTIONS, GOAL_OPTIONS, YIELD_RATES, type Currency } from '@/constants.ts'
import { findYieldStrategy } from '@/utils/calculations'

defineExpose({ validate })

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

  if (plan.value.goal === 'custom') {
    plan.value.customGoalTitle = plan.value.customGoalTitle.trim()
  }

  return true
}

watch(
  () => plan.value.goal === 'custom',
  (isCustom) => isCustom && customTitleInput.value?.focus(),
  { flush: 'post' },
)

function onCurrencyChange(currency: Currency) {
  if (plan.value.yieldStrategy !== 'custom')
    return (plan.value.annualRate = YIELD_RATES[currency][plan.value.yieldStrategy])
  plan.value.yieldStrategy = findYieldStrategy(currency, plan.value.annualRate)
}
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
      maxlength="40"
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
      <Select
        v-model="plan.currency"
        :options="CURRENCY_OPTIONS"
        aria-label="Валюта"
        @update:model-value="onCurrencyChange"
      />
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
