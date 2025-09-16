<template>
	<view class="dialog-container" :class="showAnimation?animation:'dialog-default'" :style="'--dialog-duration:'+ duration +'s;'" v-if="showAnimation?dialog_show:modal">
		<view class="dialog-mask" v-if="showMask"></view>
		<view class="dialog-main" :style="{Top:Top?Top+'px':'auto'}">
			<slot name="icon">
				<view class="icon" v-if="icon!='none'">
					<image src="@/static/images/yuxin/info.png" mode="widthFix" v-if="icon === 'info'"></image>
					<image src="@/static/images/yuxin/success.png" mode="widthFix" v-if="icon === 'success'"></image>
				</view>
			</slot>
			<view class="title">
				{{title}}
				<slot name="em"></slot>
			</view>
			<view class="message" v-if="message">{{message}}</view>
			<slot name="content">
			</slot>
			<view class="action">
				<view class="cancel-btn" v-if="cancelBtn" @click="cancel()">{{cancelText}}</view>
				<view class="confirm-btn" @click="confirm()">{{confirmText}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:'dialog',
		props:{
			modal: {
				type: Boolean,
				default:false
			},
			showAnimation:{
				type: Boolean,
				default:true
			},
			title: {
				type: String,
				default: ''
			},
			message: {
				type: String,
				default:''
			},
			cancelBtn: {
				type:Boolean,
				default: false
			},
			cancelText: {
				type: String,
				default: '取消'
			},
			showMask: {
				type: Boolean,
				default: true
			},
			confirmText: {
				type: String,
				default: 'OK'
			},
			Top: {
				type: String,
				default:null
			},
			icon:{
				type: String,
				default:'none'
			}
		},
		data() {
			return {
				animation:'',
				duration:0.3,
				dialog_show:false
			}
		},
		mounted() {
			
		},
		watch:{
			modal: {
			  handler(newVal,oldVal) {
			    let s = this.duration * 1000;
			    let that = this;
			    if(!newVal) {
			      that.animation = 'dialog__end';
			      setTimeout(() => {
			        that.dialog_show = false;
			      },s);
			    }else {
			      that.animation = 'dialog__start';
			      that.dialog_show = true;
			    }
			  }
			}
		},
		computed:{
			
		},
		methods: {
			confirm() {
				this.$emit('confirm',false);
			},
			cancel() {
				this.$emit('cancel',false);
			}
		}
	}
</script>

<style scoped lang="scss">
	.dialog-container {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		top: 0;
		z-index: 999;
		width: 100%;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.dialog-container .dialog-mask {
		position: relative;
		width: 100%;
		height: 100%;
	}
	.dialog-container .dialog-main {
		position: absolute;
		width: 500rpx;
		background-color: #fff;
		border-radius: 28rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 50rpx 40rpx;
		transform-origin: center center;
		transform: scale(0);
		.icon {
			width: 112rpx;
			height: 112rpx;
			margin-bottom: 20rpx;
			image {
				width: 100%;
				height: 100%;
			}
		}
	}
	.dialog-container .dialog-main .title {
		color: #333;
		font-size: 36rpx;
		font-weight: bold;
		text-align: center;
	}
	.dialog-container .dialog-main .message {
		margin-top: 20rpx;
		color: #333;
		font-size: 26rpx;
		text-align: center;
	}
	.dialog-container .dialog-main .action {
		margin-top: 50rpx;
		display: flex;
		flex-direction: row;
		justify-content: center;
		column-gap: 20rpx;
		width: 100%;
	}
	.dialog-container .dialog-main .action .cancel-btn,
	.dialog-container .dialog-main .action .confirm-btn{
		flex: 0 0 50%;
		line-height: 68rpx;
		text-align: center;
		background-color: var(--view-theme);
		color: var(--theme-button-text-color);
		font-size: 28rpx;
		border-radius: 200rpx;
		height: 68rpx;
	}
	.dialog-container .dialog-main .action .cancel-btn {
		color: #999;
		background: #fff;
		border: 1px solid rgba(153, 153, 153, 1);
	}
	.dialog-default .dialog-mask{
		background-color: rgba(0,0,0,.4);
	}
	.dialog-default .dialog-main{
		transform: scale(1);
	}
	.dialog__start {
	  .dialog-mask {
	    animation-name: fade_start;
	    animation-duration: var(--dialog-duration);
	    animation-timing-function: ease-out;
	    animation-fill-mode: forwards;
	  }
	  .dialog-main {
		  animation-name: fadeInScale;
		  animation-duration: var(--dialog-duration);
		  animation-fill-mode: forwards;
		  animation-timing-function: ease;
	  }
	}
	.dialog__end {
	  .dialog-mask {
	    background-color: rgba(0,0,0,.4);
	    animation-name: fade_end;
	    animation-duration: var(--dialog-duration);
	    animation-timing-function: ease-out;
	    animation-fill-mode: forwards;
	  }
	  .dialog-main {
		  transform: scale(1);
		  animation-name: fadeOutScale;
		  animation-duration: var(--dialog-duration);
		  animation-fill-mode: forwards;
		  animation-timing-function: ease;
	  }
	}
	@keyframes fade_start {
	  form {
	    background-color: rgba(0, 0, 0, 0);
	  }
	  to {
	    background-color: rgba(0, 0, 0,.4);
	  }
	}
	@keyframes fade_end {
	  form {
	    background-color: rgba(0, 0, 0, 0.4);
	  }
	  to {
	    background-color: rgba(0, 0, 0, 0);
	  }
	}
	@keyframes fadeInScale {
		form {
			transform: scale(0);
		}
		to {
			transform: scale(1);
		}
	}
	@keyframes fadeOutScale {
		form {
			transform: scale(1);
		}
		to {
			transform: scale(0);
		}
	}
</style>