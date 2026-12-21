<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart } from 'frappe-charts'
import type { SavedPlan } from '@/store.ts'
import { calculatePlan } from '@/utils/calculations'
import { formatMoney, getColor } from '@/utils/format'
import { watchThrottled } from '@vueuse/core'

const MODES = [
  { value: 'bar', label: 'Столбцы' },
  { value: 'line', label: 'Линия' },
] as const

const CHART_COLORS = ['--color-primary', '--color-accent'] as const

const { plan } = defineProps<{ plan: SavedPlan }>()

const activeMode = ref<(typeof MODES)[number]['value']>('bar')
const chartRef = ref<HTMLElement>()
let chart: Chart | null = null

const points = computed(() => calculatePlan(plan).points)

const chartData = computed(() => ({
  labels: points.value.map((point) => point.label),
  datasets: [
    { name: 'Собственные взносы', values: points.value.map((point) => point.contributed) },
    { name: 'Итоговый капитал', values: points.value.map((point) => point.total) },
  ],
  yMarkers: [{ label: 'Цель', value: plan.targetAmount, options: { labelPos: 'left' } }],
}))

function renderChart() {
  if (!chartRef.value) return

  chart?.destroy()
  chartRef.value.innerHTML = ''

  chart = new Chart(chartRef.value, {
    type: activeMode.value,
    disableEntryAnimation: true,
    height: 300,
    colors: CHART_COLORS.map(getColor),
    data: chartData.value,
    barOptions: { spaceRatio: 0.35 },
    lineOptions: { regionFill: 1, spline: 1 },
    axisOptions: {
      xAxisMode: 'tick',
      xIsSeries: true,
      shortenYAxisNumbers: 1,
    },
    tooltipOptions: {
      formatTooltipY: (value: number) => formatMoney(value, plan.currency),
    },
  })
}

onMounted(renderChart)
watch(activeMode, renderChart)
watchThrottled(chartData, (data) => chart?.update(data), { throttle: 300 })
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <section aria-labelledby="growth-chart-title">
    <div class="header">
      <div>
        <h2 id="growth-chart-title" class="title">Рост капитала</h2>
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
      <div ref="chartRef" class="canvas" />
    </div>
  </section>
</template>

<style scoped>
section {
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
  padding-bottom: 12px;
}

.title {
  font-size: var(--text-l);
  font-weight: 600;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  margin-top: 4px;
}

.tabs {
  padding: 3px;
  margin-left: auto;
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

.canvas {
  min-width: 660px;
}

@media (max-width: 540px) {
  .chart-container {
    scrollbar-width: none;
  }
}
</style>
