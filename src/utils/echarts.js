/**
 * ECharts 配置工具
 */

// 大屏默认配色方案
export const chartColors = {
  primary: ['#00d4ff', '#0099ff', '#0066ff', '#0033ff', '#00ffcc'],
  gradient: {
    start: 'rgba(0, 212, 255, 0.8)',
    end: 'rgba(0, 51, 255, 0.2)'
  }
}

// 通用图表配置
export function getBaseOption() {
  return {
    backgroundColor: 'transparent',
    textStyle: {
      color: '#fff',
      fontFamily: 'Microsoft YaHei'
    },
    grid: {
      left: '10%',
      right: '10%',
      top: '15%',
      bottom: '15%',
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#00d4ff',
      borderWidth: 1,
      textStyle: {
        color: '#fff'
      },
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: '#00d4ff'
        }
      }
    },
    legend: {
      textStyle: {
        color: '#fff'
      },
      top: '5%'
    }
  }
}

// 地图配置
export function getMapOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      borderColor: '#00d4ff',
      borderWidth: 1,
      textStyle: {
        color: '#fff'
      }
    },
    visualMap: {
      min: 0,
      max: 1000,
      left: 'left',
      top: 'bottom',
      text: ['高', '低'],
      inRange: {
        color: ['#0066ff', '#00d4ff']
      },
      calculable: true,
      textStyle: {
        color: '#fff'
      }
    }
  }
}

