<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Target } from '@lucide/vue'
import PlanChips from '@/components/dashboard/PlanChips.vue'
import { useSavingsPlanStore } from '@/store.ts'
import EmptyState from '@/components/ui/EmptyState.vue'
import MetricCards from '@/components/dashboard/MetricCards.vue'
import GrowthChart from '@/components/dashboard/GrowthChart.vue'
import DonutChart from '@/components/dashboard/DonutChart.vue'

const store = useSavingsPlanStore()
const { plans } = storeToRefs(store)
const { removePlan } = store

const selectedPlanId = ref(plans.value[0]?.id ?? '')

const activePlan = computed(() => plans.value.find((item) => item.id === selectedPlanId.value))

function handleRemove(id: string) {
  removePlan(id)
  if (selectedPlanId.value === id) selectedPlanId.value = plans.value[0]?.id ?? ''
}
</script>

<template>
  <div v-if="activePlan" class="dashboard">
    <h1 class="sr-only">Обзор накоплений</h1>
    <PlanChips v-model="selectedPlanId" :plans @remove="handleRemove" />
    <MetricCards :plan="activePlan" />
    <GrowthChart :plan="activePlan" />
    <div class="details">
      <DonutChart :plan="activePlan" />
    </div>
  </div>

  <EmptyState
    v-else
    :icon="Target"
    title="Пока нет финансовых планов"
    description="Создайте первую цель, чтобы увидеть прогноз накоплений и графики."
    action-label="Создать план"
    action-to="/plan"
  />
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

@media (max-width: 1100px) {
  .details {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
