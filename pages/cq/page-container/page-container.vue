<template>
	<view class="container">
		<button @click="clickMy">点击我返回</button>
		<page-container :show="show" @leave="leave" @afterleave="Back" :duration="false"
			:overlay="false"></page-container>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false
			}
		},
		onLoad() {
			this.show = true;
		},
		onShow() {

		},
		onReachBottom() {

		},
		methods: {
			clickMy() {
				uni.navigateBack();
			},
			leave() {
				this.show = false;
			},
			Back() {
				let that = this;
				uni.showModal({
					title: '提示',
					content: '这是一个模态弹窗',
					success: function(res) {
						if (res.confirm) {
							uni.navigateBack();
						} else if (res.cancel) {
							that.show = true;
							console.log(that.show, 1999)
						}
					}
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	.container {
		padding: 30rpx;
	}

	button {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 60%;
		border-radius: 6rpx;
		font-size: 28rpx;
		padding: 60rpx 0;
		background: #97a8e3;
		color: #fff;
		text-align: center;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>