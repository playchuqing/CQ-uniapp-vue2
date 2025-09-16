<template>
	<view class="video-card" :class="{'video-card--video-empty':!data.video_thumb && !data.video_thumb.trim()}"
		@click="$emit('click')">
		<view class="video-card__thumb iconfont" :style="{borderRadius:borderRadius}" @click="handleThumbClick">
			<image class="video-card__img" v-if="data.video_thumb" :src="data.video_thumb" mode="aspectFill"></image>
			<view class="video-card__play-btn iconfont icon-24gf-play" v-if="data.video_thumb"></view>
		</view>
		<view class="video-card__main" :style="{padding:mainPadding}">
			<view class="video-card__title">
				{{data.title || ''}}
			</view>
			<view class="video-card__time">
				{{data.add_time}}
			</view>
		</view>
		<!-- 全屏视频播放器：默认隐藏，触发后显示 -->
		<view class="video-card__fullscreen-player" v-if="showFullscreenPlayer">
			<!-- uniapp 原生视频组件：强制全屏+禁止小窗 -->
			<video :src="data.video_url" :controls="true" :autoplay="true" :fullscreen="true"
				:enable-play-gesture="true" :show-fullscreen-btn="true" :show-play-btn="true"
				:show-center-play-btn="true" @fullscreenchange="handleFullscreenChange" @error="handleVideoError">
			</video>
			<!-- 关闭全屏按钮 -->
			<view class="video-card__close-fullscreen" @click="closeFullscreenPlayer">
				退出播放
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'videoCard',
		props: {
			data: {
				type: Object,
				default () {
					return {}
				}
			},
			borderRadius: {
				type: String,
				default: '12rpx'
			},
			// 是否禁用播放
			disabled: {
				type: Boolean,
				default: false
			},
			mainPadding: {
				type: String,
				default: '20rpx 0 0 0'
			}
		},
		data() {
			return {
				showFullscreenPlayer: false, // 是否显示全屏播放器
				isFullscreen: false // 记录当前是否处于全屏状态
			}
		},
		mounted() {

		},
		watch: {

		},
		computed: {
			// 计算属性：判断是否可播放（有视频地址+未禁用）
			canPlay() {
				return !this.disabled && this.data.video_url && this.data.video_url.trim() !== '';
			}
		},
		methods: {
			// 封面区域点击事件：控制是否触发全屏播放
			handleThumbClick(e) {
				// 1. 禁用状态/无视频地址：不触发播放
				if (!this.canPlay) {
					e.stopPropagation(); // 阻止冒泡到外层 click 事件
					return;
				}

				// 2. 可播放状态：触发全屏播放
				this.showFullscreenPlayer = true;
			},
			// 关闭全屏播放器
			closeFullscreenPlayer() {
				this.showFullscreenPlayer = false;
				// 兼容：强制退出全屏（避免原生组件未响应）
				uni.createVideoContext('fullscreenVideo', this).exitFullScreen();
			},
		}
	}
</script>

<style scoped lang="scss">
	.video-card {
		width: 100%;

		&--video-empty {
			.video-card__thumb {
				background: linear-gradient(90deg,
						#f5f5f5 25%,
						#f0f0f0 50%,
						#f5f5f5 75%);
				background-size: 200% 100%;
				animation: loading 1.5s infinite;

				&:before {
					content: '\e820';
					position: absolute;
					left: 50%;
					top: 50%;
					transform: translate(-50%, -50%);
					font-size: 100rpx;
					opacity: 0.5;
				}
			}
		}

		&__thumb {
			width: 100%;
			position: relative;

			overflow: hidden;
			padding-top: 45%;
			background: #f5f5f5;
		}

		&__img {
			position: absolute;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
		}

		&__play-btn {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 52rpx;
			height: 52rpx;
			border-radius: 50%;
			background-color: rgba(255, 255, 255, 1);
			display: flex;
			align-items: center;
			justify-content: center;
		}

		&__title {
			font-size: 28rpx;
			font-weight: bold;
		}

		&__time {
			margin-top: 4rpx;
			font-size: 24rpx;
			color: #999;
		}

	}

	// 全屏播放器样式（固定定位，覆盖整个屏幕）
	.video-card__fullscreen-player {
		position: fixed;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		background-color: #000;
		z-index: 9999; // 确保在最上层

		// 原生视频组件填充全屏
		video {
			width: 100%;
			height: 100%;
			object-fit: contain; // 保持视频比例，避免拉伸
		}

		// 关闭全屏按钮（右上角）
		.video-card__close-fullscreen {
			position: absolute;
			right: 20rpx;
			top: 190rpx;
			background-color: #f5f5f5;
			border-radius: 8rpx;
			padding: 8rpx 18rpx;
			color: #333;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 28rpx;
			z-index: 10000;
			cursor: pointer;

			&:hover {
				background-color: rgba(0, 0, 0, 0.8);
			}
		}
	}

	@keyframes loading {
		0% {
			background-position: 200% 0;
		}

		100% {
			background-position: -200% 0;
		}
	}
</style>