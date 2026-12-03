<script setup lang="ts">
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import { Shield, CarFront, House, Plane, GraduationCap, Plus, type LucideIcon } from '@lucide/vue'

const goal = defineModel<string>({ required: true })

interface PresetItem {
  value: string
  label: string
  icon: LucideIcon
}

const presets = [
  { value: 'savings', label: 'Сбережения', icon: Shield },
  { value: 'car', label: 'Автомобиль', icon: CarFront },
  { value: 'housing', label: 'Жильё', icon: House },
  { value: 'travel', label: 'Путешествие', icon: Plane },
  { value: 'education', label: 'Образование', icon: GraduationCap },
  { value: 'custom', label: 'Своя цель', icon: Plus },
] as const satisfies PresetItem[]

export type GoalPreset = (typeof presets)[number]['value']
</script>

<template>
  <RadioGroupRoot v-model="goal" class="cards" aria-label="Финансовая цель">
    <RadioGroupItem
      v-for="preset in presets"
      :key="preset.value"
      :value="preset.value"
      class="card"
    >
      <component :is="preset.icon" :size="20" />
      <span>{{ preset.label }}</span>
    </RadioGroupItem>
  </RadioGroupRoot>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  transition:
    border-color 150ms,
    background-color 150ms;
}

.card:hover {
  border-color: var(--color-primary);
}

.card[data-state='checked'] {
  border-color: var(--color-primary);
  background-color: var(--color-primary-subtle);
}

@media (max-width: 480px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
