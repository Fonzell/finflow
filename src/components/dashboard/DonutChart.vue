<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart } from 'frappe-charts'
import type { SavedPlan } from '@/store.ts'
import { calculatePlan } from '@/utils/calculations'
import { formatMoney, getColor } from '@/utils/format'
import { useColorMode, watchThrottled } from '@vueuse/core'

const CHART_COLORS = ['--color-primary', '--color-success', '--color-accent'] as const

const mode = useColorMode({ storageKey: 'theme' })

const { plan } = defineProps<{ plan: SavedPlan }>()

const chartRef = ref<HTMLElement>()
let chart: Chart | null = null

const structure = computed(() => calculatePlan(plan).capitalStructure)

const chartData = computed(() => ({
  labels: structure.value.map((item) => item.label),
  datasets: [{ values: structure.value.map((item) => item.value) }],
}))

function renderChart() {
  if (!chartRef.value) return

  chart?.destroy()
  chartRef.value.innerHTML = ''

  chart = new Chart(chartRef.value, {
    type: 'donut',
    animate: false,
    disableEntryAnimation: true,
    height: 320,
    colors: CHART_COLORS.map(getColor),
    data: chartData.value,
    strokeWidth: 20,
    tooltipOptions: {
      formatTooltipY: (value: number) => formatMoney(value, plan.currency, true),
    },
  })
}

onMounted(renderChart)
watch(mode, renderChart, { flush: 'post' })
watchThrottled(chartData, (data) => chart?.update(data), { throttle: 300 })
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <section aria-labelledby="donut-chart-title">
    <div>
      <h2 id="donut-chart-title" class="title">Структура капитала</h2>
      <p class="subtitle">Соотношение собственных средств и процентов</p>
    </div>

    <div class="chart-container">
      <div ref="chartRef" />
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

.title {
  font-size: var(--text-l);
  font-weight: 600;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  margin-block: 4px 16px;
}

.chart-container {
  margin: -14px;
}
</style>
