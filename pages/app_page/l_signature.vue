<template>
	<view class="page-container">
		<HeaderBar
			ref="header-bar"
			class="header-bar"
			BarTitle="签名页"
			:Config="{
				indexBgHid: true,
				backgroundColor: '#fff',
				color:'#333'
			}"
		/>
		<view class="container">
			<view class="tips">
				<image src="/pages/yuxin/static/zhuyi.png" mode="widthFix"></image>
				<text>请使用正楷体进行签名</text>
			</view>
			<view class="close-btn">
				<button @click="closePage">关闭</button>
			</view>
			<view class="signature-area" :style="{height:innerHeight+'px'}">
				<view class="inner" >
					<l-signature v-if="innerHeight" ref="signatureRef" disableScroll :penColor="'#000'" :penSize="4"
						:openSmooth="true"></l-signature>
				</view>
			</view>
			<view class="footer-container">
				<button @click="undoSignature">撤回</button>
				<button @click="clearSignature">清空</button>
				<button @click="confirmSignature">确认</button>
			</view>
		</view>
	</view>
</template>

<script>
	// import {
	// 	TOKENNAME,
	// 	HTTP_REQUEST_URL
	// } from '../../config/app.js';
	import HeaderBar from '@/components/HeaderBar/index.vue';
	export default {
		components:{
			HeaderBar
		},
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
				innerHeight: null,
				ImgUrl: ''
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
			// let opacity = (e.scrollTop * 0.01).toFixed(1);
			// if (opacity >= 1) {
			// 	this.opacity = 1;
			// } else {
			// 	this.opacity = opacity;
			// }
		},
		onShow() {},
		onReady() {
			this.$nextTick(() => {
				this.getInnerHeight()
			})
		},
		methods: {
			getInnerHeight() {
				uni.createSelectorQuery().in(this)
					.select('.signature-area')
					.boundingClientRect(rect => {
						if (rect) {
							this.innerHeight = rect.height
							console.log('inner高度:', this.innerHeight)
						}
					})
					.exec()
			},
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
			closePage() {
				const eventChannel = this.getOpenerEventChannel();
				eventChannel.emit('getSignature', this.ImgUrl);
				uni.navigateBack();
			},
			undoSignature() {
				if (this.$refs.signatureRef) {
					this.$refs.signatureRef.undo();
				}
			},
			clearSignature() {
				if (this.$refs.signatureRef) {
					this.$refs.signatureRef.clear();
					uni.showToast({
						title: '签名区域已清空',
						icon: 'none'
					});
				}
			},
			confirmSignature() {
				let that = this;
				uni.showModal({
					title: '确认',
					content: '确认完成签名',
					success: function(res) {
						if (res.confirm) {
							that.$refs.signatureRef.canvasToTempFilePath({
								quality: 0.8,
								success: (res) => {
									if (res.isEmpty) {
										uni.showToast({
											title: '未检测出签名区域内容',
											icon: 'none'
										});
										return;
									}
									that.$refs.signatureRef.clear();
									// that.uploadImage(res.tempFilePath);
								}
							});
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			},
			uploadImage(tempImgUrl) {
				this.ImgUrl = tempImgUrl;
				// this.closePage();
				// 这里可以添加实际的上传逻辑
				let that = this;
				let opt = {
					url: 'upload/image',
					fileType: 'image',
					name: 'pics',
				};
				let uploadUrl = opt.url;
				let fileType = opt.fileType;
				let inputName = opt.name;
				uni.showLoading({
					title: '生成签名...',
					mask: true
				});
				uni.uploadFile({
					url: HTTP_REQUEST_URL + '/api/' + uploadUrl,
					filePath: tempImgUrl || '',
					fileType: fileType,
					name: inputName,
					formData: {
						'filename': inputName
					},
					header: {
						// #ifdef MP
						"Content-Type": "multipart/form-data",
						// #endif
						[TOKENNAME]: 'Bearer ' + that.$store.state.app.token
					},
					success: function(res) {
						uni.hideLoading();
						let data = res.data ? JSON.parse(res.data) : {};
						that.ImgUrl = data.data.url;
						console.log("成功回调", that.ImgUrl);
						that.closePage();
					},
					fail: function(res) {
						console.log("失败回调", that.ImgUrl);
						uni.hideLoading();
						that.closePage();
					}
				});
			}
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
		color: #fff;
	}

	.header_title .title {
		color: #fff;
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
		overflow: hidden;
	}

	.header_nav .img .bg {
		height: 100%;
		background: linear-gradient(88.91deg, rgba(116, 192, 40, 1) 1.28%, rgba(58, 178, 52, 1) 99.05%);
	}

	.index-bg {
		width: 100%;
		flex-shrink: 0;
		// background-color: #fff;
	}

	.page-container {
		width: 100%;
		height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.container {
		flex: 1;
		background-color: #fff;
		display: flex;
		flex-direction: column;

		.tips {
			background-color: #fff1f1;
			display: flex;
			align-items: center;
			padding: 16rpx 30rpx;

			image {
				margin-right: 10rpx;
				width: 32rpx;
				height: 32rpx;
			}

			text {
				font-size: 26rpx;
				color: #f00;
			}
		}

		.close-btn {
			padding: 0 30rpx;
			margin: 30rpx 0;
			width: 100%;

			button {
				width: 100%;
				border-radius: 200rpx;
				background: #f00;
				color: #fff;
				height: 88rpx;
				font-size: 30rpx;
				line-height: 88rpx;
				text-align: center;
			}
		}

		.signature-area {
			flex: 1;
			box-sizing: border-box;
			padding: 0 30rpx;
			padding-bottom: 30rpx;

			.inner {
				width: 100%;
				height: 100%;
				border: 2rpx dashed #B0B0B0;
				position: relative;

				&::before {
					content: '签名区域';
					color: #D9D9D9;
					font-size: 52rpx;
					display: block;
					position: absolute;
					top: 50%;
					left: 50%;
					transform: translate(-50%, -50%) rotate(90deg);
					letter-spacing: 4rpx;
					pointer-events: none;
					user-select: none;
				}
			}
		}

		.footer-container {
			box-shadow: 0px -2px 13px 0px rgba(0, 0, 0, 0.07);
			background-color: #fff;
			padding: 30rpx 30rpx 50rpx;
			

			button {
				width: 100%;
				border-radius: 200rpx;
				height: 88rpx;
				font-size: 30rpx;
				line-height: 88rpx;
				text-align: center;
				background-color: #fff;
				border: 2rpx solid #f00;

				&:nth-child(1),
				&:nth-child(2) {
					color: #f00;
					margin-bottom: 20rpx;
				}

				&:nth-child(3) {
					color: #fff;
					background-color: #f00;
				}
			}
		}
	}
</style>