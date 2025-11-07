<template>
  <div ref="chartRef" class="chart" />
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  options: {
    type: Object,
    required: true
  }
});

const chartRef = ref(null);
let chartInstance = null;

// 将 ECharts 初始化与响应式 options 解耦，方便复用。
const renderChart = () => {
  if (!chartRef.value) return;
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value);
  }
  chartInstance.setOption(props.options);
};

onMounted(() => {
  renderChart();
  window.addEventListener('resize', resizeChart);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart);
  chartInstance && chartInstance.dispose();
});

const resizeChart = () => {
  chartInstance && chartInstance.resize();
};

watch(
  () => props.options,
  () => renderChart(),
  { deep: true }
);
</script>

<style scoped>
.chart {
  width: 100%;
  height: 320px;
}
</style>
