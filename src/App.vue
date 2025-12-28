<template>
  <div id="app">
    <DashboardScreen />
  </div>
</template>

<script setup>
import DashboardScreen from './views/DashboardScreen.vue'
</script>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #0a1a2e;
  color: #fff;
}
</style>

