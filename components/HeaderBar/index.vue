<script>
	export default {
    name: 'HeaderBar',
		props: {
			Config: {
				type: Object,
				default () {
					return {
						indexBgHid: false,
						backgroundColor: '#fff',
						color: '#333333',
						bgUrl: ''
					}
				}
			},
			homePath: {
				type: String,
				default: '/pages/index/home'
			},
			scrollTop:{
				type: Number,
				default: 0
			},
			title: {
				type: String,
				default: null
			},
			showbgImg: {
				type: Boolean,
				default: false
			},
			OpacityScroll: {
				type: Boolean,
				default: false
			}, //开启后，滑动一定距离显示顶部导航栏背景
			Back: {
				type: Boolean,
				default: true
			}
		},
		data() {
			return {
				recHeight: '', //状态栏高度
				titleBarHeight: 0, //顶部标题栏高度 //h5默认44
				// #ifdef MP-WEIXIN || MP
				MenuButtonHeight: '', //小胶囊高度
				MenuButtonTop: '', //顶部距离
				// #endif
				headerHeight: 88, //头部总高度
				// #ifdef H5 || APP
				windowTop: 88, //H5头部高度
				// #endif
				opacity: 0,
				page_count: 1
			}
		},
		created() {
			if (!this.OpacityScroll) {
				this.opacity = 1;
			}
			uni.hideTabBar();
			// #ifdef MP-WEIXIN || MP
			this.MenuButtonHeight = uni.getMenuButtonBoundingClientRect().height; //小胶囊高度
			this.MenuButtonTop = uni.getMenuButtonBoundingClientRect().top; //顶部距离
			// #endif
			this.getPhoneInfo();
			const pages = getCurrentPages();
			this.page_count = pages.length;
		},
		onShow() {

		},
		onReachBottom() {

		},
		watch:{
			scrollTop:{
				handler(val,oldVal) {
					if (this.OpacityScroll) {
						let opacity = val;
						if (opacity >= 1) {
							this.opacity = 1;
						} else {
							this.opacity = opacity;
						}
					}
				},
				immediate:true
			}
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
			goBack() {
				let that = this;
				if (that.page_count == 1) {
					uni.switchTab({
						url: that.homePath,
						fail() {
							uni.reLaunch({
								url: that.homePath
							})
						},
					})
				} else {
					uni.navigateBack();
				}
			}
		}
	}
</script>

<template>
  <view class="nav-bar-header">
    <!-- 自定义头部 -->
    <view class="header_nav">
      <view class="status_bar" :style="{height:recHeight+'px'}"></view><!-- 状态栏 -->
      <view class="header_title"
            :style="{height:titleBarHeight+'px',top:recHeight+'px',lineHeight:titleBarHeight +'px'}">
        <!-- 顶部导航栏 -->
        <slot>
        	<view v-if="Back" open-type="navigateBack"
        			class="icon"
        	      :class="{'iconfont-cq cq-xiaochengxufanhui _pad-right-15 _left':page_count>1,'iconfont-cq cq-xiaochengxufanhuishouyeanniu _b _home':page_count<=1}" :style="[{color:Config.color,'--home-height':titleBarHeight+'px'},Config.backgroundColor === 'transparent'?{textShadow: '0px 0px 2px rgba(0, 0, 0, 0.92)'}:{}]"
        	      style="font-size: 36rpx;position: absolute;z-index: 99;color: #000;"
        	      @click="goBack"></view>
        	<view :style="[{color:Config.color},Config.backgroundColor === 'transparent'?{textShadow: '2px 2px 6px rgb(0 0 0)'}:{}]"
        	      style="font-size: 36rpx;position: relative;display: flex;align-items: center;justify-content: center;">
        	  <text v-if="title">{{title}}</text>
        	</view>
        </slot>
      </view>
      <!-- #ifdef H5 || APP -->
      <view class="img"
            :style="{height:titleBarHeight + recHeight +'px',opacity:opacity,background:Config.backgroundColor}">
        <image v-if="showbgImg && !OpacityScroll" style="width: 100%;" :src="Config.bgUrl" mode="widthFix"></image>
      </view>
      <!-- #endif -->
      <!-- #ifdef MP-WEIXIN -->
      <view class="img"
            :style="{height:headerHeight+'px',opacity:opacity,background:Config.backgroundColor}">
        <image v-if="showbgImg && !OpacityScroll" style="width: 100%;" :src="Config.bgUrl" mode="widthFix"></image>
      </view>
      <!-- #endif -->
    </view>
    <!-- #ifdef H5 || APP -->
    <view class="index-bg" :class="{'index-bg-hid':Config.indexBgHid}"
          :style="{height:titleBarHeight + recHeight +'px'}">
      <image v-if="showbgImg" style="width: 100%;" :src="Config.bgUrl" mode="widthFix"></image>
    </view>
    <!-- #endif -->
    <!-- #ifdef MP-WEIXIN -->
    <view class="index-bg" :class="{'index-bg-hid':Config.indexBgHid}" :style="{height:headerHeight+'px'}">
      <image v-if="showbgImg" style="width: 100%;" :src="Config.bgUrl" mode="widthFix"></image>
    </view>
    <!-- #endif -->
  </view>
</template>

<style scoped lang="scss">
	.nav-bar-header {
		width: 100%;
	}

	.header_nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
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
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 99;
		// background-color: #fff;
	}

	.header_nav .img {
		position: absolute;
		top: 0;
		z-index: 10;
		width: 100%;
		left: 0;
		overflow: hidden;
	}

	.index-bg {
		width: 100%;
		// background-color: #fff;
	}

	.index-bg-hid {
		overflow: hidden;
	}
	.icon {
		border-radius: 50%;
		font-size: 24rpx;
		left: 30rpx;
		width: calc(var(--home-height) - 8px);
		height: calc(var(--home-height) - 8px);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	._home {
		background: rgba(0, 0, 0, 0.1);
	}
</style>
