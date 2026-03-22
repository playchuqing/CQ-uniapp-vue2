<template>
	<view class="waterfall-wrapper">
		<!-- 空数据提示（支持插槽自定义） -->
		<view v-if="list.length === 0 && !loading && !noMore" class="empty-container">
			<slot name="empty">
				<text class="empty-text">暂无数据~</text>
			</slot>
		</view>

		<!-- 瀑布流核心布局 -->
		<view v-else-if="list.length > 0 || loading" class="waterfall-container">
			<!-- 左列 -->
			<view class="waterfall-column" :id="'left-column'">
				<view class="waterfall-item" v-for="(item, index) in leftColumnList" :key="item[uniqueKey]"
					:data-id="item[uniqueKey]" :id="'waterfall-item-'+item[uniqueKey]" @click="onItemClick(item)">
					<slot name="item" :item="item" :index="index"></slot>
				</view>
			</view>
			<!-- 右列 -->
			<view class="waterfall-column" :id="'right-column'">
				<view class="waterfall-item" v-for="(item, index) in rightColumnList" :key="item[uniqueKey]"
					:data-id="item[uniqueKey]" :id="'waterfall-item-'+item[uniqueKey]" @click="onItemClick(item)">
					<slot name="item" :item="item" :index="index"></slot>
				</view>
			</view>
		</view>

		<!-- 加载中状态（支持插槽自定义） -->
		<view v-if="loading" class="loading-container">
			<slot name="loading">
				<text class="loading-text">加载中...</text>
			</slot>
		</view>

		<!-- 没有更多状态（支持插槽自定义） -->
		<view v-if="noMore && list.length > 0" class="no-more-container">
			<slot name="no-more">
				<text class="no-more-text">没有更多了</text>
			</slot>
		</view>
	</view>
</template>

<script>
export default {
	name: 'WaterfallList',
	props: {
		// 数据源
		list: {
			type: Array,
			required: true,
			default: () => []
		},
		// 列表项唯一标识键名
		uniqueKey: {
			type: String,
			default: 'id'
		},
		// 是否在图片加载后计算真实高度
		calcHeightOnImgLoad: {
			type: Boolean,
			default: true
		},
		// 列表项默认高度（未加载完成时使用）
		defaultItemHeight: {
			type: Number,
			default: 400
		},
		// 是否保留滚动位置
		preserveScroll: {
			type: Boolean,
			default: true
		},
		// 加载中状态（外部控制）
		loading: {
			type: Boolean,
			default: false
		},
		// 没有更多数据状态（外部控制）
		noMore: {
			type: Boolean,
			default: false
		},
		// 新增：手动控制是否在数据修改后重算高度（默认关闭，按需开启）
		needRecalcHeight: {
			type: Boolean,
			default: false
		}
	},
	emits: ['item-click'],
	data() {
		return {
			leftColumnList: [],
			rightColumnList: [],
			leftColumnHeight: 0,
			rightColumnHeight: 0,
			loadedItems: new Set(), // 已计算真实高度的列表项ID集合
			itemHeights: new Map(), // 列表项ID -> 真实高度的映射
			isDistributing: false // 防止并发分发的锁
		};
	},
	watch: {
		list: {
			deep: true,
			immediate: true,
			handler(newVal) {
				if (newVal.length === 0) {
					this.resetWaterfall();
					return;
				}
				const renderedCount = this.leftColumnList.length + this.rightColumnList.length;
				
				if (renderedCount === 0) {
					// 初始渲染：无数据 -> 有数据
					this.initWaterfall(newVal);
				} else if (newVal.length > renderedCount) {
					// 加载更多：有数据 -> 更多数据
					const newItems = newVal.slice(renderedCount);
					this.distributeItems(newItems);
				} else if (newVal.length < renderedCount) {
					// 数据减少：有数据 -> 更少数据（重新初始化）
					this.initWaterfall(newVal);
				} else {
					// 数据不变：仅内部属性修改（如标题、颜色）
					this.syncModifiedItems(newVal);
				}
			}
		}
	},
	beforeUnmount() {
		// 清理缓存，避免内存泄漏
		this.loadedItems.clear();
		this.itemHeights.clear();
	},
	methods: {
		/**
		 * 初始化瀑布流（清空原有数据后重新分发）
		 * @param {Array} list - 完整数据源
		 */
		initWaterfall(list) {
			this.resetWaterfall();
			this.distributeItems([...list]);
		},
		/**
		 * 重置瀑布流状态
		 */
		resetWaterfall() {
			console.log('调用=》resetWaterfall');
			this.leftColumnList = [];
			this.rightColumnList = [];
			this.leftColumnHeight = 0;
			this.rightColumnHeight = 0;
			this.loadedItems.clear();
			this.itemHeights.clear();
			this.isDistributing = false;
		},
		/**
		 * 分发列表项到左右列（按列高平衡原则）
		 * 渐进式分发
		 * @param {Array} items - 待分发的列表项
		 */
		distributeItems(items) {
			if (this.isDistributing || !items.length) return;
			this.isDistributing = true; // 加锁、防止并发

			const distributeNext = () => {
				if (!items.length) {
					this.isDistributing = false; // 解锁
					return;
				}
				const item = items.shift();
				const itemId = item[this.uniqueKey];

				// 分发到较矮的列
				if (this.leftColumnHeight <= this.rightColumnHeight) {
					this.leftColumnList.push(item);
					this.itemHeights.set(itemId, this.defaultItemHeight);
					this.leftColumnHeight += this.defaultItemHeight;
				} else {
					this.rightColumnList.push(item);
					this.itemHeights.set(itemId, this.defaultItemHeight);
					this.rightColumnHeight += this.defaultItemHeight;
				}

				// 分批分发，避免一次性渲染过多DOM导致卡顿
				setTimeout(distributeNext, 30);
			};

			distributeNext();
		},
		/**
		 * 同步修改后的列表项数据（局部更新，避免全量渲染）
		 * @param {Array} newList - 修改后的完整数据源
		 */
		syncModifiedItems(newList) {
			// 构建新数据的映射（uniqueKey -> 最新项），提高匹配效率
			const newItemMap = new Map();
			newList.forEach(item => {
				newItemMap.set(item[this.uniqueKey], item);
			});

			// 局部更新左列数据（仅修改变化的项）
			this.leftColumnList = this.leftColumnList.map(oldItem => {
				const newItem = newItemMap.get(oldItem[this.uniqueKey]);
				return newItem ? { ...newItem } : oldItem; // 浅拷贝保持响应式
			});

			// 局部更新右列数据（仅修改变化的项）
			this.rightColumnList = this.rightColumnList.map(oldItem => {
				const newItem = newItemMap.get(oldItem[this.uniqueKey]);
				return newItem ? { ...newItem } : oldItem;
			});

			// 按需重算高度（外部通过needRecalcHeight控制）
			if (this.calcHeightOnImgLoad && this.needRecalcHeight) {
				this.$nextTick(() => {
					// 只重算变化的项（优化性能）
					const changedItemIds = new Set();
					[...this.leftColumnList, ...this.rightColumnList].forEach(item => {
						const oldItem = [...this.leftColumnList, ...this.rightColumnList].find(
							i => i[this.uniqueKey] === item[this.uniqueKey]
						);
						if (!oldItem || JSON.stringify(oldItem) !== JSON.stringify(item)) {
							changedItemIds.add(item[this.uniqueKey]);
						}
					});
					newList.forEach(item => {
						if (changedItemIds.has(item[this.uniqueKey])) {
							this.calculateItemHeight(item);
						}
					});
				});
			}
		},
		/**
		 * 图片加载完成后触发（用于计算真实高度）
		 * @param {Object} item - 包含图片的列表项
		 */
		onImageLoad(item) {
			if (!this.calcHeightOnImgLoad) return;
			const itemId = item[this.uniqueKey];
			if (this.loadedItems.has(itemId)) return; // 避免重复计算

			this.$nextTick(() => {
				this.calculateItemHeight(item);
			});
		},
		/**
		 * 计算列表项的真实高度并更新列高
		 * @param {Object} item - 待计算高度的列表项
		 */
		calculateItemHeight(item) {
			const itemId = item[this.uniqueKey];
			const query = uni.createSelectorQuery().in(this);

			query.select(`#waterfall-item-${itemId}`).boundingClientRect().exec((res) => {
				if (res && res[0]) {
					const realHeight = res[0].height || this.defaultItemHeight;
					const prevHeight = this.itemHeights.get(itemId) || 0;
					const heightDelta = realHeight - prevHeight; // 高度变化量

					// 更新缓存和列高
					this.itemHeights.set(itemId, realHeight);
					this.loadedItems.add(itemId);

					if (this.leftColumnList.some(i => i[this.uniqueKey] === itemId)) {
						this.leftColumnHeight = Math.max(0, this.leftColumnHeight + heightDelta);
					} else {
						this.rightColumnHeight = Math.max(0, this.rightColumnHeight + heightDelta);
					}
				}
			});
		},
		/**
		 * 列表项点击事件（向外派发事件）
		 * @param {Object} item - 被点击的列表项
		 */
		onItemClick(item) {
			this.$emit('item-click', item);
		}
	}
};
</script>

<style scoped lang="scss">
// 新增外层容器，统一管理所有状态的布局
.waterfall-wrapper {
	width: 100%;
}

// 原有瀑布流样式保留
.waterfall-container {
	display: flex;
	justify-content: space-between;
	gap: 20rpx;
	align-items: flex-start;
	width: 100%;

	.waterfall-column {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}

	.waterfall-item {
		width: 100%;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
		background: #fff;
		transition: opacity 0.2s ease;
	}
}

// 空数据样式
.empty-container {
	width: 100%;
	text-align: center;
	padding: 100rpx 0;
	.empty-text {
		font-size: 28rpx;
		color: #999;
	}
}

// 加载中样式
.loading-container {
	width: 100%;
	text-align: center;
	padding: 40rpx 0;
	.loading-text {
		font-size: 28rpx;
		color: #999;
	}
}

// 没有更多样式
.no-more-container {
	width: 100%;
	text-align: center;
	padding: 40rpx 0;
	.no-more-text {
		font-size: 28rpx;
		color: #999;
	}
}
</style>