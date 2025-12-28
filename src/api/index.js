import axios from '@/utils/axios'
import mockCityData from '@/data/cityData.json'
import mockTrafficData from '@/data/trafficData.json'
import mockEnvironmentData from '@/data/environmentData.json'
import mockEnergyData from '@/data/energyData.json'
import mockPopulationData from '@/data/populationData.json'
import mockIndustryData from '@/data/industryData.json'
import mockPersonnelData from '@/data/personnelData.json'
import mockAgeDistributionData from '@/data/ageDistributionData.json'
import mockSkillData from '@/data/skillData.json'
import mockPlaybackData from '@/data/playbackData.json'
import mockRegionDistributionData from '@/data/regionDistributionData.json'
import mockMarketData from '@/data/marketData.json'
import mockChinaMapData from '@/data/chinaMapData.json'

// 模拟数据 API
export function getCityData() {
  return Promise.resolve(mockCityData)
}

export function getTrafficData(timeRange = '今日') {
  // 根据时间范围过滤数据
  return Promise.resolve(mockTrafficData.filter(item => item.timeRange === timeRange))
}

export function getEnvironmentData(region = '全部') {
  // 根据区域过滤数据
  if (region === '全部') {
    return Promise.resolve(mockEnvironmentData)
  }
  return Promise.resolve(mockEnvironmentData.filter(item => item.region === region))
}

export function getEnergyData() {
  return Promise.resolve(mockEnergyData)
}

export function getPopulationData() {
  return Promise.resolve(mockPopulationData)
}

// 真实 API（示例，可对接开放 API）
export async function getWeatherData(city = '北京') {
  try {
    // 示例：对接天气 API（需要替换为真实 API）
    // const response = await axios.get(`https://api.example.com/weather?city=${city}`)
    // return response.data
    return Promise.resolve({
      city,
      temperature: 22,
      humidity: 65,
      pm25: 45
    })
  } catch (error) {
    console.error('获取天气数据失败:', error)
    throw error
  }
}

// 示例：对接人口普查 API
export async function getCensusData() {
  try {
    // const response = await axios.get('https://api.example.com/census')
    // return response.data
    return Promise.resolve(mockPopulationData)
  } catch (error) {
    console.error('获取人口数据失败:', error)
    throw error
  }
}

// 获取就业行业数据
export function getIndustryData() {
  return Promise.resolve(mockIndustryData)
}

// 获取人员变化数据
export function getPersonnelData() {
  return Promise.resolve(mockPersonnelData)
}

// 获取年龄分布数据
export function getAgeDistributionData() {
  return Promise.resolve(mockAgeDistributionData)
}

// 获取技能掌握数据
export function getSkillData() {
  return Promise.resolve(mockSkillData)
}

// 获取播放量数据
export function getPlaybackData() {
  return Promise.resolve(mockPlaybackData)
}

// 获取地区分布数据
export function getRegionDistributionData() {
  return Promise.resolve(mockRegionDistributionData)
}

// 获取市场数据
export function getMarketData() {
  return Promise.resolve(mockMarketData)
}

// 获取中国地图数据
export function getChinaMapData() {
  return Promise.resolve(mockChinaMapData)
}

