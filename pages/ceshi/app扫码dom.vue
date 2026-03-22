<template>
	<view>
		<view id="barCodeBox" class="scan-box" v-show="isScanBoxVisible"></view>

		<view class="control-btn-group">
			<button class="control-btn open-btn" @click="openScan" v-if="!isScanBoxVisible">打开扫码</button>
			<button class="control-btn close-btn" @click="closeScan" v-else>关闭扫码</button>

			<button class="control-btn" @click="toggleFlash" :disabled="!isScanBoxVisible || isStoring">
				{{ isFlashOn ? '关闭闪光灯' : '打开闪光灯' }}
			</button>
		</view>

		<view class="scan-record" v-if="list.length > 0">
			<view class="record-title">扫码记录：</view>
			<view class="record-item" v-for="(item, index) in list" :key="index">
				{{ index + 1 }}. {{ item.code }} - {{ item.time }}
			</view>
		</view>
	</view>
</template>

<script>
	let webView = null
	let barcode = null

	export default {
		data() {
			return {
				list: [],
				isScanning: false,
				isFlashOn: false,
				scannedCodes: new Set(),
				isStoring: false,
				isScanBoxVisible: false
			}
		},

		onBackPress() {
			this.closeScan()
			return false
		},

		beforeDestroy() {
			this.closeScan()
		},

		methods: {
			openScan() {
				if (this.isScanBoxVisible) return

				try {
					webView = plus.webview.open(
						'',
						'barCodeBox', {
							top: '70px',
							width: '100%',
							height: '300px'
						}
					)

					barcode = plus.barcode.create(
						'barcode',
						[plus.barcode.QR], {
							top: '0px',
							left: '0px',
							width: '100%',
							height: '300px',
							position: 'static',
							scanbarColor: '#f1c01f',
							frameColor: '#c0ff01'
						}
					)

					barcode.onmarked = (type, result) => {
						if (!result || this.isStoring || !this.isScanBoxVisible) return

						// 重复扫码处理
						if (this.scannedCodes.has(result)) {
							barcode.cancel();
							// uni.showToast({ title: '该订单重复', icon: 'none' })
							uni.showModal({
								title: '提示',
								content: '该订单重复',
								showCancel: false,
								success: function(res) {
									if (res.confirm) {
										barcode.start();
									}
								}
							});
							return
						}

						this.handleScanSuccess(result)
					}

					barcode.onerror = (error) => {
						console.log('扫码错误:', error)
						uni.showToast({
							title: '扫码失败',
							icon: 'none'
						})
						this.isScanning = false
					}

					plus.webview.getWebviewById('barCodeBox').append(barcode)

					this.isScanBoxVisible = true

					// 自动开始扫码
					this.startScan()

					uni.showToast({
						title: '扫码已打开',
						icon: 'success'
					})
				} catch (e) {
					console.log('打开扫码失败:', e)
					uni.showToast({
						title: '打开扫码失败',
						icon: 'none'
					})
				}
			},

			closeScan() {
				if (!this.isScanBoxVisible) return

				this.cancelScan()

				if (webView) {
					try {
						plus.webview.close('barCodeBox')
						webView = null
					} catch (e) {
						console.log('关闭webview失败:', e)
					}
				}

				if (barcode) {
					try {
						barcode.close()
						barcode = null
					} catch (e) {
						console.log('关闭扫码控件失败:', e)
					}
				}

				this.isScanBoxVisible = false
				this.isFlashOn = false
				this.isStoring = false

				uni.showToast({
					title: '扫码已关闭',
					icon: 'none'
				})
			},

			startScan() {
				if (this.isStoring) return

				if (!barcode) {
					uni.showToast({
						title: '扫码控件未初始化',
						icon: 'none'
					})
					return
				}

				try {
					this.isScanning = true
					barcode.start()
				} catch (e) {
					console.log('启动扫码失败:', e)
					uni.showToast({
						title: '启动扫码失败',
						icon: 'none'
					})
					this.isScanning = false
				}
			},

			cancelScan() {
				if (this.isStoring) return

				if (!barcode || !this.isScanning) return

				try {
					barcode.cancel()
					this.isScanning = false
				} catch (e) {
					console.log('取消扫码失败:', e)
				}
			},

			toggleFlash() {
				if (this.isStoring || !this.isScanBoxVisible) return

				if (!barcode) {
					uni.showToast({
						title: '扫码控件未初始化',
						icon: 'none'
					})
					return
				}

				try {
					this.isFlashOn = !this.isFlashOn
					barcode.setFlash(this.isFlashOn)
					uni.showToast({
						title: this.isFlashOn ? '闪光灯已打开' : '闪光灯已关闭',
						icon: 'none'
					})
				} catch (e) {
					console.log('操作闪光灯失败:', e)
					uni.showToast({
						title: '设备不支持闪光灯',
						icon: 'none'
					})
					this.isFlashOn = false
				}
			},

			handleScanSuccess(result) {
				try {
					// 停止当前扫码
					barcode.cancel()
					this.isScanning = false
					this.isStoring = true

					uni.showToast({
						title: '扫码成功',
						icon: 'success'
					})
					console.log('扫码结果:', result)

					setTimeout(() => {
						this.scannedCodes.add(result)
						this.list.push({
							code: result,
							time: new Date().toLocaleString()
						})

						uni.showToast({
							title: '存储完成',
							icon: 'success'
						})
						this.isStoring = false

						// 自动再次开始扫码
						this.startScan()
					}, 1000)
				} catch (e) {
					console.log('处理扫码结果失败:', e)
					this.isStoring = false
					uni.showToast({
						title: '处理失败',
						icon: 'none'
					})
				}
			}
		}
	}
</script>

<style scoped>
	.scan-box {
		width: 100%;
		height: 300px;
		margin-top: 70px;
		background-color: #000;
	}

	.control-btn-group {
		display: flex;
		flex-wrap: wrap;
		padding: 20rpx;
		gap: 15rpx;
		margin-top: 20rpx;
	}

	.control-btn {
		flex: 1;
		min-width: 120rpx;
		height: 70rpx;
		line-height: 70rpx;
		border-radius: 35rpx;
		font-size: 28rpx;
		border: none;
		background-color: #f1c01f;
		color: #fff;
	}

	.control-btn:disabled {
		background-color: #ccc;
		color: #999;
	}

	.open-btn {
		background-color: #4cd964;
	}

	.close-btn {
		background-color: #999;
	}

	.scan-record {
		margin: 20rpx;
		padding: 20rpx;
		background-color: #f5f5f5;
		border-radius: 10rpx;
	}

	.record-title {
		font-size: 30rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		color: #333;
	}

	.record-item {
		font-size: 28rpx;
		line-height: 40rpx;
		color: #666;
		border-bottom: 1px solid #eee;
		padding: 5rpx 0;
	}
</style>