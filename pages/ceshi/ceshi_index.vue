<template>
	<view class="container">
		<HeaderBar :Config="{backgroundColor: '#3bc98d',color:'#fff'}" BarTitle="百家讲坛"></HeaderBar>
		<view class="video-info">
			<view class="video-info__video-box">
				<videoCard :main-padding="'28rpx 30rpx'" :border-radius="'0'" :data="{
							id:2,
							title: `标题2`,
							video_url:'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4',
							video_thumb:`https://picsum.photos/100/45?random=2`,
							add_time:'2025-09-02 12:22'
						}"></videoCard>
			</view>
			<view class="_w-max _h-10" style="background: #f7f7f7;"></view>
			<view class="info-txt">
				<textarea class="_w-max" :value="text" disabled></textarea>
			</view>
		</view>
		<!-- #ifdef MP-WEIXIN -->
		<view class="_w-max">
			<view class="_w-max" :style="{height:componentHeight+30+'px'}"></view>
			<view class="_w-max _pos-fixed _bottom _left safe-area-bottom _white-bg _z-index-8" id="qrcode-add-footer"
				ref="qrcode-add-footer">
				<view class="_pad-top-15 _pad-x-15 _pad-bottom-10">
					<view class="_w-max _border-radius-5 theme-color-bg _white _flex-row-center-mid _font-15"
						style="height: 88rpx;" @click="openChannelsActivity">
						跳转至视频号
					</view>
				</view>
			</view>
		</view>
		<!-- #endif -->
	</view>
</template>

<script>
	import HeaderBar from '@/components/HeaderBar/index.vue';
	import videoCard from './videoCard.vue';
	export default {
		components: {
			HeaderBar,
			videoCard
		},
		data() {
			return {
				id: null,
				videoUrl: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4',
				text: `123`,
				componentHeight: 0,
				info: {

				}
			}
		},
		onLoad(opt) {
			const {
				id = 0
			} = opt;
			this.id = id;
		},
		onShow() {

		},
		onReady() {
			// #ifdef MP-WEIXIN
			this.getComponentHeight();
			// #endif
		},
		onReachBottom() {

		},
		methods: {
			getComponentHeight: function() {
				const query = uni.createSelectorQuery().in(this);
				query.select('#qrcode-add-footer').boundingClientRect(rect => {
					if (rect) {
						this.componentHeight = rect.height;
					}
				}).exec();
			},
			openChannelsActivity() {
			  const finderUserName = 'sphzLWUW8Tbd8Dc';
			  const feedId = 'export/UzFfAgtgekIEAQAAAAAA9pgUq76ibAAAAAstQy6ubaLX4KHWvLEZgBPEmIIsHzolL4SKzNPgMJqeCWsEVDkxuKzXDMTuWfWc';
			  
			  // 基础参数校验
			  if (!finderUserName || !feedId) {
			    uni.showToast({ title: '缺少视频号信息', icon: 'none' });
			    return;
			  }
			
			  // 直接跳转普通视频（无需获取直播预告）
			  wx.openChannelsActivity({
			    finderUserName: finderUserName, // 视频号ID（必填）
			    feedId: feedId, // 视频唯一标识（必填）
			    
			    success: (res) => {
			      console.log('跳转成功', res);
			    },
			    fail: (err) => {
			      console.error('跳转失败', err);
			     
			    }
			  });
			}
		}
	}
</script>

<style scoped lang="scss">
	.container {
		width: 100%;
		min-height: 100vh;
		background-color: #fff;
	}

	.video-info {
		width: 100%;

		&__video-box {
			width: 100%;
			background-color: #fff;

			.video {
				width: 100%;
				height: 340rpx;
			}
		}

		.info-txt {
			padding: 30rpx;
			color: #9F9F9F;
			font-size: 28rpx;
		}
	}
</style>