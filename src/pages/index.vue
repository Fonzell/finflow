<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Target } from '@lucide/vue'
import PlanChips from '@/components/dashboard/PlanChips.vue'
import { useSavingsPlanStore } from '@/store.ts'
import EmptyState from '@/components/ui/EmptyState.vue'

const store = useSavingsPlanStore()
const { plans } = storeToRefs(store)
const { removePlan } = store

const selectedPlanId = ref(plans.value[0]?.id ?? '')

function handleRemove(id: string) {
  removePlan(id)
  if (selectedPlanId.value === id) selectedPlanId.value = plans.value[0]?.id ?? ''
}
</script>

<template>
  <div v-if="plans.length" class="dashboard">
    <PlanChips v-model="selectedPlanId" :plans @remove="handleRemove" />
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
