<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { RotateCcw, Target } from '@lucide/vue'
import PlanChips from '@/components/dashboard/PlanChips.vue'
import { useSavingsPlanStore, type SavedPlan } from '@/store.ts'
import EmptyState from '@/components/ui/EmptyState.vue'
import MetricCards from '@/components/dashboard/MetricCards.vue'
import GrowthChart from '@/components/dashboard/GrowthChart.vue'
import DonutChart from '@/components/dashboard/DonutChart.vue'
import PlanParams from '@/components/dashboard/PlanParams.vue'
import PlanSimulator from '@/components/dashboard/PlanSimulator.vue'

definePage({ meta: { title: 'Обзор накоплений' } })

const store = useSavingsPlanStore()
const { plans } = storeToRefs(store)
const { removePlan, restoreDefaultPlans } = store

const selectedPlanId = ref(plans.value[0]?.id ?? '')

const activePlan = computed(() => plans.value.find((item) => item.id === selectedPlanId.value))

const simulatedPlan = ref<SavedPlan>()

watch(activePlan, (plan) => (simulatedPlan.value = plan ? { ...plan } : undefined), {
  immediate: true,
})

function handlePlanRemove(id: string) {
  removePlan(id)
  if (selectedPlanId.value === id) selectedPlanId.value = plans.value[0]?.id ?? ''
}

function handleRestoreDefaults() {
  restoreDefaultPlans()
  selectedPlanId.value = plans.value[0]?.id ?? ''
}
</script>

<template>
  <div v-if="simulatedPlan && activePlan" class="dashboard">
    <h1 class="sr-only">Обзор накоплений</h1>
    <PlanChips v-model="selectedPlanId" :plans @remove="handlePlanRemove" />
    <MetricCards :plan="simulatedPlan" />
    <GrowthChart :plan="simulatedPlan" />
    <div class="details">
      <DonutChart :plan="simulatedPlan" />
      <PlanParams :plan="activePlan" />
      <PlanSimulator v-model="simulatedPlan" :plan="activePlan" />
    </div>
  </div>

  <EmptyState
    v-else
    :icon="Target"
    title="Пока нет финансовых планов"
    description="Создайте первую цель, чтобы увидеть прогноз накоплений и графики."
    action-label="Создать план"
    action-to="/plan"
  >
    <button type="button" class="btn-restore" @click="handleRestoreDefaults">
      <RotateCcw :size="16" aria-hidden="true" />
      <span>Загрузить примеры</span>
    </button>
  </EmptyState>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.dashboard {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.btn-restore {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-weight: 500;
  transition: background-color 150ms;
}

.btn-restore:hover {
  background-color: var(--color-btn-secondary-hover);
}

.btn-restore:active {
  background-color: var(--color-btn-secondary-active);
}

@media (max-width: 1100px) {
  .details {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .details > :nth-child(3) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 780px) {
  .details {
    grid-template-columns: 1fr;
  }

  .details > :nth-child(1) {
    padding-bottom: 40px;
  }
}
</style>
