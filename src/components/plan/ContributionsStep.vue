<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { storeToRefs } from 'pinia'
import MoneyInput from '@/components/ui/MoneyInput.vue'
import Slider from '@/components/ui/Slider.vue'
import ErrorText from '@/components/ui/ErrorText.vue'
import { useSavingsPlanStore } from '@/store.ts'

defineExpose({ validate })

const { plan } = storeToRefs(useSavingsPlanStore())
const initialInputRef = useTemplateRef('initialInputRef')
const monthlyInputRef = useTemplateRef('monthlyInputRef')
const showErrors = ref(false)

const sliderConfig = computed(() => {
  const max = Math.max(100, Math.round((plan.value.targetAmount ?? 0) * 0.5))
  const step = Math.max(1, Math.round(max / 100))

  return { min: 0, max, step }
})

const monthlySliderValue = computed({
  get: () => plan.value.monthlyContribution ?? 0,
  set: (val: number) => {
    plan.value.monthlyContribution = val
  },
})

const isInitialExceedsTarget = computed(
  () => showErrors.value && (plan.value.initialAmount ?? 0) > (plan.value.targetAmount ?? 0),
)

const initialErrorMessage = computed(() =>
  isInitialExceedsTarget.value ? 'Стартовый капитал превышает цель' : '',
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
      ref="initialInputRef"
      v-model="plan.initialAmount"
      :currency="plan.currency"
      :invalid="isInitialExceedsTarget"
    />
    <ErrorText :message="initialErrorMessage" />
  </div>

  <div>
    <label for="monthly-contribution">Ежемесячный взнос</label>
    <div class="monthly-group">
      <MoneyInput
        id="monthly-contribution"
        ref="monthlyInputRef"
        v-model="plan.monthlyContribution"
        :currency="plan.currency"
        :invalid="isMonthlyInvalid"
      />
      <Slider
        v-model="monthlySliderValue"
        :min="sliderConfig.min"
        :max="sliderConfig.max"
        :step="sliderConfig.step"
        aria-label="Ежемесячный взнос"
      />
    </div>
    <ErrorText :message="monthlyErrorMessage" />
  </div>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-secondary);
.step {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  border: 1px dashed var(--color-border);
  border-radius: 12px;
  font-weight: 500;
}

.optional {
  color: var(--color-text-secondary);
  font-weight: 400;
  opacity: 0.75;
}

.monthly-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
