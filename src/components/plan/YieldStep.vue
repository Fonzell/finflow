<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { storeToRefs } from 'pinia'
import RadioCards from '@/components/ui/RadioCards.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import Slider from '@/components/ui/Slider.vue'
import { useSavingsPlanStore } from '@/store.ts'
import { RATE_RANGE, YIELD_OPTIONS, YIELD_RATES, type YieldStrategy } from '@/constants.ts'
import { formatMoney, getGoalTitle } from '@/utils/format'
import ErrorText from '@/components/ui/ErrorText.vue'
import { calculateMonthsToGoal, findYieldStrategy, MAX_MONTHS } from '@/utils/calculations'

defineExpose({ validate })

const { plan } = storeToRefs(useSavingsPlanStore())
const rateInputRef = useTemplateRef('rateInput')
const showErrors = ref(false)

const yieldOptions = computed(() =>
  YIELD_OPTIONS.map((option) => {
    const rate = YIELD_RATES[plan.value.currency][option.value]
    const hint = rate !== null ? `${rate}%` : undefined
    return { ...option, hint }
  }),
)

const rateInput = computed({
  get: () => (plan.value.annualRate === null ? '' : String(plan.value.annualRate)),
  set: (value: string) => {
    const parsed = value === '' ? null : Number(value)
    plan.value.annualRate = Number.isNaN(parsed) ? null : parsed
    plan.value.yieldStrategy = findYieldStrategy(plan.value.currency, plan.value.annualRate)
  },
})

function onStrategyChange(strategy: YieldStrategy) {
  if (strategy === 'custom') return rateInputRef.value?.focus()
  plan.value.annualRate = YIELD_RATES[plan.value.currency][strategy]
}

const rateSlider = computed({
  get: () => plan.value.annualRate ?? 0,
  set: (rate: number) => {
    plan.value.annualRate = rate
    plan.value.yieldStrategy = findYieldStrategy(plan.value.currency, rate)
  },
})

const rateErrorMessage = computed(() => {
  if (plan.value.annualRate === null) return ''
  if (plan.value.annualRate < RATE_RANGE.min) return 'Доходность не может быть отрицательной'
  if (plan.value.annualRate > RATE_RANGE.max)
    return `Доходность не должна превышать ${RATE_RANGE.max}%`

  if (showErrors.value && calculateMonthsToGoal(plan.value) >= MAX_MONTHS)
    return 'Срок превышает 100 лет — увеличьте взнос или доходность'

  return ''
})

const isRateInvalid = computed(
  () => Boolean(rateErrorMessage.value) || (showErrors.value && plan.value.annualRate === null),
)

function validate(): boolean {
  showErrors.value = true

  if (isRateInvalid.value) {
    rateInputRef.value?.focus()
    return false
  }

  return true
}
</script>

<template>
  <RadioCards
    v-model="plan.yieldStrategy"
    :options="yieldOptions"
    aria-label="Стратегия доходности"
    @update:model-value="onStrategyChange"
  />

  <div>
    <label for="annual-rate">Ожидаемая доходность (% годовых)</label>
    <div class="rate-group">
      <div class="rate-input">
        <BaseInput
          id="annual-rate"
          ref="rateInput"
          v-model="rateInput"
          type="number"
          inputmode="decimal"
          v-bind="RATE_RANGE"
          step="any"
          :invalid="isRateInvalid"
        />
        <span class="suffix" aria-hidden="true">%</span>
      </div>

      <Slider v-model="rateSlider" v-bind="RATE_RANGE" aria-label="Ожидаемая доходность" />
      <ErrorText :message="rateErrorMessage" />
    </div>
  </div>

  <section aria-labelledby="summary-title">
    <h2 id="summary-title">Итоговые параметры плана</h2>
    <dl class="summary">
      <div>
        <dt>Цель</dt>
        <dd>{{ getGoalTitle(plan) }}</dd>
      </div>
      <div>
        <dt>Целевая сумма</dt>
        <dd>{{ formatMoney(plan.targetAmount, plan.currency) }}</dd>
      </div>
      <div>
        <dt>Стартовый капитал</dt>
        <dd>{{ formatMoney(plan.initialAmount, plan.currency) }}</dd>
      </div>
      <div>
        <dt>Ежемесячный взнос</dt>
        <dd>{{ formatMoney(plan.monthlyContribution, plan.currency) }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
label,
h2 {
  display: block;
  margin-bottom: 8px;
  color: var(--color-text-secondary);
  font-size: var(--text-s);
  font-weight: 500;
}

.rate-input {
  position: relative;
  margin-bottom: 12px;
}

.rate-input input {
  padding-right: 36px;
}

.suffix {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-secondary);
  pointer-events: none;
}

.summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  font-size: var(--text-xs);
}

.summary > * {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

dt {
  color: var(--color-text-secondary);
}

dd {
  color: var(--color-text-primary);
  font-weight: 500;
}
</style>
