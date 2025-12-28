<template>
  <div class="funnel-chart dashboard-card">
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
    default: '漏斗图'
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
  }
})

const chartOption = computed(() => {
  const baseOption = getBaseOption()

  return {
    ...baseOption,
    tooltip: {
      ...baseOption.tooltip,
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c}'
    },
    series: [
      {
        name: '数据',
        type: 'funnel',
        left: '10%',
        top: 60,
        bottom: 60,
        width: '80%',
        min: 0,
        max: 100,
        minSize: '0%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
          formatter: '{b}: {c}',
          color: '#fff',
          fontSize: 14
        },
        labelLine: {
          length: 10,
          lineStyle: {
            width: 1,
            type: 'solid'
          }
        },
        itemStyle: {
          borderColor: '#0a1a2e',
          borderWidth: 1
        },
        emphasis: {
          label: {
            fontSize: 16,
            fontWeight: 'bold'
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
.funnel-chart {
  height: 100%;
}
</style>

