<template>
	<view class="container">
		<view class="map-container">
			<map class="map" id="map" :longitude="longitude" :latitude="latitude" :scale="scale" :markers="markers" :circles="circles" @markertap="onMarkerTap">
			</map>
		</view>
		<view class="checkin-info">
			<view class="distance-info">
				<text>距离签到点: {{ distance }}米</text>
			</view>
			<view class="status-info">
				<text :style="{ color: isInRange ? '#4cd964' : '#ff3b30' }">
					{{ isInRange ? '在签到范围内' : '超出签到范围' }}
				</text>
			</view>
			<button class="checkin-btn" :disabled="!isInRange" @click="onCheckIn">
				{{ isInRange ? '立即签到' : '无法签到' }}
			</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 地图初始配置
				longitude: 114.424033,
				latitude: 23.119398,
				scale: 16,
				
				// 签到点信息
				checkInPoint: {
					longitude: 114.421333,
					latitude: 23.112397,
				},
				
				// 签到范围(米)
				checkInRadius: 200,
				
				// 用户当前位置
				userLocation: {
					longitude: 0,
					latitude: 0,
				},
				
				// 计算结果
				distance: 0,
				isInRange: false,
				
				// 地图标记点
				markers: [{ //用户标记点
					id: 1,
					longitude: 0,
					latitude: 0,
					iconPath: '/static/logo.png',
					width: 30,
					height: 30,
					anchor:{x:0.5,y:0.5},
					title: '签到点',
					display: 'ALWAYS'
				},
				{ //签到中心标记点
					id: 2,
					longitude: 114.421333,
					latitude: 23.112397,
					iconPath: '/static/logo.png',
					width: 30,
					height: 30,
					anchor:{x:0.5,y:0.5},
					title: '签到点',
					display: 'ALWAYS'
				}],
				
				// 签到范围圆圈
				circles: [{
					longitude: 114.421333,
					latitude: 23.112397,
					radius: 200,
					strokeWidth: 2,
					color: '#D7A87A',
					fillColor: '#f3a64908'
				}]
			}
		},
		onLoad() {
			this.getCurrentLocation()
			// 开启定位监听
			this.startLocationUpdate()
		},
		onShow() {

		},
		onReachBottom() {

		},
		onUnload() {
			// 页面卸载时停止监听
			this.stopLocationUpdate()
		},
		methods: {
			// 获取当前位置
			getCurrentLocation() {
				uni.showLoading({
					title: '正在定位...'
				});

				uni.getLocation({
					type: 'gcj02',
					success: (res) => {
						console.log('获取位置成功:', res);
						this.userLocation.latitude = res.latitude;
						this.userLocation.longitude = res.longitude;
						this.markers[0].latitude = res.latitude;
						this.markers[0].longitude = res.longitude;
						// 更新距离和范围状态
						this.updateDistanceAndRange()
						uni.hideLoading();
					},
					fail: (err) => {
						console.error('获取位置失败:', err);
						uni.hideLoading();
						uni.showToast({
							title: '定位失败，请检查定位权限',
							icon: 'none',
							duration: 2000
						});
					}
				});
			},
			
			// 开始监听位置更新
			startLocationUpdate() {
				this.watchLocationId = uni.watchLocation({
					type: 'gcj02',
					success: (res) => {
						console.log('位置更新:', res);
						this.userLocation.latitude = res.latitude;
						this.userLocation.longitude = res.longitude;
						// 更新距离和范围状态
						this.updateDistanceAndRange()
					},
					fail: (err) => {
						console.error('位置监听失败:', err);
					}
				});
			},
			
			// 停止监听位置更新
			stopLocationUpdate() {
				if (this.watchLocationId) {
					uni.clearWatch({
						watchId: this.watchLocationId
					});
				}
			},
			
			// 计算两点之间的距离(米)
			calculateDistance(point1, point2) {
				const R = 6371000; // 地球半径，单位米
				const lat1 = this.deg2rad(point1.latitude);
				const lat2 = this.deg2rad(point2.latitude);
				const dLat = this.deg2rad(point2.latitude - point1.latitude);
				const dLon = this.deg2rad(point2.longitude - point1.longitude);
				
				const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
						Math.cos(lat1) * Math.cos(lat2) *
						Math.sin(dLon/2) * Math.sin(dLon/2);
				const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
				
				return R * c; // 返回距离，单位米
			},
			
			// 角度转弧度
			deg2rad(deg) {
				return deg * (Math.PI/180);
			},
			
			// 更新距离和范围状态
			updateDistanceAndRange() {
				this.distance = Math.round(this.calculateDistance(
					this.checkInPoint,
					this.userLocation
				));
				
				this.isInRange = this.distance <= this.checkInRadius;
				
				// 如果需要在用户超出范围时显示提示
				if (!this.isInRange) {
					// 这里可以添加超出范围的提示逻辑
				}
			},
			
			// 标记点点击事件
			onMarkerTap(e) {
				console.log('标记点点击:', e);
				// 可以在这里添加标记点点击后的交互
			},
			
			// 签到按钮点击事件
			onCheckIn() {
				if (this.isInRange) {
					// 执行签到逻辑
					uni.showLoading({
						title: '正在签到...'
					});
					
					// 模拟签到请求
					setTimeout(() => {
						uni.hideLoading();
						uni.showToast({
							title: '签到成功',
							icon: 'success',
							duration: 2000
						});
					}, 1000);
				} else {
					uni.showToast({
						title: '请在签到范围内签到',
						icon: 'none',
						duration: 2000
					});
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	.container {
		width: 100vw;
		height: 100vh;
		position: relative;
		overflow: hidden;
	}

	.map-container {
		width: 100%;
		height: 100%;
		position: relative;

		.map {
			width: 100%;
			height: 100%;
		}
	}
	
	.checkin-info {
		position: absolute;
		bottom: 20px;
		left: 10px;
		right: 10px;
		background-color: rgba(255, 255, 255, 0.9);
		border-radius: 10px;
		padding: 15px;
		box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
		
		.distance-info,
		.status-info {
			margin-bottom: 10px;
			font-size: 14px;
		}
		
		.checkin-btn {
			width: 100%;
			background-color: #007aff;
			color: white;
			border: none;
			border-radius: 5px;
			padding: 10px;
			font-size: 16px;
			
			&:disabled {
				background-color: #cccccc;
			}
		}
	}
</style>
