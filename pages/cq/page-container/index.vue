<template>
	<view class="container">
		<navigator class="navigator" url="/pages/cq/page-container/page-container">跳转</navigator>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		onLoad() {
			
		},
		onShow() {
			
		},
		onReachBottom() {
			
		},
		methods: {
			
		}
	}
</script>

<style scoped lang="scss">
	.container {
		padding: 30rpx;
	}
	.navigator {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%,-50%);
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