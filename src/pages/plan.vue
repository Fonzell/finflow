<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, Sparkles } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { useSavingsPlanStore } from '@/store.ts'
import GoalStep from '@/components/plan/GoalStep.vue'
import ContributionsStep from '@/components/plan/ContributionsStep.vue'
import YieldStep from '@/components/plan/YieldStep.vue'
import { calculateMonthsToGoal } from '@/utils/calculations'
import { formatDuration } from '@/utils/format'

definePage({ meta: { title: 'Новый план' } })

const store = useSavingsPlanStore()
const { plan } = storeToRefs(store)
const { savePlan } = store

const router = useRouter()
const currentStep = ref(1)
const stepRef = useTemplateRef<{ validate?: () => boolean }>('stepRef')

const forecastText = computed(() => formatDuration(calculateMonthsToGoal(plan.value)))

const steps = [
  { title: 'Цель накопления', component: GoalStep },
  { title: 'Взносы', component: ContributionsStep },
  { title: 'Доходность', component: YieldStep },
]

function nextStep() {
  if (stepRef.value?.validate && !stepRef.value.validate()) return

  if (currentStep.value === 3) {
    savePlan()
    return router.push('/')
  }

  currentStep.value++
}

function prevStep() {
  currentStep.value--
}
</script>

<template>
  <form @submit.prevent="nextStep" novalidate>
    <header>
      <div class="progress">
        <span class="step-label">Шаг {{ currentStep }} из 3</span>
        <div class="steps" aria-hidden="true">
          <span
            v-for="step in 3"
            :key="step"
            class="bar"
            :class="{ active: step <= currentStep }"
          />
        </div>
      </div>

      <h1>{{ steps[currentStep - 1]?.title }}</h1>
    </header>

    <component :is="steps[currentStep - 1]?.component" ref="stepRef" />

    <div v-if="currentStep > 1" class="forecast" aria-live="polite">
      <Sparkles :size="16" class="forecast-icon" aria-hidden="true" />
      <span>Ориентировочный срок:</span>
      <strong>{{ forecastText }}</strong>
    </div>

    <footer>
      <button v-if="currentStep > 1" type="button" class="prev" @click="prevStep">
        <ArrowLeft :size="16" aria-hidden="true" />
        <span>Назад</span>
      </button>

      <button type="submit" class="next">
        <span>{{ currentStep === 3 ? 'Перейти к обзору' : 'Далее' }}</span>
        <ArrowRight :size="16" aria-hidden="true" />
      </button>
    </footer>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 520px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  padding: 28px;
  margin-inline: auto;
}

.progress {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.step-label {
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-accent);
}

.steps {
  display: flex;
  gap: 6px;
}

.bar {
  width: 24px;
  height: 4px;
  border-radius: 9999px;
  background-color: var(--color-border);
  transition: background-color 150ms;
}

.bar.active {
  background-color: var(--color-accent);
}

.forecast {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 12px;
  background-color: var(--color-surface-elevated);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.forecast-icon {
  color: var(--color-success);
  flex-shrink: 0;
}

.forecast strong {
  margin-left: auto;
  color: var(--color-text-primary);
  font-weight: 600;
}

footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

button {
  padding: 8px 16px;
  border-radius: 10px;
  font-size: var(--text-s);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background-color 150ms;
}

.prev {
  background-color: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}

.prev:hover {
  background-color: var(--color-btn-secondary-hover);
}

.prev:active {
  background-color: var(--color-btn-secondary-active);
}

.next {
  margin-left: auto;
  background-color: var(--color-accent);
  color: #ffffff;
  border: 1px solid var(--color-accent);
}

.next:hover {
  background-color: var(--color-btn-accent-hover);
}

.next:active {
  background-color: var(--color-btn-accent-active);
}

@media (max-width: 480px) {
  form {
    padding: 16px;
  }
}
</style>
