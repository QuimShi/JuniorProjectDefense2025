# 城市生活数字化大屏

基于 Vue3 + ECharts 的城市生活数字化大屏项目

## 项目简介

本项目是一个基于 Vue3 和 ECharts 5.x 开发的数字化大屏可视化系统，展示城市生活的各项数据指标，包括人口分布、交通流量、环境监测、能源消耗等数据。

## 技术栈

- **框架**: Vue 3.4+ (组合式 API, setup 语法糖)
- **构建工具**: Vite 5.0+
- **状态管理**: Pinia 2.1+
- **可视化**: ECharts 5.4+
- **UI 组件**: Element Plus 2.5+
- **HTTP 请求**: Axios 1.6+
- **样式预处理**: Sass/SCSS

## 项目结构

```
city-dashboard-vue3/
├── src/
│   ├── api/              # API 接口封装
│   │   └── index.js
│   ├── assets/           # 静态资源
│   ├── components/       # 组件目录
│   │   ├── DashboardHeader.vue    # 头部组件
│   │   ├── StatCard.vue           # 统计卡片组件
│   │   ├── EchartsChart.vue       # ECharts 全局组件封装
│   │   ├── LineChart.vue          # 折线图组件
│   │   ├── BarChart.vue           # 柱状图组件
│   │   ├── PieChart.vue           # 饼图组件
│   │   ├── RadarChart.vue         # 雷达图组件
│   │   ├── FunnelChart.vue        # 漏斗图组件
│   │   └── MapChart.vue           # 地图组件
│   ├── data/             # 模拟数据（JSON）
│   │   ├── cityData.json
│   │   ├── trafficData.json
│   │   ├── environmentData.json
│   │   ├── energyData.json
│   │   └── populationData.json
│   ├── store/            # Pinia 状态管理
│   │   └── index.js
│   ├── style/            # 全局样式
│   │   ├── index.scss
│   │   ├── variables.scss
│   │   └── mixin.scss
│   ├── utils/            # 工具函数
│   │   ├── axios.js      # Axios 封装
│   │   ├── format.js     # 数据格式化
│   │   └── echarts.js    # ECharts 配置
│   ├── views/            # 页面视图
│   │   └── DashboardScreen.vue
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 功能特性

### 1. 可视化图表（5+ 种类型）

- ✅ **折线图**: 24小时交通流量趋势（趋势类）
- ✅ **柱状图**: 人口分布、环境质量对比（对比类）
- ✅ **饼图**: 能源消耗占比（占比类）
- ✅ **雷达图**: 环境指标多维展示
- ✅ **漏斗图**: 人口年龄分布
- ✅ **地图**: 城市区域分布（支持点击交互）

### 2. 交互功能

- ✅ 鼠标悬浮数据弹窗（Tooltip）
- ✅ 图例切换（Legend）
- ✅ 地图区域点击交互
- ✅ 区域数据联动切换

### 3. 组件通信方式

- ✅ **Props + defineProps**: 父子组件传值
- ✅ **Provide/Inject**: 跨层级组件通信
- ✅ **Pinia**: 全局状态管理

### 4. Vue3 特性应用

- ✅ 组合式 API (Composition API)
- ✅ setup 语法糖
- ✅ ref/reactive 响应式数据
- ✅ computed/watch 计算属性和监听
- ✅ onMounted/onUnmounted 生命周期
- ✅ defineProps/defineExpose 组件通信

### 5. 工程化封装

- ✅ ECharts 全局组件封装
- ✅ 数据格式化工具函数
- ✅ 时间格式化工具函数
- ✅ Axios 请求封装
- ✅ Scss 样式模块化

## 安装运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## 数据说明

### 模拟数据

项目包含以下 JSON 格式模拟数据（共 50+ 条）：

- `cityData.json`: 城市各区数据（16 条）
- `trafficData.json`: 交通流量数据（48 条）
- `environmentData.json`: 环境监测数据（16 条）
- `energyData.json`: 能源消耗数据（5 条）
- `populationData.json`: 人口分布数据（5 条）

### API 对接

项目预留了真实 API 对接接口（在 `src/api/index.js` 中），可以对接以下开放 API：

1. **天气 API**: 环境监测数据
2. **人口普查 API**: 人口统计数据

## 核心组件说明

### EchartsChart.vue

全局封装的 ECharts 组件，提供统一的图表渲染接口：

```vue
<EchartsChart :option="chartOption" :width="width" :height="height" />
```

### 图表组件

所有图表组件均基于 `EchartsChart` 封装，提供统一的 props 接口：

- `title`: 图表标题
- `data`: 图表数据
- `width/height`: 图表尺寸

### 状态管理

使用 Pinia 管理全局状态：

- `currentRegion`: 当前选中区域
- `currentTimeRange`: 当前时间范围
- `cityData/trafficData/environmentData`: 各类数据
- `setCurrentRegion/setCurrentTimeRange`: 数据联动方法

## 数据联动

项目实现了完整的数据联动功能：

1. **区域联动**: 选择不同区域，地图和环境数据同步更新
2. **时间联动**: 切换时间范围，交通流量数据同步更新
3. **图表联动**: 地图点击区域，相关图表数据联动显示

## 响应式适配

项目支持响应式布局：

- 主分辨率: 1920x1080
- 适配分辨率: 1440x900 及以上

## 样式系统

- 统一配色方案（蓝色系，符合城市主题）
- Scss 变量和混合器
- 组件样式隔离
- 全局样式统一管理

## 注意事项

1. 地图数据使用简化版，实际项目中应使用真实的地图 GeoJSON 数据
2. API 接口为示例代码，需要替换为真实的开放 API 地址
3. 项目使用 Element Plus，确保已正确引入样式文件

## 开发规范

- 使用 Vue3 Composition API
- 组件命名采用 PascalCase
- 文件命名采用 PascalCase（组件）或 camelCase（工具函数）
- 代码注释清晰，关键逻辑有说明

## 许可证

本项目仅用于学习交流，禁止商业使用。

# JuniorProjectDefense2025
