<template>
	<view class="_w-max _pos-rel">
		<!-- 搜索栏 -->
		<view class="search-container">
			<view class="input-section">
				<view class="input-container">
					<view class="input-box">
						<view class="iconfont-trip trip-sousuo" style="color: #999;margin-right: 4rpx;"></view>
						<input class="_font-12 _flex-1" type="text" v-model="formData.keyword" placeholder-class="input-placeholder"
							placeholder="搜索">
					</view>
				</view>
			</view>
		</view>
		
		<!-- 酒店列表 -->
		<view class="hotel-list _pad-bottom-30">
			<view class="hotel-item-card" v-for="_ in list" :key="_">
				<view class="thumb">
					<image src="https://picsum.photos/100/140" mode="aspectFill"></image>
				</view>
				<view class="hotel-info">
					<view class="title _line-2">
						星河-度假美宿(湄洲岛国家旅游度假区总店)
					</view>
					<view class="hotel-score">
						<view class="score">
							<view class="score-label">
								4.8
							</view>
							非常棒
						</view>
						<view class="comment-or-collect">
							<view class="comment-count">128评论</view>·
							<view class="collect-count">586收藏</view>
						</view>
					</view>
					<view class="_mar-top-5 _grey-99 _font-12">
						距您1.3公里
					</view>
					<view class="tag">
						<view class="tag-item">免费停车</view>
						<view class="tag-item">机器人服务</view>
						<view class="tag-item">可做饭</view>
					</view>
					<view class="_mar-top-10 _flex-row-bet-mid">
						<text class="_grey-99 _font-12">1000+预定</text>
						<text class="_b _font-16 _b" style="color: #FF1310;">
							<text class="_grey-99 _font-12" style="font-weight: normal;text-decoration: line-through;">¥398</text>
							<text class="_font-12">¥</text>298起
						</text>
					</view>
				</view>
			</view>
			
			<!-- 加载中状态 -->
			<view v-if="loading" class="loading-container">
				<text class="loading-text">加载中...</text>
			</view>
			
			<!-- 没有更多状态 -->
			<view v-if="noMore && list.length > 0" class="no-more-container">
				<text class="no-more-text">没有更多了</text>
			</view>
			
			<!-- 空内容 -->
			<view class="_w-max" v-if="list.length === 0 && !loading && !noMore">
				<emptyPage></emptyPage>
			</view>
		</view>
	</view>
</template>

<script>
	import fetchData from '@/utils/fetchData';
	import emptyPage from '@/components/emptyPageTwo.vue';
	
	export default {
		components: {
			emptyPage
		},
		data() {
			return {
				formData: {
					keyword: ''
				},
				list: [],
				searchTimer: null, // 防抖定时器
				currentPage: 1,
				pageSize: 10,
				loading: false,
				noMore: false,
				totalCount: 60
			}
		},
		onLoad() {
			uni.setNavigationBarTitle({
				title: '福州'
			})
			// this.initData();
		},
		watch: {
			'formData.keyword'(newVal, oldVal) {
				if (newVal.trim() !== oldVal.trim()) {
					this.debounceSearch(newVal);
				}
			}
		},
		onReachBottom() {
			if (this.loading || this.noMore) return;
			this.loadMore();
		},
		methods: {
			initData() {
				this.fetchOrderList();
			},
			
			loadMore() {
				if (this.noMore || this.loading) return;
				this.currentPage++;
				this.fetchOrderList(true);
			},
			
			async fetchOrderList(isLoadMore = false) {
				this.loading = true;
				
				try {
					const res = await fetchData({
						page: this.currentPage,
						limit: this.pageSize,
						totalCount: this.totalCount,
						delay: 1000
					});
					
					if (isLoadMore) {
						this.list = [...this.list, ...res.list];
					} else {
						this.list = res.list;
					}
					
					this.totalCount = res.totalCount;
					this.noMore = this.list.length >= this.totalCount;
				} catch (err) {
					uni.showToast({
						title: err.message || '获取数据失败',
						icon: 'none'
					});
					if (isLoadMore) {
						this.currentPage--;
					}
				} finally {
					this.loading = false;
				}
			},
			
			resetAndFetch() {
				this.currentPage = 1;
				this.noMore = false;
				this.list = [];
				this.fetchOrderList();
			},
			
			debounceSearch(value) {
				if (this.searchTimer) {
					clearTimeout(this.searchTimer);
				}
				this.searchTimer = setTimeout(() => {
					this.resetAndFetch();
				}, 500);
			}
		}
	}
</script>

<style>
	page {
		background: #fff !important;
	}
</style>

<style scoped lang="scss">
	.search-container {
		width: 100%;
		position: sticky;
		position: -webkit-sticky;
		top: 0;
		.input-section {
			position: relative;
			z-index: 10;
			background-color: #fff;
			padding: 30rpx 30rpx 30rpx;

			.input-container {
				width: 100%;
				height: 84rpx;
				border-radius: 200rpx;
				background: #f5f5f5;
				display: flex;
				align-items: center;

				.input-box {
					flex: 1;
					display: flex;
					align-items: center;
					padding: 0 20rpx;
					height: inherit;
					position: relative;
				}
			}
		}
	}

	.hotel-list {
		width: 100%;
		background-color: #fff;
		.hotel-item-card {
			width: 100%;
			padding: 20rpx 28rpx;
			border-bottom: 2rpx solid #eee;
			display: flex;
			column-gap: 20rpx;
			overflow: hidden;
			&:last-child {
				border-bottom: none;
			}
			.thumb {
				width: 200rpx;
				height: 280rpx;
				flex-shrink: 0;
				image {
					width: 100%;
					height: 100%;
					border-radius: 20rpx;
				}
			}
			.hotel-info {
				flex: 1;
				overflow: hidden;
				.title {
					font-size: 28rpx;
					color: #333;
				}
				.hotel-score {
					margin-top: 12rpx;
					display: flex;
					align-items: center;
					font-size: 24rpx;
				
					.score {
						display: flex;
						align-items: center;
						column-gap: 8rpx;
				
						.score-label {
							color: #fff;
							background-color: #FF711C;
							border-radius: 4px 4px 10px 4px;
							min-width: 60rpx;
							height: 36rpx;
							display: flex;
							align-items: center;
							justify-content: center;
						}
				
						color: #FF711C;
					}
					.comment-or-collect {
						display: flex;
						align-items: center;
						margin-left: 10rpx;
						color: #999;
					}
				}
				.tag {
					margin-top: 10rpx;
					display: flex;
					flex-wrap: wrap;
					column-gap: 10rpx;
					.tag-item {
						border-radius: 8rpx;
						color: var(--primary);
						font-size: 20rpx;
						border: 2rpx solid var(--primary);
						padding: 2rpx 8rpx;
					}
				}
			}
		}
	}
	
	.loading-container {
		width: 100%;
		text-align: center;
		padding: 40rpx 0;
		.loading-text {
			font-size: 28rpx;
			color: #999;
		}
	}
	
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