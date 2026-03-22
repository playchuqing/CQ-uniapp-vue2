<template>
	<view class="_w-max">
		<view class="_w-max" style="height: 4rpx;position: sticky;top:0;" id="list-header-relative-to"></view>
		<view class="banner">
			<image class="_w-max" src="/static/susu.jpg" mode="widthFix"></image>
		</view>
		<view class="list-container safe-area-bottom">
			<view class="list-header" :class="{'list-header--show':appear}" :style="appear?'background:#f5f5f5;':''">
				待处理
			</view>
			<view class="list-card">
				<!-- 骨架屏（首次加载时显示） -->
				<view class="list-skeleton" v-for="(item, index) in formData.limit" :key="`skeleton-${index}`"
					v-if="loading && list.length === 0"></view>
				<!-- 真实列表 -->
				<view class="list-item" v-for="(item,index) in list" :key="item.id"></view>
			</view>
			<view class="loading" v-if="loading || noMore">
				<text v-if="noMore">没有更多了</text>
				<text v-else>{{formData.page===1?'加载中...':'加载更多...'}}</text>
			</view>
		</view>
		<!-- <view class="footer" :class="{'footer-appear':appear2}"></view> -->
	</view>
</template>

<script>
	import fetchData from '@/utils/fetchData';
	export default {
		data() {
			return {
				observer: null,
				observer2: null,
				formData: {
					page: 1,
					limit: 8
				},
				list: [],
				appear: false,
				appear2: false,
				loading: false,
				noMore: false
			}
		},
		onLoad() {
			this.getList();
		},
		onUnload() {
			// 销毁观察器，避免内存泄漏
			if (this.observer) {
				this.observer.disconnect();
				this.observer = null;
			}
			if (this.observer2) {
				this.observer2.disconnect();
				this.observer2 = null;
			}
		},

		onReady() {
			this.observer = uni.createIntersectionObserver(this);
			this.observer2 = uni.createIntersectionObserver(this);
			const observerRef = this.observer.relativeTo('#list-header-relative-to');
			const observerRef2 = this.observer2.relativeTo('#list-header-relative-to');
			observerRef.observe('.list-header', (res) => {
				console.log(res, 1)
				if (res.intersectionRatio > 0) {
					this.appear = true;
				} else if (res.intersectionRatio === 0 && res.relativeRect.bottom >= 0) {
					this.appear = false;
				}
			});
			// observerRef2.observe('.footer', (res) => {
			// 	console.log(res, 2)
			// 	if (res.intersectionRatio > 0) {
			// 		this.appear2 = true;
			// 	} else {
			// 		this.appear2 = false;
			// 	}
			// })
		},
		onReachBottom() {
			this.getList();
		},
		methods: {
			getList() {
				if (this.noMore || this.loading) return;
				this.loading = true;
				fetchData(this.formData).then(res => {
					console.log(res)
					const newList = res.list || [];
					const newListCount = newList.length;
					if (newListCount === 0 || newListCount < this.formData.limit) {
						this.noMore = true;
						console.log(newListCount === 0 ? '没有列表数据' : '最后一页，没有更多了!');
					} else {
						this.formData.page += 1;
					}
					if (newListCount > 0) {
						this.list = [...this.list, ...newList];
					}
					this.loading = false;
				}).catch(err => {
					this.loading = false;
				})
			}
		},
	}
</script>

<style scoped lang="scss">
	.banner {
		position: sticky;
		top: 0;
		width: 100%;
		height: 500rpx;

		image {
			position: absolute;
			left: 0;
			top: 0;
			width: 100%;
			background: linear-gradient(#ff1e008f, #b100ebd1, #f5f5f5);
		}
	}

	.list-container {
		width: 100%;
		border-radius: 40rpx 40rpx 0 0;
		min-height: 300rpx;
		background-color: #f5f5f5;
		position: relative;

		.list-header {
			width: 100%;
			text-align: center;
			padding: 30rpx 0;
			font-size: 28rpx;
			position: sticky;
			top: 0;
			opacity: 0;
			transform: translateX(-99%);
			transition: 0.3s ease-out;
		}

		.list-header--show {
			opacity: 1;
			transform: translateX(0%);
		}

		.list-card {
			padding: 30rpx;
			padding-top: 50rpx;
			padding-bottom: 0;
			width: 100%;
			display: flex;
			flex-direction: column;
			row-gap: 30rpx;
			.list-item {
				width: 100%;
				height: 220rpx;
				border-radius: 20rpx;
				background-color: #fff;
			}
		}
	}

	.loading {
		width: 100%;
		padding: 20rpx 0;
		font-size: 28rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.footer {
		border-radius: 40rpx 40rpx 0 0;
		position: relative;
		width: 100%;
		height: 100vh;
		background: red;
		margin-top: 250rpx;
	}

	.footer-appear {
		border-radius: 0;
	}

	/* 激光扫动骨架屏样式 */
	.list-skeleton {
		height: 220rpx;
		background: #fff;
		width: 100%;
		border-radius: 8rpx;
		/* 基础背景（浅灰色底） */
		background-color: #f5f5f5;
		/* 核心：渐变光带 + 动画 */
		background: linear-gradient(90deg, hsla(0, 0%, 74.5%, .2) 25%, hsla(0, 0%, 50.6%, .24) 37%, hsla(0, 0%, 74.5%, .2) 63%);
		background-size: 400% 100%;
		animation: skeleton-sweep 1.4s ease infinite;
	}
	
	@keyframes skeleton-sweep {
		0% {
			    background-position: 100% 50%;
		}
		100% {
			    background-position: 0 50%;
		}
	}
</style>