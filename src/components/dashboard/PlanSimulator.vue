<script setup lang="ts">
import { computed } from 'vue'
import { RotateCcw } from '@lucide/vue'
import Slider from '@/components/ui/Slider.vue'
import type { SavedPlan } from '@/store.ts'
import { formatMoney } from '@/utils/format'
import { RATE_RANGE } from '@/constants'
import { getContributionStep } from '@/utils/calculations'

const { plan } = defineProps<{ plan: SavedPlan }>()
const simulatedPlan = defineModel<SavedPlan>({ required: true })

const contributionRange = computed(() => {
  const max = Math.max(100, plan.monthlyContribution * 5)
  const step = getContributionStep(max)
  return { min: step, max, step }
})

const contributionDelta = computed(
  () => simulatedPlan.value.monthlyContribution - plan.monthlyContribution,
)
const rateDelta = computed(() => simulatedPlan.value.annualRate - plan.annualRate)

const isModified = computed(() => contributionDelta.value !== 0 || rateDelta.value !== 0)

const signed = (value: number, text: string) => (value > 0 ? `+${text}` : text)

const reset = () => (simulatedPlan.value = { ...plan })
</script>

<template>
  <section aria-labelledby="plan-simulator-title">
    <div class="header">
      <div class="title-container">
        <h2 id="plan-simulator-title" class="title">Моделирование</h2>
        <button v-if="isModified" type="button" class="reset" @click="reset">
          <RotateCcw :size="14" aria-hidden="true" />
          <span>Сброс</span>
        </button>
      </div>
      <p class="subtitle">Проверьте, как изменится срок цели</p>
    </div>

    <div class="controls">
      <div class="control-head">
        <span class="label">Ежемесячный взнос</span>
        <div class="values">
          <span
            v-if="contributionDelta !== 0"
            class="delta"
            :class="{ positive: contributionDelta > 0 }"
          >
            {{ signed(contributionDelta, formatMoney(contributionDelta, plan.currency, true)) }}
          </span>
          <span class="value">{{
            formatMoney(simulatedPlan.monthlyContribution, plan.currency, true)
          }}</span>
        </div>
      </div>
      <Slider
        v-model="simulatedPlan.monthlyContribution"
        v-bind="contributionRange"
        aria-label="Ежемесячный взнос"
      />

      <div class="control-head">
        <span class="label">Доходность</span>
        <div class="values">
          <span v-if="rateDelta !== 0" class="delta" :class="{ positive: rateDelta > 0 }">
            {{ signed(rateDelta, `${rateDelta}%`) }}
          </span>
          <span class="value">{{ simulatedPlan.annualRate }}% годовых</span>
        </div>
      </div>
      <Slider
        v-model="simulatedPlan.annualRate"
        v-bind="RATE_RANGE"
        aria-label="Ожидаемая доходность"
      />
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 16px 16px 24px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-surface);
}

.title-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 30px;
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

.reset {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  background-color: var(--color-surface-elevated);
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-weight: 500;
  white-space: nowrap;
  transition:
    background-color 150ms,
    color 150ms;
}

.reset:hover {
  color: var(--color-text-primary);
}

.controls {
  border-top: 1px solid var(--color-border);
}

.control-head {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 8px;
  margin-top: 16px;
  font-size: var(--text-s);
}

.label {
  line-height: 1.2;
  min-height: 2lh;
  color: var(--color-text-secondary);
}

.values {
  display: flex;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}

.value {
  color: var(--color-text-primary);
  font-weight: 500;
}

.delta {
  padding: 1px 6px;
  border-radius: 6px;
  background-color: var(--color-error-subtle);
  color: var(--color-error);
  font-size: var(--text-xs);
  font-weight: 600;
}

.delta.positive {
  background-color: var(--color-success-subtle);
  color: var(--color-success);
}
</style>
