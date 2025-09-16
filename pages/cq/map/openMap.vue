<template>
	<view class="">
		<button @click="openMap">打开地图查看当前位置</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 地图初始配置
				longitude: 114.424033,
				latitude: 23.119398,
			}
		},
		onLoad() {
			
		},
		onShow() {
			
		},
		onReachBottom() {
			
		},
		methods: {
			openMap() {
				uni.getLocation({
					type: 'gcj02', //返回可以用于uni.openLocation的经纬度
					success: function (res) {
						const latitude = res.latitude;
						const longitude = res.longitude;
						uni.chooseLocation({
							latitude: latitude,
							longitude: longitude,
							success: function (res) {
								console.log('success',res);
							},
							fail:function(err) {
								console.log(err)
							}
						});
					}
				});
			}
		}
	}
</script>

<style scoped lang="scss">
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