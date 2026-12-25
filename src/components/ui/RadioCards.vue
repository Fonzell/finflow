<script setup lang="ts" generic="Type extends string">
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import type { LucideIcon } from '@lucide/vue'

export interface RadioCardOption<Type extends string = string> {
  value: Type
  label: string
  icon: LucideIcon
  hint?: string
}

defineProps<{ options: readonly RadioCardOption<Type>[] }>()

const model = defineModel<Type>({ required: true })
</script>

<template>
  <RadioGroupRoot v-model="model" class="cards">
    <RadioGroupItem
      v-for="option in options"
      :key="option.value"
      :value="option.value"
      class="card"
    >
      <component :is="option.icon" :size="20" class="icon" aria-hidden="true" />
      <span class="label">{{ option.label }}</span>
      <span v-if="option.hint" class="hint">{{ option.hint }}</span>
    </RadioGroupItem>
  </RadioGroupRoot>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  text-align: left;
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

.icon {
  flex-shrink: 0;
}

.hint {
  margin-left: auto;
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-weight: 500;
  white-space: nowrap;
  align-self: end;
}

@media (max-width: 550px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
