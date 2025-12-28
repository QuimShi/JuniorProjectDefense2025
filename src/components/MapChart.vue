<template>
  <div class="map-chart dashboard-card">
    <div class="card-title">{{ title }}</div>
    <div class="map-controls">
      <el-select v-model="selectedRegion" @change="handleRegionChange" size="small">
        <el-option label="全部" value="全部" />
        <el-option
          v-for="item in regions"
          :key="item"
          :label="item"
          :value="item"
        />
      </el-select>
    </div>
    <EchartsChart 
      ref="chartRef"
      :option="chartOption" 
      :width="width" 
      :height="height"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import EchartsChart from './EchartsChart.vue'
import { useDashboardStore } from '@/store/index'
import { loadChinaMapGeoJSON } from '@/utils/map'

const props = defineProps({
  title: {
    type: String,
    default: '区域分布图'
  },
  mapData: {
    type: Array,
    required: true
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '400px'
  }
})

const store = useDashboardStore()
const selectedRegion = ref('全部')
const chartRef = ref(null)
const mapLoaded = ref(false)

const regions = computed(() => {
  return [...new Set(props.mapData.map(item => item.name))]
})

// 生成地图数据（将城市数据转换为省份数据格式）
const mapSeriesData = computed(() => {
  const mapData = props.mapData || []
  // 将城市数据转换为适合地图显示的数据格式
  // 这里可以根据实际需求进行数据转换
  return mapData.map(item => ({
    name: item.name,
    value: item.value
  }))
})

// 生成飞行路线数据
const linesData = computed(() => {
  const mapData = props.mapData || []
  const lines = []
  
  // 生成主要路线
  for (let i = 0; i < mapData.length - 1; i++) {
    lines.push({
      coords: [mapData[i].coords, mapData[i + 1].coords],
      value: 100
    })
  }
  
  // 添加交叉路线
  if (mapData.length >= 4) {
    lines.push({
      coords: [
        mapData[0].coords,
        mapData[Math.floor(mapData.length / 2)].coords
      ],
      value: 100
    })
  }
  if (mapData.length >= 6) {
    lines.push({
      coords: [
        mapData[1].coords,
        mapData[mapData.length - 1].coords
      ],
      value: 100
    })
  }
  
  return lines
})

const chartOption = computed(() => {
  const mapData = props.mapData || []
  
  const baseOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#00d4ff',
      borderWidth: 1,
      textStyle: {
        color: '#fff',
        fontSize: 14
      },
      formatter: function(params) {
        if (params.seriesType === 'map') {
          // 地图区域提示
          return `${params.name}<br/>数值: ${params.value || 0}`
        } else if (params.seriesType === 'scatter') {
          // 城市散点提示
          const item = mapData.find(d => d.name === params.data.name)
          if (item) {
            return `${params.data.name}<br/>数值: ${item.value}`
          }
        } else if (params.seriesType === 'lines') {
          // 飞行路线提示
          return `飞行路线`
        }
        return params.name
      }
    },
    visualMap: {
      min: 0,
      max: 1500,
      left: 'left',
      top: 'bottom',
      text: ['高', '低'],
      inRange: {
        color: ['#0066ff', '#00d4ff', '#00ffcc']
      },
      calculable: true,
      textStyle: {
        color: '#fff'
      },
      show: mapLoaded.value
    },
    geo: mapLoaded.value ? {
      map: 'china',
      roam: true, // 开启缩放和平移
      zoom: 1.2,
      center: [105, 36], // 地图中心点
      itemStyle: {
        areaColor: 'rgba(0, 51, 102, 0.3)',
        borderColor: '#00d4ff',
        borderWidth: 1.5
      },
      emphasis: {
        itemStyle: {
          areaColor: 'rgba(0, 212, 255, 0.5)',
          borderColor: '#00ffcc',
          borderWidth: 2
        },
        label: {
          show: true,
          color: '#fff',
          fontSize: 14,
          fontWeight: 'bold'
        }
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: 12
      }
    } : undefined,
    series: []
  }

  // 如果地图已加载，添加地图系列
  if (mapLoaded.value) {
    baseOption.series.push({
      name: '区域数据',
      type: 'map',
      map: 'china',
      geoIndex: 0,
      data: mapSeriesData.value,
      itemStyle: {
        areaColor: 'rgba(0, 51, 102, 0.3)',
        borderColor: '#00d4ff',
        borderWidth: 1
      },
      emphasis: {
        itemStyle: {
          areaColor: 'rgba(0, 212, 255, 0.6)',
          borderColor: '#00ffcc',
          borderWidth: 2
        },
        label: {
          show: true,
          color: '#fff',
          fontSize: 14,
          fontWeight: 'bold'
        }
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: 11
      }
    })
  }

  // 添加飞行路线
  baseOption.series.push({
    name: '飞行路线',
    type: 'lines',
    zlevel: 2,
    effect: {
      show: true,
      period: 6,
      trailLength: 0.7,
      color: '#00d4ff',
      symbolSize: 4,
      symbol: 'arrow'
    },
    lineStyle: {
      color: '#00d4ff',
      width: 1.5,
      opacity: 0.6,
      curveness: 0.3
    },
    coordinateSystem: mapLoaded.value ? 'geo' : 'cartesian2d',
    data: linesData.value
  })

  // 添加城市散点
  baseOption.series.push({
    name: '城市',
    type: 'scatter',
    coordinateSystem: mapLoaded.value ? 'geo' : 'cartesian2d',
    data: mapData.map(item => ({
      name: item.name,
      value: mapLoaded.value ? item.coords : [...item.coords, item.value],
      symbolSize: mapLoaded.value ? Math.max(item.value / 15, 15) : Math.max(item.value / 20, 20)
    })),
    itemStyle: {
      color: '#00d4ff',
      shadowBlur: 15,
      shadowColor: 'rgba(0, 212, 255, 0.8)'
    },
    emphasis: {
      itemStyle: {
        color: '#00ffcc',
        shadowBlur: 25
      },
      label: {
        show: true,
        formatter: '{b}',
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold'
      }
    },
    label: {
      show: true,
      formatter: '{b}',
      color: '#fff',
      fontSize: 12,
      position: 'top'
    }
  })

  // 如果没有地图，使用原来的坐标轴方式
  if (!mapLoaded.value) {
    baseOption.xAxis = {
      type: 'value',
      show: false,
      min: 70,
      max: 140
    }
    baseOption.yAxis = {
      type: 'value',
      show: false,
      min: 15,
      max: 55
    }
  }

  return baseOption
})

// 加载地图数据
async function initMap() {
  try {
    await loadChinaMapGeoJSON()
    mapLoaded.value = true
    
    // 等待下一个 tick 确保图表已初始化
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // 更新图表并添加事件监听
    if (chartRef.value && chartRef.value.getInstance) {
      const chartInstance = chartRef.value.getInstance()
      if (chartInstance) {
        chartInstance.setOption(chartOption.value, true)
        
        // 添加地图点击事件
        chartInstance.off('click') // 先移除旧的事件监听
        chartInstance.on('click', (params) => {
          if (params.seriesType === 'map') {
            console.log('点击了地图区域:', params.name)
            // 可以在这里实现数据下钻等功能
            store.setCurrentRegion(params.name)
          }
        })
      }
    }
  } catch (error) {
    console.error('地图初始化失败:', error)
  }
}

// 处理区域切换
function handleRegionChange(value) {
  store.setCurrentRegion(value)
}

// 监听 store 中的区域变化
watch(
  () => store.currentRegion,
  (newRegion) => {
    selectedRegion.value = newRegion
  }
)

// 监听地图数据变化，重新加载地图
watch(
  () => props.mapData,
  () => {
    if (mapLoaded.value && chartRef.value && chartRef.value.getInstance) {
      const chartInstance = chartRef.value.getInstance()
      if (chartInstance) {
        chartInstance.setOption(chartOption.value, true)
      }
    }
  },
  { deep: true }
)

// 监听 mapLoaded 变化，更新图表
watch(
  () => mapLoaded.value,
  () => {
    if (mapLoaded.value && chartRef.value && chartRef.value.getInstance) {
      const chartInstance = chartRef.value.getInstance()
      if (chartInstance) {
        chartInstance.setOption(chartOption.value, true)
      }
    }
  }
)

onMounted(() => {
  initMap()
})
</script>

<style scoped lang="scss">
.map-chart {
  height: 100%;

  .map-controls {
    margin-bottom: 15px;
    display: flex;
    justify-content: flex-end;

    :deep(.el-select) {
      width: 150px;
    }
  }
}
</style>

