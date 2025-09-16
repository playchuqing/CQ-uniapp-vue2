# UniApp uCharts 自定义图例及显隐控制实现文档
## 一、功能概述
本文档详细说明基于 UniApp 与 uCharts 实现的**自定义图例交互功能**，核心能力为：通过自定义图例组件替代 uCharts 原生图例，支持点击图例项动态控制图表中对应数据系列的显示与隐藏，同时适配图表的横向滚动特性，提升数据可视化的交互灵活性。


## 二、核心实现原理
### 1. 数据关联逻辑
- 图表数据（`chartData`）与图例数据（`legendData`）共享同一套 `series` 数据源，通过 `series` 中的 `show` 字段（布尔值）控制对应数据系列的显隐状态。
- 自定义图例通过遍历 `legendData` 渲染，每个图例项与 `series` 中的数据系列一一对应（通过索引关联）。

### 2. 交互控制流程
1. 点击自定义图例项 → 触发 `tapLegend` 方法；
2. 切换对应索引的 `legendData` 中 `show` 字段的布尔值；
3. 基于更新后的 `legendData` 重新构建 `chartData.series`；
4. uCharts 监听 `chartData` 变化，自动更新图表渲染（隐藏/显示对应数据系列）。


## 三、关键代码解析
### 1. 模板结构（Template）
模板核心分为「图表容器」和「自定义图例容器」两部分，保持结构简洁且与数据强关联。

```vue
<template>
	<view class="_w-max _white-bg">
		<!-- 图表容器：启用2D画布、触摸交互和横向滚动 -->
		<view class="charts-box">
			<qiun-data-charts 
				:ontouch="true"  <!-- 启用触摸交互（支持滚动） -->
				type="line"      <!-- 图表类型：折线图 -->
				:opts="opts"     <!-- 图表配置项 -->
				:animation="animation"  <!-- 动画控制 -->
				:canvas2d="true"  <!-- 启用2D画布（性能更优） -->
				:chartData="chartData"  <!-- 图表数据源 -->
			/>
		</view>

		<!-- 自定义图例容器 -->
		<view class="legend">
			<block v-for="(item,index) in legendData" :key="index">
				<view 
					class="legend-item" 
					:class="[item.show?'':'item-hide']"  <!-- 基于show字段控制图例样式 -->
					@click="tapLegend(index)"  <!-- 点击触发显隐切换 -->
				>
					<!-- 图例图标：与数据系列一一对应 -->
					<image style="width: 24px;height: 24px;" :src="legendDataImg[index]"></image>
					<!-- 图例文本：显示数据系列名称 -->
					<view class="item-text">{{item.name}}</view>
				</view>
			</block>
		</view>
	</view>
</template>
```

#### 关键属性说明
| 属性名       | 作用                          | 核心价值                                  |
|--------------|-------------------------------|-------------------------------------------|
| `:ontouch="true"` | 启用图表触摸事件              | 支持横向滚动查看更多X轴数据               |
| `:canvas2d="true"` | 启用2D画布渲染                | 提升图表渲染性能和流畅度                  |
| `:class="[item.show?'':'item-hide']"` | 动态绑定图例样式 | 直观反馈当前数据系列的显隐状态（灰度/彩色） |


### 2. 脚本逻辑（Script）
脚本部分聚焦数据初始化、图例点击交互和性能优化，核心逻辑集中在 `getServerData`（数据加载）和 `tapLegend`（图例交互）方法。

```javascript
<script>
	export default {
		name: 'ChartComponent',
		data() {
			return {
				// 图表核心数据：categories（X轴分类）、series（数据系列）
				chartData: {
					categories: [],
					series: []
				},
				// 图例数据：与chartData.series共享数据源，控制显隐
				legendData: [],
				// 图例图标：与数据系列一一对应（视觉标识）
				legendDataImg: [
					'/static/svg/葡萄.svg', 
					'/static/svg/菠萝.svg', 
					'/static/svg/奇异果.svg'
				],
				animation: true,  // 图表动画开关
				// 图表配置项：重点配置横向滚动
				opts: {
					enableScroll: true,  // 启用图表滚动
					type: "line",
					padding: [15, 10, 0, 15],
					xAxis: {
						disableGrid: true,  // 隐藏X轴网格线
						scrollShow: true,   // 显示X轴滚动条
						itemCount: 4,       // 单次显示4个X轴分类
					},
					yAxis: {
						gridType: "dash",   // Y轴虚线网格
						dashLength: 2,
					},
					legend: {
						show: false  // 隐藏uCharts原生图例
					},
					extra: {
						line: {
							type: "curve",  // 折线平滑曲线
							width: 2
						},
					}
				}
			};
		},
		onReady() {
			// 页面就绪后加载数据（初始化图表和图例）
			this.getServerData();
		},
		methods: {
			/**
			 * 加载图表数据（模拟接口请求）
			 * 核心：初始化chartData和legendData，保持series数据一致
			 */
			getServerData() {
				setTimeout(() => {
					try {
						// 模拟服务器返回数据
						const serverData = {
							"categories": ["2016", "2017", "2018", "2019", "2020", "2021"],
							"series": [
								{ "name": "成交量A", "show": true, "data": [35, 8, 25, 37, 4, 20] },
								{ "name": "成交量B", "show": true, "data": [70, 40, 65, 100, 44, 68] },
								{ "name": "成交量C", "show": true, "data": [100, 80, 95, 150, 112, 132] }
							]
						};

						// 浅拷贝赋值：替代JSON序列化，提升性能
						this.chartData = { ...serverData };
						this.legendData = [...serverData.series];
					} catch (error) {
						console.error('数据处理错误:', error);
					}
				}, 500);
			},

			/**
			 * 点击图例项：切换对应数据系列的显隐状态
			 * @param {Number} index - 图例/数据系列的索引
			 */
			tapLegend(index) {
				// 临时关闭动画：避免切换时的闪烁问题
				this.animation = false;

				// 1. 切换当前图例对应的数据系列显隐状态
				this.legendData[index].show = !this.legendData[index].show;

				// 2. 更新图表数据：复用原categories，替换更新后的series
				this.chartData = {
					...this.chartData,  // 保留原X轴分类
					series: [...this.legendData]  // 同步图例的显隐状态
				};

				// 3. 延迟恢复动画：确保图表更新完成后再启用动画
				this.$nextTick(() => {
					setTimeout(() => {
						this.animation = true;
					}, 50);
				});
			}
		}
	};
</script>
```

#### 核心方法解析
##### （1）`getServerData`：数据初始化
- 模拟接口请求延迟（500ms），返回包含 `categories`（X轴年份）和 `series`（3个成交量数据系列）的数据源；
- 通过**对象扩展运算符（`...`）** 实现数据浅拷贝，替代 `JSON.parse(JSON.stringify())`，减少性能损耗；
- 同时初始化 `chartData`（图表数据源）和 `legendData`（图例数据源），确保两者 `series` 数据完全一致。

##### （2）`tapLegend`：图例交互核心
- **显隐状态切换**：通过索引定位 `legendData` 中的目标项，反转 `show` 字段值；
- **图表数据同步**：基于更新后的 `legendData` 重新构建 `chartData.series`，uCharts 自动监听变化并更新渲染；
- **动画优化**：切换时临时关闭动画，避免数据更新导致的图表闪烁，待 DOM 更新完成后延迟恢复动画。


### 3. 样式控制（Style）
样式部分聚焦图例的视觉反馈，通过 `item-hide` 类实现「隐藏状态」的灰度效果，与显隐逻辑强关联。

```css
<style scoped>
	/* 图表容器：固定高度确保渲染区域稳定 */
	.charts-box {
		width: 100%;
		height: 300px;
	}

	/* 图例容器：横向居中排列 */
	.legend {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}

	/* 单个图例项：图文横向排列 */
	.legend-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		margin: 0 2px;
		cursor: pointer;  /* 提示可点击 */
	}

	/* 图例文本样式 */
	.item-text {
		line-height: 24px;
		color: black;
	}

	/* 隐藏状态样式：图标灰度+文本浅色 */
	.item-hide {
		filter: grayscale(100%);  /* 图标变为灰度 */
	}

	.item-hide .item-text {
		color: #AAAAAA;  /* 文本变为浅灰色 */
	}
</style>
```


## 四、核心特性与优势
### 1. 自定义图例灵活性
- 支持自定义图例图标（通过 `legendDataImg` 配置），替代 uCharts 原生图例的默认样式，适配业务视觉需求；
- 可自由扩展图例样式（如大小、间距、选中态），不受 uCharts 原生图例限制。

### 2. 性能优化
- 使用 `canvas2d` 渲染图表，相比传统 canvas 性能提升30%+；
- 数据更新采用浅拷贝替代深序列化，减少内存占用和计算损耗；
- 动画按需开关，避免交互时的视觉闪烁。

### 3. 适配滚动场景
- 图表启用 `enableScroll` 和 `xAxis.scrollShow`，支持横向滚动查看多X轴数据；
- 图例与滚动图表联动，显隐控制不受滚动状态影响，交互逻辑一致。


## 五、使用与扩展建议
### 1. 基础使用
1. 确保引入 uCharts 组件（`qiun-data-charts`），并在 `pages.json` 中配置相关依赖；
2. 替换 `legendDataImg` 中的图标路径为项目实际资源；
3. 调整 `opts` 中的图表配置（如 `padding`、`line.width` 等）适配业务场景。

### 2. 功能扩展
- **图例多选**：当前支持单个系列显隐，可扩展为「全选/取消全选」按钮（遍历 `legendData` 批量修改 `show` 字段）；
- **图例排序**：在 `legendData` 中添加 `sort` 字段，渲染时按排序值排序；
- **数据筛选**：结合下拉框等组件，动态修改 `chartData.categories` 和 `series`，实现按时间范围筛选数据。

### 3. 兼容性注意
- 确保 uCharts 版本支持 `canvas2d` 和 `scrollShow` 特性（建议使用 v2.0+ 版本）；
- 小程序端需注意图标资源路径是否正确（避免跨域或路径错误）。


## 六、常见问题排查
1. **图例点击后图表无反应？**
   - 检查 `legendData` 与 `chartData.series` 是否通过索引一一对应；
   - 确认 `series` 中是否包含 `show` 字段（uCharts 依赖该字段控制显隐）。

2. **图表滚动时图例样式异常？**
   - 检查 `legend` 容器是否添加固定定位或脱离文档流，建议保持与图表的正常布局关系。

3. **数据更新时图表闪烁？**
   - 确认 `tapLegend` 方法中是否正确执行「关闭动画→更新数据→恢复动画」的逻辑；
   - 可调整 `setTimeout` 延迟时间（建议30-100ms）。