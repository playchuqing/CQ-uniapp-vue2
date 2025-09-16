<template>
	<view class="_w-max _white-bg">
		<view class="charts-box ">
			<qiun-data-charts :ontouch="true" type="line" :opts="opts" :animation="animation" :canvas2d="true" :chartData="chartData" />
		</view>
		<view class="legend">
			<block v-for="(item,index) in legendData" :key="index">
				<view class="legend-item" :class="[item.show?'':'item-hide']" @click="tapLegend(index)">
					<image style="width: 24px;height: 24px;" :src="legendDataImg[index]"></image>
					<view class="item-text">{{item.name}}</view>
				</view>
			</block>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'ChartComponent',
		data() {
			return {
				chartData: {
					categories: [],
					series: []
				},
				legendData: [],
				legendDataImg: ['/static/svg/葡萄.svg', '/static/svg/菠萝.svg', '/static/svg/奇异果.svg'],
				animation: true,
				opts: {
					"enableScroll":true,
					"type": "line",
					"padding": [15, 10, 0, 15],
					"xAxis": {
						"disableGrid": true,
						"scrollShow":true,
						"itemCount":4,
					},
					"yAxis": {
						"gridType": "dash",
						"dashLength": 2,
					},
					"legend": {
						"show": false
					},
					"extra": {
						"line": {
							"type": "curve",
							"width": 2
						},
					}
				}
			};
		},
		onReady() {
			this.getServerData();
		},
		methods: {
			/**
			 * 从服务器获取图表数据
			 */
			getServerData() {
				// 模拟从服务器获取数据时的延时
				setTimeout(() => {
					try {
						// 模拟服务器返回数据
						const serverData = {
							"categories": ["2016", "2017", "2018", "2019", "2020", "2021"],
							"series": [{
								"name": "成交量A",
								"show": true,
								"data": [35, 8, 25, 37, 4, 20]
							}, {
								"name": "成交量B",
								"show": true,
								"data": [70, 40, 65, 100, 44, 68]
							}, {
								"name": "成交量C",
								"show": true,
								"data": [100, 80, 95, 150, 112, 132]
							}]
						};
						
						// 使用对象扩展运算符替代JSON序列化/反序列化，提高性能
						this.chartData = { ...serverData };
						this.legendData = [...serverData.series];
					} catch (error) {
						console.error('数据处理错误:', error);
						// 可以在这里添加错误提示逻辑
					}
				}, 500);
			},
			
			/**
			 * 点击图例切换数据系列显示状态
			 * @param {Number} index - 图例索引
			 */
			tapLegend(index) {
				// 关闭动画避免切换时的闪烁
				this.animation = false;
				
				// 切换显示状态
				this.legendData[index].show = !this.legendData[index].show;
				
				// 高效更新图表数据
				this.chartData = {
					...this.chartData,
					series: [...this.legendData]
				};
				
				// 在下一次DOM更新后恢复动画效果
				this.$nextTick(() => {
					setTimeout(() => {
						this.animation = true;
					}, 50);
				});
			}
		}
	};
</script>


<style scoped>
	.charts-box {
		width: 100%;
		height: 300px;
	}

	.legend {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}

	.legend-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		margin: 0 2px;
	}

	.item-text {
		line-height: 24px;
		color: black;
	}

	.item-hide {
		filter: grayscale(100%);
	}

	.item-hide .item-text {
		color: #AAAAAA;
	}
</style>