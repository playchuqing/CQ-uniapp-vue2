<template>
	<view class="">
		<view class="pk-container">
			<view class="pk" :style="'--left-value:'+ leftValue +'%'">
				<view class="item left" :class="{'left-max':leftValue >= 100}" id="left"></view>
				<view class="item right" :class="{'right-max':leftValue <= 0}"></view>
			</view>
		</view>
		<input style="padding: 0rpx;display: block;border: 1rpx solid;" type="number" v-model="value"/>
		<button @click="leftValue = value">click</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				leftValue: 0,
				value:0
			}
		},
		onLoad() {
			setTimeout(()=>{
				this.leftValue = 50;
			},300);
		},
		methods: {

		}
	}
</script>

<style>
	.pk-container {
		width: 100%;
		padding: 30rpx;
		box-sizing: border-box;
	}
	.pk {
		display: flex;
		width: 100%;
		transition: all 1s;
		border-radius: 200rpx;
		overflow: hidden;
	}
	.item {
		height: 40px;
	}
	.left {
		width: var(--left-value);
		transition: all 1s;
		border-radius: 200rpx 0 0 200rpx;
		background: linear-gradient(85deg, #FF9078 7.57%, #FA3440 80.06%);
		  -webkit-mask: linear-gradient(red,red), url("data:image/svg+xml,%3Csvg width='16' height='40' viewBox='0 0 16 40' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M16 0h-2.344a1 1 0 0 1 .957 1.287L3.855 37.148A4 4 0 0 1 .023 40H16V0z' fill='%23C6F'/%3E%3C/svg%3E") right/auto 100% no-repeat;
		  -webkit-mask-composite: source-out;
	}
	.left-max{
		-webkit-mask: none;
		-webkit-mask-composite: source-out;
	}
	.right{
	  flex: 1;
	  transition: all 1s;
	  border-radius:  0 200rpx 200rpx 0;
	  background: linear-gradient(274deg, #5FB6F5 -3.81%, #4B80EE 62.98%);
	  -webkit-mask: linear-gradient(red,red), url("data:image/svg+xml,%3Csvg width='16' height='40' viewBox='0 0 16 40' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M0 40h2.344a1 1 0 0 1-.957-1.287L12.145 2.85A4 4 0 0 1 15.977 0H0v40z' fill='%23C6F'/%3E%3C/svg%3E") left/auto 100% no-repeat;
	  -webkit-mask-composite: source-out;
	}
	.right-max {
		-webkit-mask: none;
		-webkit-mask-composite: source-out;
	}
</style>
