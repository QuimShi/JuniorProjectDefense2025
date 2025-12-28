/**
 * 地图数据加载工具
 * 用于加载和注册 ECharts 地图 GeoJSON 数据
 */

import * as echarts from 'echarts'

// 地图数据缓存
const mapDataCache = new Map()

/**
 * 加载中国地图 GeoJSON 数据
 * 从 geojson.cn 或 CDN 加载
 */
export async function loadChinaMapGeoJSON() {
  // 如果已缓存，直接返回
  if (mapDataCache.has('china')) {
    return mapDataCache.get('china')
  }

  try {
    // 方式1: 从 CDN 加载（推荐，使用常用的中国地图 GeoJSON）
    // 这里使用一个公开可用的中国地图 GeoJSON 数据源
    const response = await fetch(
      'https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json'
    )
    
    if (!response.ok) {
      throw new Error('无法加载地图数据')
    }
    
    const geoJSON = await response.json()
    
    // 注册地图到 ECharts
    echarts.registerMap('china', geoJSON)
    
    // 缓存数据
    mapDataCache.set('china', geoJSON)
    
    return geoJSON
  } catch (error) {
    console.error('加载地图数据失败，尝试备用方案:', error)
    
    // 备用方案：使用本地 GeoJSON 文件（如果存在）
    try {
      // 这里可以尝试加载本地的 GeoJSON 文件
      // const geoJSON = await import('@/data/china.json')
      // echarts.registerMap('china', geoJSON.default || geoJSON)
      // return geoJSON.default || geoJSON
      
      // 如果都失败，返回 null
      console.warn('地图数据加载失败，将使用散点图模式')
      return null
    } catch (localError) {
      console.error('本地地图数据加载也失败:', localError)
      return null
    }
  }
}

/**
 * 获取省份名称映射（用于数据匹配）
 */
export const provinceNameMap = {
  '北京': '北京市',
  '天津': '天津市',
  '河北': '河北省',
  '山西': '山西省',
  '内蒙古': '内蒙古自治区',
  '辽宁': '辽宁省',
  '吉林': '吉林省',
  '黑龙江': '黑龙江省',
  '上海': '上海市',
  '江苏': '江苏省',
  '浙江': '浙江省',
  '安徽': '安徽省',
  '福建': '福建省',
  '江西': '江西省',
  '山东': '山东省',
  '河南': '河南省',
  '湖北': '湖北省',
  '湖南': '湖南省',
  '广东': '广东省',
  '广西': '广西壮族自治区',
  '海南': '海南省',
  '重庆': '重庆市',
  '四川': '四川省',
  '贵州': '贵州省',
  '云南': '云南省',
  '西藏': '西藏自治区',
  '陕西': '陕西省',
  '甘肃': '甘肃省',
  '青海': '青海省',
  '宁夏': '宁夏回族自治区',
  '新疆': '新疆维吾尔自治区',
  '台湾': '台湾省',
  '香港': '香港特别行政区',
  '澳门': '澳门特别行政区'
}

/**
 * 标准化省份名称
 */
export function normalizeProvinceName(name) {
  return provinceNameMap[name] || name
}

