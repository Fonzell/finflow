<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Target } from '@lucide/vue'
import PlanChips from '@/components/dashboard/PlanChips.vue'
import { useSavingsPlanStore } from '@/store.ts'
import EmptyState from '@/components/ui/EmptyState.vue'
import MetricCards from '@/components/dashboard/MetricCards.vue'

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
    <PlanChips v-model="selectedPlanId" :plans @remove="handleRemove" />
    <MetricCards :plan="activePlan" />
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
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
