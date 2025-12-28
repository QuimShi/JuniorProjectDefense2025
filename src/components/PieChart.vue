<template>
  <div class="pie-chart dashboard-card">
    <div class="card-title">{{ title }}</div>
    <EchartsChart :option="chartOption" :width="width" :height="height" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import EchartsChart from './EchartsChart.vue'
import { getBaseOption, chartColors } from '@/utils/echarts'

const props = defineProps({
  title: {
    type: String,
    default: '饼图'
  },
  data: {
    type: Array,
    required: true
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '300px'
  },
  radius: {
    type: Array,
    default: () => ['40%', '70%']
  }
})

const chartOption = computed(() => {
  const baseOption = getBaseOption()

  return {
    ...baseOption,
    tooltip: {
      ...baseOption.tooltip,
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      ...baseOption.legend,
      orient: 'vertical',
      left: 'left',
      top: 'middle'
    },
    series: [
      {
        name: '数据',
        type: 'pie',
        radius: props.radius,
        center: ['60%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#0a1a2e',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}: {d}%',
          color: '#fff'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 212, 255, 0.5)'
          }
        },
        data: props.data.map((item, index) => ({
          value: item.value,
          name: item.name,
          itemStyle: {
            color: chartColors.primary[index % chartColors.primary.length] || '#00d4ff'
          }
        }))
      }
    ]
  }
})
</script>

<style scoped lang="scss">
.pie-chart {
  height: 100%;
}
</style>

