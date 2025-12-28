# 项目开发说明文档

## 项目概述

本项目是一个基于 Vue3 + ECharts 的城市生活数字化大屏系统，展示城市各项数据指标的实时可视化。

## 技术实现要点

### 1. Vue3 核心特性应用

#### 组合式 API (Composition API)
- 所有组件均使用 `<script setup>` 语法糖
- 使用 `ref`、`reactive` 管理响应式数据
- 使用 `computed` 实现计算属性
- 使用 `watch` 监听数据变化
- 使用 `onMounted`、`onUnmounted` 生命周期钩子

#### 组件通信方式（3种）

1. **Props + defineProps**（父子组件传值）
   - 位置：所有图表组件接收 `title`、`data`、`width`、`height` 等 props
   - 示例：`LineChart` 组件通过 props 接收数据

2. **Provide/Inject**（跨层级组件通信）
   - 位置：`DashboardScreen.vue` 中 provide store，子组件可通过 inject 获取
   - 示例：`provide('dashboardStore', store)`

3. **Pinia**（全局状态管理）
   - 位置：`src/store/index.js`
   - 功能：管理全局数据、区域切换、时间范围切换
   - 使用：所有组件通过 `useDashboardStore()` 访问

### 2. ECharts 可视化实现

#### 图表类型（5+种）

1. **折线图 (LineChart)** - 趋势类
   - 展示24小时交通流量趋势
   - 支持平滑曲线、区域填充

2. **柱状图 (BarChart)** - 对比类
   - 展示人口分布、环境质量对比
   - 支持横向和纵向两种模式

3. **饼图 (PieChart)** - 占比类
   - 展示能源消耗占比
   - 支持环形图（内外半径）

4. **雷达图 (RadarChart)**
   - 展示环境指标多维数据
   - 多维度对比分析

5. **漏斗图 (FunnelChart)**
   - 展示人口年龄分布
   - 支持排序和标签显示

6. **地图 (MapChart)**
   - 展示城市区域分布（使用散点图模拟）
   - 支持区域切换、数据联动

#### 交互功能（2+种）

1. **鼠标悬浮数据弹窗 (Tooltip)**
   - 所有图表均支持 tooltip
   - 自定义格式化显示

2. **图例切换 (Legend)**
   - 饼图、雷达图支持图例切换
   - 点击图例可显示/隐藏数据系列

3. **地图区域点击交互**
   - 地图组件支持点击区域
   - 区域切换下拉选择
   - 数据联动更新

### 3. 工程化封装

#### 目录结构规范

```
src/
├── api/              # API 接口封装
├── assets/           # 静态资源
├── components/       # 组件目录（8个独立组件）
├── data/             # 模拟数据（JSON格式，50+条）
├── store/            # Pinia 状态管理
├── style/            # 全局样式（Scss）
├── utils/            # 工具函数
└── views/            # 页面视图
```

#### 工具封装

1. **ECharts 全局组件封装** (`EchartsChart.vue`)
   - 统一的图表渲染接口
   - 自动处理窗口大小调整
   - 生命周期管理（onMounted 初始化，onUnmounted 销毁）

2. **数据格式化工具** (`utils/format.js`)
   - `formatNumber`: 数字千分位格式化
   - `formatDate`: 日期时间格式化
   - `formatPercent`: 百分比格式化

3. **Axios 封装** (`utils/axios.js`)
   - 统一请求拦截器
   - 统一响应拦截器
   - 错误处理

4. **ECharts 配置工具** (`utils/echarts.js`)
   - 统一配色方案
   - 基础配置模板
   - 地图配置模板

#### 样式封装

- `variables.scss`: Scss 变量（颜色、字体、间距）
- `mixin.scss`: Scss 混合器（flex-center、text-ellipsis 等）
- `index.scss`: 全局样式（卡片样式、滚动条样式）
- 组件样式隔离（scoped）

### 4. 组件拆分（8个独立组件）

1. **DashboardHeader** - 头部标题组件
2. **StatCard** - 统计卡片组件（通用组件）
3. **EchartsChart** - ECharts 全局组件封装（通用组件）
4. **LineChart** - 折线图组件（专用组件）
5. **BarChart** - 柱状图组件（专用组件）
6. **PieChart** - 饼图组件（专用组件）
7. **RadarChart** - 雷达图组件（专用组件）
8. **FunnelChart** - 漏斗图组件（专用组件）
9. **MapChart** - 地图组件（专用组件）

### 5. 数据管理

#### 模拟数据（JSON格式，50+条）

- `cityData.json`: 16条城市各区数据
- `trafficData.json`: 48条交通流量数据
- `environmentData.json`: 16条环境监测数据
- `energyData.json`: 5条能源消耗数据
- `populationData.json`: 5条人口分布数据

**总计：90条数据**

#### API 对接

- `src/api/index.js` 中预留了真实 API 接口
- 可对接天气 API、人口普查 API 等开放接口
- 当前使用模拟数据，可切换为真实 API

### 6. 数据联动

1. **区域联动**
   - 地图组件切换区域
   - 环境数据自动更新
   - 其他相关图表同步更新

2. **时间联动**
   - 切换时间范围
   - 交通流量数据自动更新

3. **图表联动**
   - 地图点击区域
   - 相关统计卡片数据更新

### 7. 响应式适配

- 主分辨率：1920x1080
- 适配分辨率：1440x900 及以上
- 使用 CSS Grid 布局
- 媒体查询适配不同屏幕

### 8. 视觉风格

- 统一配色：蓝色系（符合城市主题）
- 卡片样式：半透明背景、边框光效
- 字体：Microsoft YaHei
- 间距：统一的间距系统
- 阴影：统一的光影效果

## 项目运行

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问：http://localhost:3000

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目亮点

1. ✅ **完整的 Vue3 特性应用**：组合式 API、setup 语法糖、响应式系统
2. ✅ **规范的工程化封装**：工具函数、组件封装、样式模块化
3. ✅ **丰富的图表类型**：6种图表类型，涵盖趋势、占比、对比三类
4. ✅ **完善的交互功能**：tooltip、legend、地图交互
5. ✅ **数据联动机制**：区域联动、时间联动、图表联动
6. ✅ **响应式布局**：支持多种分辨率适配
7. ✅ **代码规范**：清晰的目录结构、注释完善

## 注意事项

1. 地图可视化使用了简化的散点图模拟，实际项目中应使用真实的地图 GeoJSON 数据
2. API 接口为示例代码，需要替换为真实的开放 API 地址和密钥
3. 项目使用 Element Plus UI 组件库，确保样式正确引入
4. 所有数据均为模拟数据，实际项目中应对接真实数据源

## 评分对照

| 评分维度 | 实现情况 |
|---------|---------|
| 视觉实现 | ✅ 6种图表类型、交互功能完整、数据动态更新 |
| Vue3 核心特性 | ✅ 组件拆分合理、3种通信方式、工程化封装完善 |
| 数据交互 | ✅ 数据请求封装、数据联动实现、API接口预留 |
| 视觉与交互体验 | ✅ 响应式布局、统一视觉风格、交互响应及时 |
| 文档与演示 | ✅ 完整说明文档、代码注释规范 |

