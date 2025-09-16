<template>
	<view class="">
		<!-- 自定义头部 -->
		<view class="header_nav">
			<view class="status_bar" :style="{height:recHeight+'px'}"></view><!-- 状态栏 -->
			<view class="header_title"
				:style="{height:titleBarHeight+'px',top:recHeight+'px',lineHeight:titleBarHeight +'px'}">
				<!-- 顶部导航栏 -->
				<navigator open-type="navigateBack" class="iconfont-cq cq-fanhui"
					style="font-size: 36rpx;position: absolute;left: 0;padding: 0rpx 30rpx;z-index: 99;color: #000;">
				</navigator>
				<view style="color: #000;font-size: 36rpx;position: relative;display: flex;
				align-items: center;
				justify-content: center;">DiyNavBar</view>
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
		<view class="main" :style="{height:`calc(100vh - ${headerHeight?headerHeight + 'px':windowTop +'px'})`}">
			<view class="header-cate" style="width: 100%;height: 95px;background-color: #fff;margin-bottom: 2rpx;flex-shrink: 0	;">
			</view>
			<view class="main-body-container">
				<scroll-view class="left-navs" scroll-y="true" :scroll-top="offsetTop" scroll-with-animation
					:style="'--nav-offsetTop:'+offsetTop+'px;--nav-w:' + navW +'px;--nav-h:'+navH + 'px;'+'height:calc(100vh - 95px - '+headerHeight+'px)'">
					<view class="_check"></view>
					<view class="nav" :class="{'_check-color':item.status == status}" :id="'nav-'+index"
						v-for="(item,index) in navs" :key="index" :data-status="item.status" @tap="touchend">
						{{item.name}}
					</view>
				</scroll-view>
				<view class="right-content">132123</view>
			</view>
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
				opacity: 1,

				navs: [{
						name: '动作冒险',
						status: 10
					},
					{
						name: '休闲益智',
						status: 20
					},
					{
						name: '角色扮演',
						status: 30
					},
					{
						name: '传奇换皮',
						status: 40
					},
					{
						name: '直播带货',
						status: 50
					},
					{
						name: '动作冒险',
						status: 60
					},
					{
						name: '休闲益智',
						status: 70
					},
					{
						name: '角色扮演',
						status: 80
					},
					{
						name: '传奇换皮',
						status: 90
					},
					{
						name: '直播带货',
						status: 100
					},
					{
						name:'传奇换皮',
						status: 110
					},
					{
						name: '直播带货',
						status: 120
					}
				],
				offsetTop: 0,
				navW: 0,
				navH: 0,
				status: 10
			}
		},
		onLoad(option) {
			uni.hideTabBar();
			// #ifdef MP-WEIXIN || MP
			this.MenuButtonHeight = uni.getMenuButtonBoundingClientRect().height; //小胶囊高度
			this.MenuButtonTop = uni.getMenuButtonBoundingClientRect().top; //顶部距离
			// #endif
			this.getPhoneInfo();
			let status = option.status || 10;
			this.status = status;
			this.initialize(status);
		},
		onPageScroll(e) {
			// let opacity = (e.scrollTop * 0.01).toFixed(1);
			// if(opacity>=1) {
			// 	this.opacity = 1;
			// }else {
			// 	this.opacity = opacity;
			// }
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
			initialize(status) {
				let that = this;
				let _num = 0;
				for (let i = 0; i < that.navs.length; i++) {
					if (status == that.navs[i].status) {
						that.status = that.navs[i].status;
						_num = i;
					}
				}
				uni.createSelectorQuery().select('#' + 'nav-' + _num).boundingClientRect(data => {
					console.log(data, 1999);
					console.log(parseInt(data.height));
					console.log(parseInt(data.width))
					let featerPaddingLeft = 15;
					that.navW = parseInt(data.width);
					that.navH = parseInt(data.height);
					// 固定高度的偏移量
					// that.offsetTop = parseInt(data.height) * _num;
					//不固定高度的偏移量
					that.offsetTop = parseInt(data.top) - 95;
					that.status = status;
				}).exec();
			},
			touchend: function(e) {
				this.offsetTop = e.currentTarget.offsetTop;
				this.status = e.currentTarget.dataset.status;
				let that = this;
				uni.createSelectorQuery().select('#' + e.currentTarget.id).boundingClientRect(data => {
					console.log(parseInt(data.height), 1);
					console.log(parseInt(data.width))
					that.navW = parseInt(data.width);
					that.navH = parseInt(data.height);
				}).exec();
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
		width: 100%;
		position: relative;
		display: flex;
		flex-direction: column;

		.main-body-container {
			width: 100%;
			flex: 1;
			display: flex;

			// padding-bottom 底部导航栏 + 底部预留间距
			// padding-bottom: 196rpx;
			.left-navs {
				width: 168rpx;
				// height: 100%;
				display: flex;
				flex-direction: column;
				position: relative;
				// padding-bottom: 176rpx;
				._check {
					position: absolute;
					width: 100%;
					height: var(--nav-h);
					top: var(--nav-offsetTop);
					left: 0;
					background: #ffffff;

					&:before {
						content: '';
						background-color: #ffffff;
						width: 40rpx;
						height: 40rpx;
						position: absolute;
						right: 0;
						transform: translateY(-100%);
						z-index: 10;
						background: radial-gradient(at -20% -20%, transparent 70.5%, #fff 0.5%);
						// mask: radial-gradient(at 0% 0%,transparent 90%,#fff 0%);
						// -webkit-mask: radial-gradient(at 0% 0%,transparent 90%,#fff 0%);
					}

					&::after {
						content: '';
						background-color: #ffffff;
						width: 40rpx;
						height: 40rpx;
						position: absolute;
						right: 0;
						bottom: 0;
						transform: translateY(100%);
						z-index: 10;
						background: radial-gradient(at -20% 120%, transparent 70.5%, #fff 0.5%);
					}
				}

				.nav {
					font-size: 28rpx;
					color: #888888;
					width: 100%;
					padding: 34rpx 0;
					display: flex;
					align-items: center;
					justify-content: center;
					position: relative;
					box-sizing: border-box;
				}

				._check-color {
					color: #388E53;

					&:before {
						content: '';
						width: 12rpx;
						height: 40%;
						border-radius: 20%;
						background-color: #388E53;
						position: absolute;
						left: -6rpx;
					}
				}
			}

			.right-content {
				flex: 1;
				height: 100%;
				background-color: #fff;
			}
		}
	}
</style>