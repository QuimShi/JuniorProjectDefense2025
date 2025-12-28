<template>
  <div class="radar-chart dashboard-card">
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
    default: '雷达图'
  },
  data: {
    type: Array,
    required: true
  },
  indicators: {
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
  }
})

const chartOption = computed(() => {
  const baseOption = getBaseOption()

  return {
    ...baseOption,
    radar: {
      indicator: props.indicators,
      center: ['50%', '55%'],
      radius: '70%',
      name: {
        textStyle: {
          color: '#fff',
          fontSize: 14
        }
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(0, 212, 255, 0.1)', 'rgba(0, 212, 255, 0.05)']
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.5)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.5)'
        }
      }
    },
    series: [
      {
        name: '数据',
        type: 'radar',
        data: props.data.map((item, index) => ({
          value: item.value,
          name: item.name,
          areaStyle: {
            color: (chartColors.primary[index % chartColors.primary.length] || '#00d4ff') + '40'
          },
          itemStyle: {
            color: chartColors.primary[index % chartColors.primary.length] || '#00d4ff'
          },
          lineStyle: {
            color: chartColors.primary[index % chartColors.primary.length] || '#00d4ff',
            width: 2
          }
        }))
      }
    ]
  }
})
</script>

<style scoped lang="scss">
.radar-chart {
  height: 100%;
}
</style>

