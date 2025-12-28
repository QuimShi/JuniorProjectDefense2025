<template>
  <div class="large-number-card">
    <div class="number-value">{{ formatNumber(value) }}</div>
    <div class="number-label">{{ label }}</div>
  </div>
</template>

<script setup>
import { formatNumber } from '@/utils/format'

const props = defineProps({
  value: {
    type: Number,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="scss">
.large-number-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);

  .number-value {
    font-size: 48px;
    font-weight: bold;
    color: #00d4ff;
    text-shadow: 0 0 20px rgba(0, 212, 255, 0.8);
    margin-bottom: 15px;
    line-height: 1;
  }

  .number-label {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.8);
    text-align: center;
  }
}
</style>

