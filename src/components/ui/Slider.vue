<script setup lang="ts">
import { computed } from 'vue'
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'

export interface SliderProps {
  min?: number
  max?: number
  step?: number
}

const props = withDefaults(defineProps<SliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
})

const model = defineModel<number>({ required: true })

const sliderValue = computed({
  get: () => [Math.min(Math.max(model.value, props.min), props.max)],
  set: (val: number[]) => {
    model.value = val[0] ?? props.min
  },
})
</script>

<template>
  <SliderRoot v-model="sliderValue" :min="min" :max="max" :step="step" class="slider-root">
    <SliderTrack class="slider-track">
      <SliderRange class="slider-range" />
    </SliderTrack>
    <SliderThumb class="slider-thumb" />
  </SliderRoot>
</template>

<style scoped>
.slider-root {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 20px;
  touch-action: none;
  user-select: none;
  cursor: pointer;
}

.slider-track {
  position: relative;
  flex-grow: 1;
  height: 6px;
  border-radius: 9999px;
  background-color: var(--color-border);
  overflow: hidden;
}

.slider-range {
  position: absolute;
  height: 100%;
  background-color: var(--color-primary);
}

.slider-thumb {
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--color-surface);
  border: 2px solid var(--color-primary);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  transition:
    transform 150ms,
    border-color 150ms;
}

.slider-thumb:hover {
  transform: scale(1.1);
}

.slider-thumb:focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}
</style>
