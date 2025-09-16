<template>
	<view class="container">
		<view class="list">
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view>
			<view class="item"></view> 
			<view class="item"></view>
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
	.container {
		padding: 15px;
	}
	.list {
		width: 100%;
		// padding: 8px;
		column-count: 3;
		row-gap: 8px;
		column-gap: 8px;
	}
	.item {
		text-align: center;
		color: #fff;
		counter-increment: num;
		margin-bottom: 10px;
	}
	
	.item::before {
		content: counter(num);
		display: block;
		background-color: #3e65ff;
		padding: 15px 0;
	}
</style>