<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { storeToRefs } from 'pinia'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Slider from '@/components/ui/Slider.vue'
import ErrorText from '@/components/ui/ErrorText.vue'
import { useSavingsPlanStore } from '@/store.ts'
import { getContributionStep } from '@/utils/calculations'

defineExpose({ validate })

const { plan } = storeToRefs(useSavingsPlanStore())
const initialInputRef = useTemplateRef('initialInput')
const monthlyInputRef = useTemplateRef('monthlyInput')
const showErrors = ref(false)

const sliderConfig = computed(() => {
  const max = Math.max(100, Math.round((plan.value.targetAmount ?? 0) * 0.5))
  return { min: 0, max, step: getContributionStep(max) }
})

const monthlySliderValue = computed({
  get: () => plan.value.monthlyContribution ?? 0,
  set: (val: number) => {
    plan.value.monthlyContribution = val
  },
})

const isInitialExceedsTarget = computed(
  () => (plan.value.initialAmount ?? 0) >= (plan.value.targetAmount ?? 0),
)

const initialErrorMessage = computed(() =>
  isInitialExceedsTarget.value ? 'Сумма должна быть меньше целевой' : '',
)

const isMonthlyInvalid = computed(() => showErrors.value && !plan.value.monthlyContribution)

const monthlyErrorMessage = computed(() =>
  isMonthlyInvalid.value && plan.value.monthlyContribution === 0
    ? 'Сумма должна быть больше нуля'
    : '',
)

function validate(): boolean {
  showErrors.value = true

  if (isInitialExceedsTarget.value) {
    initialInputRef.value?.focus()
    return false
  }

  if (isMonthlyInvalid.value) {
    monthlyInputRef.value?.focus()
    return false
  }

  return true
}
</script>

<template>
  <div>
    <label for="initial-amount">
      Стартовый капитал <span class="optional">(необязательно)</span>
    </label>
    <MoneyInput
      id="initial-amount"
      ref="initialInput"
      v-model="plan.initialAmount"
      :currency="plan.currency"
      :invalid="isInitialExceedsTarget"
    />
    <ErrorText :message="initialErrorMessage" />
  </div>

  <div>
    <label for="monthly-contribution">Ежемесячный взнос</label>
    <MoneyInput
      id="monthly-contribution"
      ref="monthlyInput"
      v-model="plan.monthlyContribution"
      :currency="plan.currency"
      :invalid="isMonthlyInvalid"
    />
    <Slider
      class="slider"
      v-model="monthlySliderValue"
      v-bind="sliderConfig"
      aria-label="Ежемесячный взнос"
    />
    <ErrorText :message="monthlyErrorMessage" />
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

.optional {
  color: var(--color-text-secondary);
  font-weight: 400;
  opacity: 0.75;
}

.slider {
  margin-top: 12px;
}
</style>
