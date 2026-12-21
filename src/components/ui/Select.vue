<script setup lang="ts" generic="Type extends string">
import { computed } from 'vue'
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import { Check, ChevronDown } from '@lucide/vue'

export interface SelectOption<Type extends string = string> {
  value: Type
  label: string
}

const { options, placeholder } = defineProps<{
  options: readonly SelectOption<Type>[]
  placeholder?: string
}>()

const model = defineModel<Type>({ required: true })

const selectedLabel = computed(() => options.find((option) => option.value === model.value)?.label)
</script>

<template>
  <SelectRoot v-model="model">
    <SelectTrigger class="trigger">
      <SelectValue>{{ selectedLabel ?? placeholder }}</SelectValue>
      <ChevronDown :size="16" class="chevron" />
    </SelectTrigger>

    <SelectPortal>
      <SelectContent class="select-content" position="popper" :side-offset="6">
        <SelectViewport class="select-viewport">
          <SelectItem
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            class="select-item"
          >
            <SelectItemText>{{ option.label }}</SelectItemText>
            <SelectItemIndicator class="select-indicator">
              <Check :size="15" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>

<style scoped>
.trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
  white-space: nowrap;
  transition: border-color 150ms;
  outline: none;
}

.trigger:hover,
.trigger:focus-visible,
.trigger[data-state='open'] {
  border-color: var(--color-primary);
}

.chevron {
  color: var(--color-text-secondary);
  flex-shrink: 0;
  transition: transform 150ms;
}

.trigger[data-state='open'] .chevron {
  transform: rotate(180deg);
}

:global(.select-content) {
  min-width: var(--reka-select-trigger-width);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 4px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  z-index: 50;
}

:global(.select-viewport) {
  max-height: min(260px, var(--reka-select-content-available-height));
  overflow-y: auto;
}

:global(.select-item + .select-item) {
  margin-top: 4px;
}

:global(.select-item) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  color: var(--color-text-primary);
  font-size: var(--text-s);
  cursor: pointer;
  outline: none;
  user-select: none;
}

:global(.select-item[data-highlighted]) {
  background-color: var(--color-surface-elevated);
}

:global(.select-item[data-state='checked']) {
  background-color: var(--color-primary-subtle);
  font-weight: 500;
}

:global(.select-indicator) {
  display: inline-flex;
  color: var(--color-primary);
}
</style>
