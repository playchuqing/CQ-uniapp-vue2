<template>
	<view class="">
		<!-- 自定义头部 -->
		<view class="header_nav">
			<view class="status_bar" :style="{height:recHeight+'px'}"></view><!-- 状态栏 -->
			<view class="header_title" :style="{height:titleBarHeight+'px',top:recHeight+'px',lineHeight:titleBarHeight +'px'}">
				<!-- 顶部导航栏 -->
				<navigator open-type="navigateBack" class="iconfont-cq cq-fanhui back"></navigator>
				<view class="title">DiyNavBar</view>
			</view>
			<!-- #ifdef H5 || APP -->
			<view class="img" :style="{height:titleBarHeight + recHeight +'px',opacity:opacity}">
				<!-- <image style="width: 100%;" src="../../static/susu.jpg" mode="widthFix"></image> -->
			</view>
			<!-- #endif -->
			<!-- #ifdef MP-WEIXIN -->
			<view class="img" :style="{height:headerHeight+'px',opacity:opacity}">
				<!-- <image style="width: 100%;" src="../../static/susu.jpg" mode="widthFix"></image> -->
			</view>
			<!-- #endif -->
		</view>
		<!-- #ifdef H5 || APP -->
		<view class="index-bg" :style="{height:titleBarHeight + recHeight +'px'}">
			<!-- <image style="width: 100%;" src="../../static/susu.jpg" mode="widthFix"></image> -->
		</view>
		<!-- #endif -->
		<!-- #ifdef MP-WEIXIN -->
		<view class="index-bg" :style="{height:headerHeight+'px'}">
			<!-- <image style="width: 100%;" src="../../static/susu.jpg" mode="widthFix"></image> -->
		</view>
		<!-- #endif -->
		<view class="main">
			<view class="img-box">
				<image src="@/static/huahuo.jpg" mode="widthFix"></image>
			</view>
		</view>
		<view class="footer">
			适配APP H5 小程序
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				recHeight: '', //状态栏高度
				titleBarHeight: 0, //顶部标题栏高度 //h5默认44
				// #ifdef MP-WEIXIN || MP
				MenuButtonHeight: '', //小胶囊高度
				MenuButtonTop: '', //顶部距离
				// #endif
				headerHeight: '', //头部总高度
				// #ifdef H5 || APP
				windowTop: 0, //H5头部高度
				// #endif
				opacity: 0,
			}
		},
		onLoad() {
			uni.hideTabBar();
			// #ifdef MP-WEIXIN || MP
			this.MenuButtonHeight = uni.getMenuButtonBoundingClientRect().height; //小胶囊高度
			this.MenuButtonTop = uni.getMenuButtonBoundingClientRect().top; //顶部距离
			// #endif
			this.getPhoneInfo();
		},
		onPageScroll(e) {
			let opacity = (e.scrollTop * 0.01).toFixed(1);
			if (opacity >= 1) {
				this.opacity = 1;
			} else {
				this.opacity = opacity;
			}
		},
		onShow() {

		},
		methods: {
			// 顶部导航栏 配置
			getPhoneInfo() {
				let that = this;
				//小程序 配置
				uni.getSystemInfo({
					success(res) {
						console.log(res)
						that.recHeight = res.statusBarHeight; //获取状态栏高度
						// #ifdef MP-WEIXIN ||MP
						that.titleBarHeight = (that.MenuButtonHeight + (that.MenuButtonTop - res.statusBarHeight) *
							2);
						that.headerHeight = (res.statusBarHeight) + (that.MenuButtonHeight + (that.MenuButtonTop -
							res.statusBarHeight) * 2);
						// #endif
						// #ifdef H5 || APP
						that.windowTop = res.windowTop;
						that.titleBarHeight = 44;
						// #endif
					}
				})
			},
		}
	}
</script>

<style scoped lang="scss">
	.header_nav {
		position: fixed;
		top: 0;
		width: 100%;
		z-index: 999;
		//顶部导航栏
	}

	.header_nav .status_bar {
		width: 100%;
		position: fixed;
		// background-color: #fff;
	}

	.header_nav .header_title {
		width: 100%;
		position: relative;
		z-index: 99;
		// background-color: #fff;
	}

	.header_title .cq-fanhui {
		font-size: 36rpx;
	}

	.header_title .back {
		position: absolute;
		left: 0;
		padding: 0rpx 30rpx;
		z-index: 99;
		color: #000;
	}

	.header_title .title {
		color: #000;
		font-size: 36rpx;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.header_nav .img {
		position: absolute;
		top: 0;
		z-index: 10;
		width: 100%;
		background-color: #fff;
		overflow: hidden;
	}

	.index-bg {
		width: 100%;
		// background-color: #fff;
	}

	.main {
		display: flex;
		position: relative;
		justify-content: center;
		height: 2000px;

		.img-box {
			margin-top: 30px;
			width: 80%;

			image {
				width: 100%;
				display: block;
				border-radius: 30rpx;
				outline: 20rpx solid rgba(163, 225, 236, .6);
				outline-offset: -20rpx;
			}
		}
	}
</style>