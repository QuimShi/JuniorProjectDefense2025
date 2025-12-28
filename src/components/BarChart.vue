<template>
  <div class="bar-chart dashboard-card">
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
    default: '柱状图'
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
  horizontal: {
    type: Boolean,
    default: false
  }
})

const chartOption = computed(() => {
  const baseOption = getBaseOption()
  
  // 支持多系列数据（如2019和2020年对比）
  const isMultiSeries = props.data.length > 0 && props.data[0].hasOwnProperty('year2019')
  
  if (isMultiSeries) {
    // 多系列模式（就业行业对比）
    const xAxisData = props.data.map(item => item.industry || item.name)
    const series2019 = props.data.map(item => item.year2019 || 0)
    const series2020 = props.data.map(item => item.year2020 || 0)
    
    return {
      ...baseOption,
      tooltip: {
        ...baseOption.tooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        ...baseOption.legend,
        data: ['2019', '2020'],
        top: 10
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff'
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff'
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      series: [
        {
          name: '2019',
          type: 'bar',
          data: series2019,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#00d4ff' },
                { offset: 1, color: '#0066ff' }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            color: '#fff'
          }
        },
        {
          name: '2020',
          type: 'bar',
          data: series2020,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#00ffcc' },
                { offset: 1, color: '#00d4ff' }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            color: '#fff'
          }
        }
      ]
    }
  } else if (props.horizontal && props.data.length > 0 && props.data[0].hasOwnProperty('percentage')) {
    // 横向柱状图，支持百分比显示（技能掌握）
    const yAxisData = props.data.map(item => item.name)
    const seriesData = props.data.map(item => ({
      value: item.value,
      label: {
        formatter: `{c} ({b}%)`
      }
    }))
    
    return {
      ...baseOption,
      tooltip: {
        ...baseOption.tooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        formatter: function(params) {
          const item = props.data[params.dataIndex]
          return `${item.name}<br/>数值: ${item.value}<br/>百分比: ${item.percentage}%`
        }
      },
      xAxis: {
        type: 'value',
        max: 1000,
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff'
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      yAxis: {
        type: 'category',
        data: yAxisData,
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff'
        }
      },
      series: [
        {
          name: '数值',
          type: 'bar',
          data: seriesData,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: '#00d4ff' },
                { offset: 1, color: '#0066ff' }
              ]
            }
          },
          label: {
            show: true,
            position: 'right',
            color: '#fff',
            formatter: function(params) {
              const item = props.data[params.dataIndex]
              return `${item.value} (${item.percentage}%)`
            }
          }
        }
      ]
    }
  } else {
    // 单系列模式（原有逻辑）
    const xAxisData = props.data.map(item => item.name)
    const seriesData = props.data.map(item => item.value)

    return {
      ...baseOption,
      tooltip: {
        ...baseOption.tooltip,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: {
        type: props.horizontal ? 'value' : 'category',
        data: props.horizontal ? [] : xAxisData,
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff',
          rotate: props.horizontal ? 0 : 45
        }
      },
      yAxis: {
        type: props.horizontal ? 'category' : 'value',
        data: props.horizontal ? xAxisData : [],
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff'
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      series: [
        {
          name: '数值',
          type: 'bar',
          data: seriesData,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: props.horizontal ? 0 : 1,
              y2: props.horizontal ? 1 : 0,
              colorStops: [
                { offset: 0, color: '#00d4ff' },
                { offset: 1, color: '#0066ff' }
              ]
            }
          },
          emphasis: {
            focus: 'series',
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: props.horizontal ? 0 : 1,
                y2: props.horizontal ? 1 : 0,
                colorStops: [
                  { offset: 0, color: '#00ffcc' },
                  { offset: 1, color: '#00d4ff' }
                ]
              }
            }
          },
          label: {
            show: true,
            position: props.horizontal ? 'right' : 'top',
            color: '#fff'
          }
        }
      ]
    }
  }
})
</script>

<style scoped lang="scss">
.bar-chart {
  height: 100%;
}
</style>

