<script setup lang="ts">
import { X } from '@lucide/vue'
import type { SavedPlan } from '@/store.ts'
import { GOAL_MAP } from '@/constants.ts'
import { formatMoney, getGoalTitle } from '@/utils/format'
import { onMounted, useTemplateRef } from 'vue'

const { plans } = defineProps<{ plans: SavedPlan[] }>()

const emit = defineEmits<{ remove: [id: string] }>()

const selectedId = defineModel<string | undefined>({ required: true })

const chipRefs = useTemplateRef<HTMLElement[]>('chips')

function onWheel(event: WheelEvent) {
  const container = event.currentTarget as HTMLElement
  if (container.scrollWidth <= container.clientWidth) return

  event.preventDefault()
  container.scrollLeft += event.deltaY
}

function selectPlan(id: string) {
  selectedId.value = id
  scrollToChip(id)
}

function scrollToChip(id: string | undefined, behavior: ScrollBehavior = 'smooth') {
  const index = plans.findIndex((plan) => plan.id === id)
  chipRefs.value?.[index]?.scrollIntoView({ behavior, block: 'nearest', inline: 'center' })
}

onMounted(() => scrollToChip(selectedId.value, 'instant'))
</script>

<template>
  <div class="chips" role="region" aria-label="Сохранённые планы" @wheel="onWheel">
    <div
      v-for="item in plans"
      :key="item.id"
      ref="chips"
      class="chip"
      :class="{ active: item.id === selectedId }"
    >
      <button
        type="button"
        class="btn-action"
        :aria-pressed="item.id === selectedId"
        @click="selectPlan(item.id)"
      >
        <component :is="GOAL_MAP[item.goal].icon" :size="15" class="icon" aria-hidden="true" />
        <span class="title">{{ getGoalTitle(item) }}</span>
        <span class="amount">{{ formatMoney(item.targetAmount, item.currency) }}</span>
      </button>

      <button
        type="button"
        class="btn-remove"
        :aria-label="`Удалить план ${getGoalTitle(item)}`"
        @click="emit('remove', item.id)"
      >
        <X :size="14" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.chips {
  display: flex;
  gap: 8px;
  max-width: 100%;
  margin-inline: auto;
  padding: 4px;
  overflow-x: auto;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}

.chips:hover {
  scrollbar-color: var(--color-border) transparent;
}

.chip {
  display: flex;
  align-items: center;
  border-radius: 9999px;
  transition:
    background-color 150ms,
    color 150ms;
}

.chip:hover,
.chip.active {
  background-color: var(--color-chip-active);
}

.chip:hover .title,
.chip.active .title {
  color: var(--color-text-primary);
}

.btn-action,
.btn-remove {
  background-color: transparent;
}

.btn-action {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px 8px 14px;
  border-radius: 9999px;
  font-size: var(--text-s);
}

:is(.title, .amount, .btn-remove) {
  color: var(--color-text-secondary);
}

.icon {
  color: var(--color-text-primary);
  flex-shrink: 0;
}

.title {
  font-weight: 500;
}

.amount {
  font-size: var(--text-xs);
}

.btn-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-right: 10px;
  border-radius: 9999px;
  transition:
    background-color 150ms,
    color 150ms;
}

.btn-remove:hover {
  background-color: color-mix(in srgb, var(--color-error), var(--color-background) 20%);
  color: #ffffff;
}

@media (max-width: 600px) {
  .chips {
    scrollbar-width: none;
  }
}
</style>
