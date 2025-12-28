<template>
  <div class="dashboard-header">
    <div class="header-left">
      <h1 class="title">可视化展板-ECharts</h1>
    </div>
    <div class="header-center">
      <div class="datetime">{{ currentTime }}</div>
    </div>
    <div class="header-right">
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentTime = ref('')

// 更新时间（中文格式：2022年1月27-21时13分55秒）
function updateTime() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  const second = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${year}年${month}月${day}-${hour}时${minute}分${second}秒`
}

let timer = null

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped lang="scss">
.dashboard-header {
  height: 80px;
  background: linear-gradient(90deg, rgba(0, 212, 255, 0.1) 0%, rgba(0, 51, 255, 0.1) 100%);
  border-bottom: 2px solid rgba(0, 212, 255, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  }

  .header-left {
    .title {
      font-size: 32px;
      font-weight: bold;
      background: linear-gradient(90deg, #00d4ff, #0099ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0;
    }

    .subtitle {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.6);
      margin-top: 4px;
    }
  }

  .header-center {
    .datetime {
      font-size: 24px;
      color: #00d4ff;
      font-weight: bold;
      text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
    }
  }

  .header-right {
    .info-item {
      display: flex;
      align-items: center;
      gap: 8px;

      .label {
        font-size: 16px;
        color: rgba(255, 255, 255, 0.7);
      }

      .value {
        font-size: 18px;
        color: #00d4ff;
        font-weight: bold;
      }
    }
  }
}
</style>

