<template>
	<view class="">
		<view class="action">
			<button @click="add">add</button>
			<button @click="remove">remove</button>
		</view>
		<view style="padding: 30rpx;">
			<view class="list">
				<view class="item" v-for="(item,index) in imgs" :class="{'item-hidden':index>8}">
					<image class="img" :src="item" mode="aspectFill"></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgs:[]
			}
		},
		onLoad() {
			
		},
		methods: {
			add() {
				let img = '';
				if(this.imgs.length % 2==1) {
					img = 'https://copyright.bdstatic.com/vcg/creative/cc9c744cf9f7c864889c563cbdeddce6.jpg@h_1280';
				}else {
					img = 'https://i0.hdslb.com/bfs/archive/609b9b5611900fad4b1f505687b7fe6b8a3442ad.jpg';
				}
				this.imgs.push(img)
			},
			remove() {
				this.imgs.splice(this.imgs.length-1)
			}
		}
	}
</script>

<style>
	.list {
		position: relative;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4rpx;
		counter-reset: count;
	}

	.item {
		aspect-ratio: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		/* background-color: #f5f5f5; */
		/* counter-increment: count; */
	}
	.item:nth-child(9) {
		width: calc(100% / 3 - 2rpx);
		position: absolute;
		bottom: 0;
		right: 0;
	}
	.item::after {
		/* content: counter(count); */
		display: grid;
		place-content: center;
		font-size: 60rpx;
		color: #fff;
	}
	.item-hidden {
		counter-increment: count;
		position: absolute;
		bottom: 0rpx;
		right: 0rpx;
		width: calc(100% / 3 - 2rpx);
		visibility: hidden;
	}
	.item-hidden:last-child {
		background-color: rgba(0, 0, 0, 0.2);
		visibility: visible;
	}
	.item-hidden::before {
		content: '';
		width: 100%;
		height: 100%;
		position: absolute;
		z-index: 2;
		background: rgba(0, 0, 0, 0.2);
	}
	.item-hidden::after {
		content: '+'counter(count);
		display: grid;
		place-content: center;
		font-size: 60rpx;
		color: #fff;
		position: absolute;
		z-index: 3;
	}
	.item-hidden .img {
		opacity: 0;
	}
	.img {
		width: 100%;
		height: 100%;
	}
</style>