<template>
	<page-meta :page-style="openBoard ? 'overflow:hidden' : 'overflow:visible'" />
	<view class="container">
		<view class="li-container">
			<view class="title">
				<view>请在下方签名(点击下方空白处签名)</view>
			</view>
			<view class="content" @click="agree()">
				<view class="img-view" :style="imgUrl?'border: 1rpx dashed #cfcfcf;':''">
					<image @click.stop="previewImage(imgUrl)" v-show="imgUrl" :src="imgUrl" mode="aspectFit"></image>
					<view class="del-img-btn" v-if="imgUrl" @click.stop="imgUrl = ''">
						<view class="iconfont icon-guanbi"></view>
					</view>
				</view>
			</view>
		</view>
		<!-- 签名板 -->
		<view class="draw-board-page-container" @click.stop
			:style="openBoard?'transform: translateY(0);':'transform: translateY(100vh);'">
			<view style="width: 100%;height: 100%;z-index: 100;position: absolute;" v-if="show_action"
				@click="(()=>{show_action = false;penSizePopup = false})"></view>
			<view class="_w-max _pad-y-5 _flex-row-bet-mid _border-bottom _pad-x-15 _pos-rel"
				style="border-color: #ececec;background-color: #fff;z-index: 200;">
				<view class="iconfont icon-guanbi" @click="closeBoard" style="font-size: 38rpx;"></view>
				<view class="_flex-1 _flex-row-bet-mid">
					<view class="_flex-1 _flex-row-center-mid">
						<view class="iconfont icon-fanhui1 _pad-10" @click="onClick('undo')"></view>
						<view class="iconfont icon-duihao _pad-10" @click="onClick('save')"></view>
					</view>
					<view class="_flex-row-center-mid _pad-10" @click="action()">
						<view class="iconfont icon-gengduo" style="font-size: 38rpx;transform: rotate(90deg);"></view>
					</view>
				</view>
				<view class="_w-180 _pos-abs _white-bg _pad-x-15 popupBarw" style=""
					:style="show_action?'transform: scale(1);z-index:999;':'transform: scale(0);'">
					<view class="_w-max _pad-y-15 _font-16 _pos-rel" @click.stop="onClick('clear')">
						清空
					</view>
					<view class="_w-max _pad-y-15 _font-16 _pos-rel _flex-row-bet-mid" @click.stop="showPenSize()">
						<view>笔触大小</view>
						<view style="background-color: #333;border-radius: 50%;"
							:style="{width:BoardConfig.penSize+'px',height:BoardConfig.penSize+'px'}"></view>
					</view>
				</view>
				<!-- 笔触大小 -->
				<view class="_w-max _pad-15" @click.stop v-if="penSizePopup"
					style="position: fixed;bottom: 0;left: 0;padding-bottom: 50rpx;">
					<view class="_w-max">
						<slider :value="BoardConfig.penSize" block-size="18" activeColor="#000" block-color="#000"
							:min="2" :max="10" :step="2" @change="sliderChange" />
					</view>
				</view>
			</view>
			<view class="_w-max _flex-1" style="background-color: #ffffff">
				<view class="_w-max _h-max">
					<l-signature class="_w-max _h-max" ref="signatureRef" disableScroll :penColor="BoardConfig.penColor"
						:penSize="BoardConfig.penSize" :openSmooth="BoardConfig.openSmooth">
					</l-signature>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				openBoard: false,
				BoardConfig: {
					penColor: '#000',
					penSize: 4,
					openSmooth: true
				},
				penSizePopupTimer: null,
				show_action: false,
				penSizePopup: false,
				imgUrl: '',
				penSize: 2,
			}
		},
		onLoad() {

		},
		watch: {
			penSizePopup: function(e) {
				// console.log(e);
			}
		},
		onShow() {

		},
		onReachBottom() {

		},
		computed: {
			style: function() {
				return `bottom: 6rpx;right: 6rpx;font-size: 20rpx;color: #999`
			}
		},
		methods: {
			agree() {
				this.IsShow = true;
				uni.showLoading({
					title: '加载签名画板...',
					mask: true
				})
				setTimeout(() => {
					this.openBoard = true;
					uni.hideLoading();
				}, 1000);
			},
			closeBoard() {
				this.openBoard = false;
				this.onClick('close');
			},
			onClick(type) {
				let that = this;
				if (type == 'save') {
					uni.showModal({
						title: '确认',
						content: '确认完成签名',
						success: function(res) {
							if (res.confirm) {
								that.$refs.signatureRef.canvasToTempFilePath({
									quality: 0.8,
									success: (res) => {
										if (res.isEmpty) {
											that.$util.Tips({
												title: '未检测出签名区域内容'
											})
											return;
										}
										that.$refs.signatureRef['clear']();
										that.uploadImage(res.tempFilePath);
									}
								})
							} else if (res.cancel) {
								console.log('用户点击取消');
							}
						}
					});
				}
				if (that.$refs.signatureRef) {
					if (type == 'undo') {
						that.$refs.signatureRef['undo']();
					}
					if (type == 'clear') {
						that.$refs.signatureRef['clear']();
						that.show_action = false;
						that.$util.Tips({
							title: '签名区域清空'
						})
					}
					if (type == 'close') {
						that.$refs.signatureRef['clear']();
						that.show_action = false;
					}
				}
			},
			action() {
				let that = this;
				this.show_action = !this.show_action;
			},
			//笔触大小
			sliderChange: function(e) {
				let that = this;
				if (that.penSizePopupTimer) {
					clearTimeout(that.penSizePopupTimer);
				}
				that.BoardConfig.penSize = e.detail.value;
				uni.showToast({
					title: '笔触大小:' + e.detail.value,
					duration: 500,
					icon: 'none'
				});
				if (e.detail.value) {
					that.penSizePopupTimer = setTimeout(() => {
						that.penSizePopup = false;
					}, 3000);
				}
			},
			//笔触大小
			showPenSize() {
				this.penSizePopup = true;
			},
			uploadImage(tempImgUrl) {
				this.imgUrl = tempImgUrl;
				this.closeBoard();
				// let that = this;
				// let opt = {
				// 	url: 'upload/image',
				// 	fileType: 'image',
				// 	name: 'pics',
				// };
				// let uploadUrl = opt.url;
				// let fileType = opt.fileType;
				// let inputName = opt.name;
				// uni.showLoading({
				// 	title: '生成签名...',
				// 	mask: true
				// });
				// uni.uploadFile({
				// 	url: HTTP_REQUEST_URL + '/api/' + uploadUrl,
				// 	filePath: tempImgUrl || '',
				// 	fileType: fileType,
				// 	name: inputName,
				// 	formData: {
				// 		'filename': inputName
				// 	},
				// 	header: {
				// 		// #ifdef MP
				// 		"Content-Type": "multipart/form-data",
				// 		// #endif
				// 		[TOKENNAME]: 'Bearer ' + store.state.app.token
				// 	},
				// 	success: function(res) {
				// 		uni.hideLoading();
				// 		let data = res.data ? JSON.parse(res.data) : {};
				// 		that.imgUrl = data.data.url;
				// 		that.closeBoard();
				// 	},
				// 	fail: function(res) {
				// 		uni.hideLoading();
				// 		that.closeBoard();
				// 	}
				// });
			},
			previewImage(url) {
				uni.previewImage({
					urls: [url]
				})
			},
		}
	}
</script>

<style scoped lang="scss">
	.container {
		width: 100%;
		color: #333;
		padding-bottom: 103px;

		.li-container {
			width: 100%;
			background-color: #ffffff;
			.title {
				border-bottom: 1rpx solid #eee;
				padding-left: 20rpx;
				padding-top: 30rpx;
				padding-bottom: 30rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;
			}

			.content {
				width: 100%;
				height: 180px;
				display: flex;
				flex-direction: row;
				justify-content: center;
				align-items: center;

				.img-view {
					width: 215px;
					height: 100px;
					position: relative;

					image {
						width: 100%;
						height: 100%;
					}

					.del-img-btn {
						display: flex;
						flex-direction: row;
						justify-content: center;
						align-items: center;
						position: absolute;
						width: 60rpx;
						height: 60rpx;
						background: #e7e7e7;
						border-radius: 50%;
						top: -30rpx;
						right: -30rpx;
					}
				}
			}
		}
	}

	.li {
		border-bottom: 1rpx solid;
		border-color: #eeeeee;

		&:last-child {
			border-bottom: none;
		}
	}

	.draw-board-page-container {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 100vh;
		background-color: #ffffff;
		z-index: 999;
		transition: all 0.3s;
		display: flex;
		flex-direction: column;
	}

	.popupBarw {
		border-radius: 20rpx;
		right: 30rpx;
		top: calc(100% + 30rpx);
		box-shadow: 3px 3px 8px 0 rgba(0, 0, 0, .2);
		transition: all 0.3s;
		transform-origin: right top;
	}


</style>