<template>
  <div class="line-chart dashboard-card">
    <div class="card-title">{{ title }}</div>
    <EchartsChart :option="chartOption" :width="width" :height="height" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import EchartsChart from './EchartsChart.vue'
import { getBaseOption } from '@/utils/echarts'

const props = defineProps({
  title: {
    type: String,
    default: '折线图'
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
  
  // 支持多系列数据（如新增粉丝和新增游客）
  const isMultiSeries = props.data.length > 0 && props.data[0].hasOwnProperty('newFans')
  
  if (isMultiSeries) {
    // 多系列模式（人员变化）
    const xAxisData = props.data.map(item => item.month || item.time)
    const newFansData = props.data.map(item => item.newFans || 0)
    const newVisitorsData = props.data.map(item => item.newVisitors || 0)
    
    return {
      ...baseOption,
      legend: {
        ...baseOption.legend,
        data: ['新增粉丝', '新增游客'],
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
          name: '新增粉丝',
          type: 'line',
          data: newFansData,
          smooth: true,
          lineStyle: {
            color: '#00d4ff',
            width: 2
          },
          itemStyle: {
            color: '#00d4ff'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
                { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
              ]
            }
          }
        },
        {
          name: '新增游客',
          type: 'line',
          data: newVisitorsData,
          smooth: true,
          lineStyle: {
            color: '#ff6b6b',
            width: 2
          },
          itemStyle: {
            color: '#ff6b6b'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(255, 107, 107, 0.3)' },
                { offset: 1, color: 'rgba(255, 107, 107, 0.05)' }
              ]
            }
          }
        }
      ]
    }
  } else if (props.data.length > 0 && props.data[0].hasOwnProperty('playback')) {
    // 播放量数据（播放量和转发量）
    const xAxisData = props.data.map(item => item.day || item.time)
    const playbackData = props.data.map(item => item.playback || 0)
    const forwardData = props.data.map(item => item.forward || 0)
    
    return {
      ...baseOption,
      legend: {
        ...baseOption.legend,
        data: ['播放量', '转发量'],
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
          name: '播放量',
          type: 'line',
          data: playbackData,
          smooth: true,
          lineStyle: {
            color: '#00d4ff',
            width: 2
          },
          itemStyle: {
            color: '#00d4ff'
          }
        },
        {
          name: '转发量',
          type: 'line',
          data: forwardData,
          smooth: true,
          lineStyle: {
            color: '#00ff88',
            width: 2
          },
          itemStyle: {
            color: '#00ff88'
          }
        }
      ]
    }
  } else {
    // 单系列模式（原有逻辑）
    const xAxisData = [...new Set(props.data.map(item => item.time))]
    const seriesData = props.data.map(item => item.value)

    return {
      ...baseOption,
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLine: {
          lineStyle: {
            color: '#00d4ff'
          }
        },
        axisLabel: {
          color: '#fff',
          rotate: 45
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
          name: '数据',
          type: 'line',
          data: seriesData,
          smooth: true,
          lineStyle: {
            color: '#00d4ff',
            width: 2
          },
          itemStyle: {
            color: '#00d4ff'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
                { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
              ]
            }
          },
          emphasis: {
            focus: 'series'
          }
        }
      ]
    }
  }
})
</script>

<style scoped lang="scss">
.line-chart {
  height: 100%;
}
</style>

