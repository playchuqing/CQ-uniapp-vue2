<template>
	<view class="_w-max _pad-5" style="display: flex; height: 600rpx;">
		<!-- 左侧分类列表 -->
		<view class="left-category" style="width: 200rpx; height: 100%; border-right: 4rpx solid #048a76; overflow-y: auto;">
			<view 
				class="left-item" 
				:key="category.id" 
				v-for="category in categoryList"
				:class="{ active: activeCategoryId === category.id }"
				@click="scrollToCategory(category.id)"
				style="height: 80rpx; line-height: 80rpx; text-align: center; border-bottom: 2rpx solid #86aaa4; color: #032448;"
			>
				{{ category.name }}
			</view>
		</view>

		<!-- 右侧内容区域 -->
		<view class="right-content" style="flex: 1; height: 100%;">
			<view class="_w-max _over-hid _border-radius-5" style="border: 4rpx solid #00676d; height: 100%;">
				<view class="_w-max _border-radius-5" style="border: 4rpx solid #86aaa4; height: 100%;">
					<view class="_w-max _border-radius-5"
						style="border: 4rpx solid #048a76;border-bottom: none;border-right: none; height: 100%;">
						
						<!-- 滚动视图 -->
						<scroll-view 
							ref="rightScroll"
							id="scroll-view" 
							class="_w-max _font-16"
							style="height: 100%;background: #00d5d8;"
							scroll-y
							@scroll="onScroll"
							scroll-with-animation
							:scroll-top="scrollTopVal"
						>
							<!-- 循环渲染分类父项 + 子商品 -->
							<view 
								class="category-item" 
								:id="`category_${category.id}`" 
								:key="category.id" 
								v-for="category in categoryList"
							>
								<!-- 分类标题（吸顶的目标元素） -->
								<view class="category-title sticky-header" style="border-bottom: 2rpx solid #fff; height: 100rpx; line-height: 100rpx; padding: 0 30rpx;">
									<view style="color: #032448;letter-spacing: 2rpx;">{{ category.name }}</view>
								</view>
								
								<!-- 子商品列表 -->
								<view class="product-list" style="padding: 10rpx 20rpx;">
									<view 
										class="product-item" 
										:key="product.id" 
										v-for="product in category.products"
										style="height: 80rpx; line-height: 80rpx;padding: 0 10rpx; color: #032448;"
									>
										{{ product.name }} - ¥{{ product.price }}
									</view>
								</view>
							</view>
						</scroll-view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			stickyId: '', // 当前吸顶的分类ID
			categoryPositions: {}, // 存储每个分类相对于scroll-view的滚动值
			scrollTop: 0, // 滚动距离
			activeCategoryId: 1, // 左侧高亮的分类ID（默认第一个）
			scrollTopVal: 0, // 右侧滚动视图的滚动值（用于点击左侧滚动）
			scrollViewTop: 0, // scroll-view自身的top值（用于计算相对位置）
			// 分类+子商品数据源
			categoryList: [
				{
					id: 1,
					name: '项目1',
					products: [
						{ id: 101, name: '商品1-1', price: 19.9 },
						{ id: 102, name: '商品1-2', price: 29.9 },
						{ id: 103, name: '商品1-3', price: 39.9 }
					]
				},
				{
					id: 2,
					name: '项目2',
					products: [
						{ id: 201, name: '商品2-1', price: 49.9 },
						{ id: 202, name: '商品2-2', price: 59.9 }
					]
				},
				{
					id: 3,
					name: '项目3',
					products: [
						{ id: 301, name: '商品3-1', price: 69.9 },
						{ id: 302, name: '商品3-2', price: 79.9 },
						{ id: 303, name: '商品3-3', price: 89.9 },
						{ id: 304, name: '商品3-4', price: 99.9 }
					]
				},
				{
					id: 4,
					name: '项目4',
					products: [
						{ id: 401, name: '商品4-1', price: 109.9 }
					]
				}
			]
		}
	},
	onReady() {
		// 延迟获取位置（确保DOM完全渲染）
		setTimeout(() => {
			this.getScrollViewPosition();
			this.getCategoryPositions();
		}, 100);
	},
	methods: {
		/**
		 * 获取scroll-view自身的top值（相对于视口）
		 */
		getScrollViewPosition() {
			const that = this;
			uni.createSelectorQuery().in(this).select('#scroll-view')
				.boundingClientRect(rect => {
					if (rect) {
						that.scrollViewTop = rect.top;
					}
				}).exec();
		},
		
		/**
		 * 获取所有分类相对于scroll-view的滚动位置（修复核心）
		 */
		getCategoryPositions() {
			const that = this;
			this.categoryList.forEach(category => {
				uni.createSelectorQuery().in(this).select(`#category_${category.id}`)
					.boundingClientRect(rect => {
						if (rect && that.scrollViewTop) {
							// 计算分类相对于scroll-view的滚动值（绝对top - scroll-view的top）
							that.categoryPositions[`category_${category.id}`] = rect.top - that.scrollViewTop;
						}
					}).exec();
			});
		},
		
		/**
		 * 监听右侧滚动事件：同步左侧高亮分类 + 更新吸顶ID
		 */
		onScroll(e) {
			const scrollTop = e.detail.scrollTop;
			this.scrollTop = scrollTop;
			
			// 1. 计算当前吸顶分类（优化判断逻辑，取最后一个满足条件的分类）
			let currentStickyId = '';
			const sortedKeys = Object.keys(this.categoryPositions).sort((a, b) => {
				return this.categoryPositions[a] - this.categoryPositions[b];
			});
			
			for (let i = sortedKeys.length - 1; i >= 0; i--) {
				const id = sortedKeys[i];
				const top = this.categoryPositions[id];
				if (top <= scrollTop) {
					currentStickyId = id;
					break;
				}
			}
			
			if (currentStickyId && this.stickyId !== currentStickyId) {
				this.stickyId = currentStickyId;
			}
			
			// 2. 同步左侧高亮分类
			if (currentStickyId) {
				const activeId = Number(currentStickyId.replace('category_', ''));
				if (this.activeCategoryId !== activeId) {
					this.activeCategoryId = activeId;
				}
			}
		},
		
		/**
		 * 左侧分类点击事件：精准滚动到对应分类位置
		 */
		scrollToCategory(categoryId) {
			// 1. 更新左侧高亮
			this.activeCategoryId = categoryId;
			
			// 2. 精准计算滚动距离（修复点击bug）
			const targetKey = `category_${categoryId}`;
			if (this.categoryPositions[targetKey] !== undefined) {
				// 滚动到分类顶部（吸顶标题会自动吸附，无需减高度）
				this.scrollTopVal = this.categoryPositions[targetKey];
				
				// 防止滚动后触发onScroll覆盖高亮（加短暂锁）
				this.isClickScroll = true;
				setTimeout(() => {
					this.isClickScroll = false;
				}, 300);
			}
		},
		
		/**
		 * 根据吸顶ID获取分类名称
		 */
		getCategoryName(stickyId) {
			if (!stickyId) return '';
			const categoryId = stickyId.replace('category_', '');
			const category = this.categoryList.find(item => item.id == categoryId);
			return category ? category.name : '';
		}
	}
}
</script>

<style scoped lang="scss">
/* 吸顶样式：固定在scroll-view内部顶部 */
.sticky-header {
	position: sticky;
	top: 0;
	z-index: 1;
	background-color: #00d5d8;
}

/* 分类项容器 */
.category-item {
	width: 100%;
	box-sizing: border-box;
	&:last-child {
		min-height: 600rpx;// 最后一个最小高度是容器高度,不要写死
	}
}

/* 左侧分类激活样式 */
.left-item.active {
	background-color: #048a76;
	color: #fff !important;
}
</style>