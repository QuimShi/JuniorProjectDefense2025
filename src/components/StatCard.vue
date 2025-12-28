<template>
  <div class="stat-card dashboard-card">
    <div class="card-title">{{ title }}</div>
    <div class="stat-content">
      <div class="stat-value">
        <span class="value">{{ formattedValue }}</span>
        <span class="unit" v-if="unit">{{ unit }}</span>
      </div>
      <div class="stat-trend" v-if="trend">
        <span class="trend-icon">{{ trend === 'up' ? '↑' : '↓' }}</span>
        <span>{{ trendText }}</span>
      </div>
    </div>
    <div class="stat-icon" v-if="icon">
      <span class="icon">{{ icon }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatNumber } from '@/utils/format'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    required: true
  },
  unit: {
    type: String,
    default: ''
  },
  trend: {
    type: String,
    default: ''
  },
  trendText: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  }
})

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return formatNumber(props.value)
  }
  return props.value
})
</script>

<style scoped lang="scss">
.stat-card {
  position: relative;
  height: 100%;

  .stat-content {
    .stat-value {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 10px;

      .value {
        font-size: 36px;
        font-weight: bold;
        color: #00d4ff;
        line-height: 1;
      }

      .unit {
        font-size: 18px;
        color: rgba(255, 255, 255, 0.7);
      }
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.6);

      .trend-icon {
        font-size: 16px;
        font-weight: bold;
      }
    }
  }

  .stat-icon {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 48px;
    color: rgba(0, 212, 255, 0.2);
    opacity: 0.3;
  }
}
</style>

