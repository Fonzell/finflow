<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart } from 'frappe-charts'
import type { SavedPlan } from '@/store.ts'
import { calculatePlan } from '@/utils/calculations'
import { formatMoney } from '@/utils/format'

const MODES = [
  { value: 'bar', label: 'Столбцы' },
  { value: 'line', label: 'Линия' },
] as const

const props = defineProps<{ plan: SavedPlan }>()

const activeMode = ref<(typeof MODES)[number]['value']>('bar')
const chartRef = ref<HTMLElement>()
let chart: Chart | null = null

const points = computed(() => calculatePlan(props.plan).points)

const chartMinWidth = computed(() =>
  points.value.length > 9 ? `${points.value.length * 54}px` : '100%',
)

function getColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function renderChart() {
  if (!chartRef.value) return

  chart?.destroy()
  chartRef.value.innerHTML = ''

  chart = new Chart(chartRef.value, {
    type: activeMode.value,
    height: 300,
    colors: [getColor('--color-primary'), getColor('--color-accent')],
    data: {
      labels: points.value.map((point) => point.label),
      datasets: [
        { name: 'Собственные взносы', values: points.value.map((point) => point.contributed) },
        { name: 'Итоговый капитал', values: points.value.map((point) => point.total) },
      ],
      yMarkers: [{ label: 'Цель', value: props.plan.targetAmount, options: { labelPos: 'left' } }],
    },
    barOptions: { spaceRatio: 0.4 },
    lineOptions: { regionFill: 1, spline: 1 },
    axisOptions: {
      xAxisMode: 'tick',
      xIsSeries: 1,
      shortenYAxisNumbers: 1,
    },
    tooltipOptions: {
      formatTooltipY: (value: number) => formatMoney(value, props.plan.currency),
    },
  })
}

onMounted(renderChart)
watch([() => props.plan, activeMode], renderChart)
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <section aria-label="Динамика роста капитала">
    <div class="header">
      <div>
        <h2 class="title">Рост капитала</h2>
        <p class="subtitle">Собственные взносы и итоговый капитал с учётом процентов</p>
      </div>

      <div class="tabs" role="group" aria-label="Тип графика">
        <button
          v-for="mode in MODES"
          :key="mode.value"
          type="button"
          class="tab"
          :class="{ active: activeMode === mode.value }"
          :aria-pressed="activeMode === mode.value"
          @click="activeMode = mode.value"
        >
          {{ mode.label }}
        </button>
      </div>
    </div>

    <div class="chart-container">
      <div ref="chartRef" class="canvas" :style="{ minWidth: chartMinWidth }" />
    </div>
  </section>
</template>

<style scoped>
section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-surface);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.title {
  font-size: var(--text-l);
  font-weight: 600;
  margin-bottom: 4px;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
}

.tabs {
  display: flex;
  padding: 3px;
  border-radius: 10px;
  background-color: var(--color-surface-elevated);
}

.tab {
  padding: 6px 12px;
  border-radius: 8px;
  background-color: transparent;
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-weight: 500;
  outline: none;
  transition:
    background-color 150ms,
    color 150ms;
}

.tab.active {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
}

.chart-container {
  overflow-x: auto;
  margin: -14px;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border) transparent;
}

@media (max-width: 540px) {
  .chart-container {
    scrollbar-width: none;
  }
}
</style>
