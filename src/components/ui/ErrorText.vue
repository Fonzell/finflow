<script setup lang="ts">
defineProps<{
  message?: string
}>()
</script>

<template>
  <div class="error-wrap" :class="{ visible: Boolean(message) }">
    <p class="error-text" role="alert">{{ message }}</p>
  </div>
</template>

<style scoped>
.error-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 150ms ease,
    opacity 150ms ease;
}

.error-wrap.visible {
  grid-template-rows: 1fr;
  opacity: 1;
}

.error-text {
  overflow: hidden;
  padding-top: 6px;
  color: var(--color-error);
  font-size: var(--text-xs);
  font-weight: 500;
  line-height: 1.3;
}
</style>
