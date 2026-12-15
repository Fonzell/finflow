<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart } from 'frappe-charts'
import type { SavedPlan } from '@/store.ts'
import { calculatePlan } from '@/utils/calculations'
import { formatMoney } from '@/utils/format'

const SEGMENT_COLORS = ['--color-primary', '--color-accent', '--color-success'] as const

const props = defineProps<{ plan: SavedPlan }>()

const chartRef = ref<HTMLElement>()
let chart: Chart | null = null

const structure = computed(() => calculatePlan(props.plan).capitalStructure)

function getColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function renderChart() {
  if (!chartRef.value) return

  chart?.destroy()
  chartRef.value.innerHTML = ''

  chart = new Chart(chartRef.value, {
    type: 'donut',
    height: 320,
    colors: SEGMENT_COLORS.map(getColor),
    data: {
      labels: structure.value.map((item) => item.label),
      datasets: [{ values: structure.value.map((item) => item.value) }],
    },
    strokeWidth: 20,
    tooltipOptions: {
      formatTooltipY: (value: number) => formatMoney(value, props.plan.currency),
    },
  })
}

onMounted(renderChart)
watch(() => props.plan, renderChart)
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <section aria-label="Структура капитала">
    <div class="header">
      <h2 class="title">Структура капитала</h2>
      <p class="subtitle">Соотношение собственных средств и процентов</p>
    </div>

    <div class="chart-container">
      <div ref="chartRef" />
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 16px 16px 24px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-surface);
}

.title {
  font-size: var(--text-l);
  font-weight: 600;
  margin-bottom: 4px;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  margin-bottom: 16px;
}

.chart-container {
  margin: -14px;
}
</style>
