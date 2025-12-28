<template>
  <div ref="chartRef" :style="{ width: width, height: height }"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '400px'
  },
  option: {
    type: Object,
    required: true
  },
  theme: {
    type: String,
    default: 'dark'
  }
})

const emit = defineEmits(['chart-ready'])

const chartRef = ref(null)
let chartInstance = null

// 初始化图表
function initChart() {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value, props.theme)
  chartInstance.setOption(props.option)

  // 窗口大小改变时自动调整
  window.addEventListener('resize', handleResize)
  
  // 触发图表就绪事件
  emit('chart-ready', chartInstance)
}

// 处理窗口大小变化
function handleResize() {
  if (chartInstance) {
    chartInstance.resize()
  }
}

// 监听 option 变化
watch(
  () => props.option,
  (newOption) => {
    if (chartInstance) {
      chartInstance.setOption(newOption, true)
    }
  },
  { deep: true }
)

onMounted(() => {
  initChart()
})

onUnmounted(() => {
  if (chartInstance) {
    window.removeEventListener('resize', handleResize)
    chartInstance.dispose()
    chartInstance = null
  }
})

// 暴露方法供父组件调用
defineExpose({
  getInstance: () => chartInstance,
  resize: () => {
    if (chartInstance) {
      chartInstance.resize()
    }
  }
})
</script>

<style scoped lang="scss">
div {
  width: 100%;
  height: 100%;
}
</style>

