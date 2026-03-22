<template>
	<view class="container">
		<view class="card-container">
			<view class="card-box">
				<view class="title">
					返回上一页监听
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/page-container/index">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					测试的一些页面
				</view>
				<navigator class="btn" hover-class="none" url="/pages/ceshi/ceshi_index">测试</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					列表分页加载
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/list_page">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					手写板
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">手写板-弹出式手写板</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/signature/index">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					国际化
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">多语言切换</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/lang/jiyun_flow">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					小程序抽屉
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">上下滑动可展开/收起抽屉面板</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/drawer/drag_drawer">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					打开地图
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">打开地图显示位置</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/map/openMap">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					悬浮按钮（组件使用）
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">悬浮按钮movable-area</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/myComponents/movable_area">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					弹窗
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">CqDialog组件</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/myComponents/cq_dialog">查看</navigator>
			</view>
			<view class="card-box">
				<view class="title">
					复选框
				</view>
				<view style="text-align: center;">
					<text style="color: #999;font-size: 22rpx;">CheckboxManager工具类案例</text>
				</view>
				<navigator class="btn" hover-class="none" url="/pages/cq/checkboxGroup/index">查看</navigator>
			</view>
		</view>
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
	.myicon {
		&:before {
			content: '\e619';
		}
	}
	.container {
		width: 100%;
		padding: 30rpx;
		.card-container {
			display: grid;
			grid-template-columns: repeat(2,1fr);
			gap: 20rpx;
			.card-box {
				width: 100%;
				border-radius: 20rpx;
				background: #fff;
				padding: 20rpx;
				box-shadow: 4rpx 4rpx 16rpx 2rpx rgba(0, 0, 0, 0.4);
				display: flex;
				flex-direction: column;
				.title {
					text-align: center;
					font-size: 30rpx;
					font-weight: bold;
				}
				.btn {
					margin-top: auto;
					width: 100%;
					border-radius: 6rpx;
					font-size: 28rpx;
					padding: 20rpx 0;
					background: #97a8e3;
					color: #fff;
					text-align: center;
				}
			}
			.max-column {
				grid-column: -1/1;
			}
		}
	}
</style>