import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from '@/utils/axios'
import * as api from '@/api/index'

export const useDashboardStore = defineStore('dashboard', () => {
  // 状态
  const loading = ref(false)
  const currentRegion = ref('全部')
  const currentTimeRange = ref('今日')
  const cityData = ref([])
  const trafficData = ref([])
  const environmentData = ref([])
  const energyData = ref([])
  const populationData = ref([])
  const industryData = ref([])
  const personnelData = ref([])
  const ageDistributionData = ref([])
  const skillData = ref([])
  const playbackData = ref([])
  const regionDistributionData = ref([])
  const marketData = ref({})
  const chinaMapData = ref([])

  // 计算属性
  const totalPopulation = computed(() => {
    return populationData.value.reduce((sum, item) => sum + item.value, 0)
  })

  const avgTemperature = computed(() => {
    if (environmentData.value.length === 0) return 0
    const sum = environmentData.value.reduce((sum, item) => sum + item.temperature, 0)
    return (sum / environmentData.value.length).toFixed(1)
  })

  // 获取城市数据
  async function fetchCityData() {
    try {
      loading.value = true
      const data = await api.getCityData()
      cityData.value = data
    } catch (error) {
      console.error('获取城市数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 获取交通数据
  async function fetchTrafficData() {
    try {
      const data = await api.getTrafficData(currentTimeRange.value)
      trafficData.value = data
    } catch (error) {
      console.error('获取交通数据失败:', error)
    }
  }

  // 获取环境数据
  async function fetchEnvironmentData() {
    try {
      const data = await api.getEnvironmentData(currentRegion.value)
      environmentData.value = data
    } catch (error) {
      console.error('获取环境数据失败:', error)
    }
  }

  // 获取能源数据
  async function fetchEnergyData() {
    try {
      const data = await api.getEnergyData()
      energyData.value = data
    } catch (error) {
      console.error('获取能源数据失败:', error)
    }
  }

  // 获取人口数据
  async function fetchPopulationData() {
    try {
      const data = await api.getPopulationData()
      populationData.value = data
    } catch (error) {
      console.error('获取人口数据失败:', error)
    }
  }

  // 获取就业行业数据
  async function fetchIndustryData() {
    try {
      const data = await api.getIndustryData()
      industryData.value = data
    } catch (error) {
      console.error('获取就业行业数据失败:', error)
    }
  }

  // 获取人员变化数据
  async function fetchPersonnelData() {
    try {
      const data = await api.getPersonnelData()
      personnelData.value = data
    } catch (error) {
      console.error('获取人员变化数据失败:', error)
    }
  }

  // 获取年龄分布数据
  async function fetchAgeDistributionData() {
    try {
      const data = await api.getAgeDistributionData()
      ageDistributionData.value = data
    } catch (error) {
      console.error('获取年龄分布数据失败:', error)
    }
  }

  // 获取技能掌握数据
  async function fetchSkillData() {
    try {
      const data = await api.getSkillData()
      skillData.value = data
    } catch (error) {
      console.error('获取技能掌握数据失败:', error)
    }
  }

  // 获取播放量数据
  async function fetchPlaybackData() {
    try {
      const data = await api.getPlaybackData()
      playbackData.value = data
    } catch (error) {
      console.error('获取播放量数据失败:', error)
    }
  }

  // 获取地区分布数据
  async function fetchRegionDistributionData() {
    try {
      const data = await api.getRegionDistributionData()
      regionDistributionData.value = data
    } catch (error) {
      console.error('获取地区分布数据失败:', error)
    }
  }

  // 获取市场数据
  async function fetchMarketData() {
    try {
      const data = await api.getMarketData()
      marketData.value = data
    } catch (error) {
      console.error('获取市场数据失败:', error)
    }
  }

  // 获取中国地图数据
  async function fetchChinaMapData() {
    try {
      const data = await api.getChinaMapData()
      chinaMapData.value = data
    } catch (error) {
      console.error('获取中国地图数据失败:', error)
    }
  }

  // 切换区域
  function setCurrentRegion(region) {
    currentRegion.value = region
    fetchEnvironmentData()
  }

  // 切换时间范围
  function setCurrentTimeRange(range) {
    currentTimeRange.value = range
    fetchTrafficData()
  }

  // 初始化所有数据
  async function initData() {
    await Promise.all([
      fetchIndustryData(),
      fetchPersonnelData(),
      fetchAgeDistributionData(),
      fetchSkillData(),
      fetchPlaybackData(),
      fetchRegionDistributionData(),
      fetchMarketData(),
      fetchChinaMapData()
    ])
  }

  return {
    loading,
    currentRegion,
    currentTimeRange,
    cityData,
    trafficData,
    environmentData,
    energyData,
    populationData,
    industryData,
    personnelData,
    ageDistributionData,
    skillData,
    playbackData,
    regionDistributionData,
    marketData,
    chinaMapData,
    totalPopulation,
    avgTemperature,
    fetchCityData,
    fetchTrafficData,
    fetchEnvironmentData,
    fetchEnergyData,
    fetchPopulationData,
    fetchIndustryData,
    fetchPersonnelData,
    fetchAgeDistributionData,
    fetchSkillData,
    fetchPlaybackData,
    fetchRegionDistributionData,
    fetchMarketData,
    fetchChinaMapData,
    setCurrentRegion,
    setCurrentTimeRange,
    initData
  }
})

