<template>
	<view class="">
		<scroll-view class="navs"
			:style="'--nav-offsetleft:'+offsetleft+'px;--nav-w:' + navW +'px;--nav-h:'+navH + 'px;'" scroll-x
			:scroll-left="offsetleft" scroll-with-animation>
			<view class="_check"></view>
			<view class="nav" :class="{'_check-color':item.status == status}" :id="'nav-'+index"
				v-for="(item,index) in navs" :key="index" :data-status="item.status" @tap="touchend">
				{{item.name}}
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				navs: [],
				offsetleft: 0,
				navW: 0,
				navH: 0,
				status: 10
			}
		},
		onLoad(option) {
			let status = option.status || 10;
			this.status = status;
			this.getNavs();
		},
		mounted() {
		},
		onShow() {
		},
		onReachBottom() {

		},
		methods: {
			initialize(status) {
				let that = this;
				let _num = 0;
				for (let i = 0; i < that.navs.length; i++) {
					if (status == that.navs[i].status) {
						that.status = that.navs[i].status;
						_num = i;
					}
				}
				uni.createSelectorQuery().select('#' + 'nav-' + _num).boundingClientRect(data => {
					console.log(data, 1999);
					console.log(parseInt(data.height));
					console.log(parseInt(data.width))
					let featerPaddingLeft = 15;
					that.navW = parseInt(data.width);
					that.navH = parseInt(data.height);
					that.offsetleft = data.left - featerPaddingLeft;
					that.status = status;
				}).exec();
			},
			touchend: function(e) {
				this.offsetleft = e.currentTarget.offsetLeft;
				this.status = e.currentTarget.dataset.status;
				let that = this;
				uni.createSelectorQuery().select('#' + e.currentTarget.id).boundingClientRect(data => {
					console.log(parseInt(data.height), 1);
					console.log(parseInt(data.width))
					that.navW = parseInt(data.width);
					that.navH = parseInt(data.height);
				}).exec();
			},
			getNavs() {
				setTimeout(() => {
					let data = [{
							name: '动作冒险',
							status: 10
						},
						{
							name: '休闲益智',
							status: 20
						},
						{
							name: '角色扮演',
							status: 30
						},
						{
							name: '传奇换皮网游',
							status: 40
						},
						{
							name: '直播带货',
							status: 50
						}
					];
					this.navs = data;
					this.$nextTick(function() {
						this.initialize(this.status);
					});
				},2000);
			}
		}
	}
</script>

<style>
	/* #ifndef H5 */
	/deep/.uni-scroll-view-content {
		display: flex;
	}

	/* #endif */
</style>
<style scoped lang="scss">
	view {
		box-sizing: border-box;
	}

	.navs {
		width: 100%;
		border-radius: 20rpx 20rpx 0 0;
		background: #ffffff;
		padding-left: 30rpx;
		position: relative;

		.nav {
			padding: 8rpx 20rpx;
			padding-top: 20rpx;
			padding-bottom: 20rpx;
			position: relative;
			font-size: 30rpx;
			display: inline-flex;
			flex-direction: column;
			flex-shrink: 0;
		}

		._check-color {
			color: #8d65c8;
		}

		._check {
			position: absolute;
			top: 0;
			left: var(--nav-offsetleft);
			width: var(--nav-w);
			height: var(--nav-h);
			display: inline-flex;
			justify-content: center;
			transition: left .3s;

			&::after {
				content: '';
				position: absolute;
				width: 40rpx;
				height: 8rpx;
				border-radius: 200rpx;
				bottom: 0;
				background: #af7df8;
			}
		}
	}
</style>