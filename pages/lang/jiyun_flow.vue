<template>
	<view class="">
		<view style="font-size: 48rpx;text-align: center;margin-top: 30rpx">{{ $t('首页') }}</view>
		<button @click="changeLang('en_us')">英文</button>
		<button @click="changeLang('zh_cn')">中文</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				HeaderBarStyle: {
					indexBgHid: true,
					backgroundColor: '#fff',
					color: '#a7e4ff',
					bgUrl: '/static/huahuo.jpg'
				}
			}
		},
		onLoad() {

		},
		onShow() {

		},
		onReachBottom() {

		},
		methods: {
			changeLang(data) {
				uni.reLaunch({
					url: '/pages/qjy/jiyun_flow'
				})
				this.$i18n.locale = data;
				uni.setStorageSync('think-lang', data);
			}
		}
	}
</script>

<style scoped lang="scss">
	button {
		width: 100%;
		padding: 30rpx 0;
		color: #0FC7A3;
		margin-top: 30rpx;
		background: linear-gradient(to right, #fddbdb, #e8c4f6);
	}
</style>