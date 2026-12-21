<script setup lang="ts">
import type { LucideIcon } from '@lucide/vue'
import { ArrowRight } from '@lucide/vue'

defineProps<{
  icon: LucideIcon
  title: string
  description: string
  actionLabel: string
  actionTo: string
}>()
</script>

<template>
  <section>
    <div class="icon">
      <component :is="icon" :size="30" aria-hidden="true" />
    </div>

    <h1>{{ title }}</h1>
    <p>{{ description }}</p>

    <div class="actions">
      <RouterLink :to="actionTo">
        <span>{{ actionLabel }}</span>
        <ArrowRight :size="16" aria-hidden="true" />
      </RouterLink>

      <slot />
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin: auto;
}

.actions {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.icon {
  padding: 14px;
  border-radius: 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-accent);
}

h1 {
  margin-block: 10px 5px;
}

p {
  color: var(--color-text-secondary);
}

a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid transparent;
  border-radius: 8px;
  background-color: var(--color-primary);
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 150ms;
}

a:hover {
  background-color: var(--color-btn-primary-hover);
}

a:active {
  background-color: var(--color-btn-primary-active);
}
</style>
