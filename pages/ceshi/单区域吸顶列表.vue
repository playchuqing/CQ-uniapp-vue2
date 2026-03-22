<template>
	<view class="_w-max _pad-5">
		<view class="_w-max _over-hid _border-radius-5" style="border: 4rpx solid #00676d;">
			<view class="_w-max _border-radius-5" style="border: 4rpx solid #86aaa4;">
				<view class="_w-max _border-radius-5"
					style="border: 4rpx solid #048a76;border-bottom: none;border-right: none;">
					
					<!-- 分类吸顶容器 -->
					<!-- <view 
						class="sticky-header _font-16"
						v-if="stickyId"
						style="background: #00d5d8; border-bottom: 2rpx solid #fff; height: 100rpx; line-height: 100rpx; padding: 0 30rpx; color: #032448; letter-spacing: 2rpx;"
					>
						{{ getCategoryName(stickyId) }}
					</view> -->
					
					<!-- 滚动视图 -->
					<scroll-view 
						id="scroll-view" 
						class="_w-max _font-16"
						style="height: 500rpx;background: #00d5d8;"
						scroll-y
						@scroll="onScroll"
						scroll-with-animation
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
</template>

<script>
export default {
	data() {
		return {
			stickyId: '', // 当前吸顶的分类ID
			categoryPositions: {}, // 存储每个分类的位置信息
			scrollTop: 0, // 滚动距离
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
		// 页面渲染完成后获取所有分类的位置
		this.getCategoryPositions();
	},
	methods: {
		/**
		 * 获取所有分类的位置信息（top值）
		 */
		getCategoryPositions() {
			const that = this;
			// 循环获取每个分类的位置
			this.categoryList.forEach(category => {
				uni.createSelectorQuery().in(this).select(`#category_${category.id}`)
					.boundingClientRect(rect => {
						if (rect) {
							that.categoryPositions[`category_${category.id}`] = rect.top;
						}
					}).exec();
			});
		},
		
		/**
		 * 监听滚动事件，计算当前吸顶分类
		 */
		onScroll(e) {
			const scrollTop = e.detail.scrollTop;
			this.scrollTop = scrollTop;
			
			// 遍历分类位置，找到当前需要吸顶的分类
			let currentStickyId = '';
			Object.keys(this.categoryPositions).forEach(id => {
				const top = this.categoryPositions[id];
				// 分类顶部滚动到可视区顶部时触发吸顶
				if (top - scrollTop <= 0) {
					currentStickyId = id;
				}
			});
			
			// 更新吸顶ID，避免频繁更新
			if (currentStickyId && this.stickyId !== currentStickyId) {
				this.stickyId = currentStickyId;
				console.log('当前吸顶分类：', this.stickyId);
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
</style>