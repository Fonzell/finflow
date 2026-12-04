<script setup lang="ts">
import { useTemplateRef } from 'vue'

defineProps<{
  invalid?: boolean
}>()

defineExpose({
  focus: () => inputRef.value?.focus(),
})

const model = defineModel<string>({ default: '' })
const inputRef = useTemplateRef('input')
</script>

<template>
  <input ref="input" v-model="model" :class="{ invalid }" :aria-invalid="invalid" />
</template>

<style scoped>
input {
  width: 100%;
  padding: 12px;
  border: 2px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
  transition: border-color 150ms;
  outline: none;
}

input:focus-visible {
  border-color: var(--color-primary);
}

input.invalid {
  border-color: var(--color-error);
}
</style>
