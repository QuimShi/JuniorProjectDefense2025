<template>
  <div class="dashboard-container">
    <DashboardHeader />
    
    <div class="dashboard-content" v-loading="store.loading">
      <!-- 主要内容区域 -->
      <div class="main-content">
        <!-- 左侧 -->
        <div class="left-panel">
          <BarChart
            title="柱状图-就业行业"
            :data="store.industryData"
            height="280px"
          />
          <LineChart
            title="折线图-人员变化"
            :data="store.personnelData"
            height="280px"
          />
          <PieChart
            title="饼形图-年龄分布"
            :data="store.ageDistributionData"
            height="280px"
            :radius="['40%', '70%']"
          />
        </div>

        <!-- 中间 -->
        <div class="center-panel">
          <div class="center-numbers">
            <LargeNumberCard
              :value="store.marketData.frontendDemand || 0"
              label="前端需求人数"
            />
            <LargeNumberCard
              :value="store.marketData.marketSupply || 0"
              label="市场供应人数"
            />
          </div>
          <MapChart
            title=""
            :map-data="store.chinaMapData"
            height="500px"
          />
        </div>

        <!-- 右侧 -->
        <div class="right-panel">
          <BarChart
            title="柱状图-技能掌握"
            :data="store.skillData"
            horizontal
            height="280px"
          />
          <LineChart
            title="折线图-播放量"
            :data="store.playbackData"
            height="280px"
          />
          <PieChart
            title="饼形图-地区分布"
            :data="store.regionDistributionData"
            height="280px"
            :radius="['40%', '70%']"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, provide } from 'vue'
import { useDashboardStore } from '@/store/index'
import DashboardHeader from '@/components/DashboardHeader.vue'
import LineChart from '@/components/LineChart.vue'
import BarChart from '@/components/BarChart.vue'
import PieChart from '@/components/PieChart.vue'
import MapChart from '@/components/MapChart.vue'
import LargeNumberCard from '@/components/LargeNumberCard.vue'

const store = useDashboardStore()

// 提供数据给子组件（使用 Provide/Inject）
provide('dashboardStore', store)

// 初始化数据
onMounted(() => {
  store.initData()
})
</script>

<style scoped lang="scss">
.dashboard-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.dashboard-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 20px;
  flex: 1;
  min-height: 600px;

  .left-panel,
  .right-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .center-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;

    .center-numbers {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      height: 150px;
    }
  }
}

// 响应式适配
@media (max-width: 1920px) {
  .main-content {
    grid-template-columns: 1fr 2fr 1fr;
  }
}

@media (max-width: 1440px) {
  .main-content {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }
}
</style>

