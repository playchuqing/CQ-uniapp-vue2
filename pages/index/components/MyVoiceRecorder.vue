<script>
export default {
  name: "popup",
  props: {
    IsShow: {
      type: Boolean,
      default: false
    },
    title:{
      type: String,
      default: ''
    }
  },
  data() {
    return {
      animation:'',
      duration:0.5,
      dialog:false,
	  recording:false,//录音状态
	  progress:0,//进度
    }
  },
  mounted() {

  },
  watch:{
    IsShow: {
      handler(newVal,oldVal) {
        let s = this.duration * 1000;
        let that = this;
        if(oldVal) {
          that.animation = 'dialog__end';
          setTimeout(() => {
            that.dialog = false;
          },s);
        }else {
          that.animation = 'dialog__start';
          that.dialog = true;
        }
      },
	  immediate: true
    }
  },
  methods: {
    close() {
      this.$emit('close',false);
    },
	sliderChange(e) {
		this.progress = e.detail.value;
	}
  }
}
</script>

<template>
  <view class="dialog-container" :class="animation" :style="'--dialog-duration:'+ duration +'s' " v-if="dialog">
    <view class="dialog-mark" @click="close"></view>
    <view class="dialog-main">
      <view class="dialog-main__header _flex-col-mid">
		  <!-- 未开始录音 -->
        <view class="_font-14 _mar-top-45 _b" v-if="true">用声音传递你的心情吧~</view>
		<!-- 录音中 录了多少秒 -->
		<view class="_font-14 _mar-top-45 _b" v-if="false">4s</view>
		<!-- 总时长 -->
		<view class="_font-14 _mar-top-45 _b" v-if="false">30s</view>
		<view class="action-view">
			<view class="del-btn iconfont icon-shanchu"></view>
			<view class="record-btn" :style="'--progress:'+progress+'%'">
				<view class="record-bg">
					<view class="record-main">
						
					</view>
				</view>
			</view>
			<view class="save-btn iconfont icon-duihao"></view>
		</view>
		<slider class="_w-max" :value="progress" max="100" min="0" @changing="sliderChange" show-value />
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.dialog-container {
	width: 100%;
	position: fixed;
	top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9999;
}
.dialog-container .dialog-mark {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100%;
}
.dialog-container .dialog-main {
  position: absolute;
  bottom: -110vh;
  left: 0;
  right: 0;
  width: 100%;
  background-color: #FFFFFF;
  border-radius: 40rpx 40rpx 0 0;
  min-height: 400rpx;
  padding: 0rpx 28rpx;
  .dialog-main__header {
    width: 100%;
	padding-bottom: 82rpx;
    .action-view {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-around;
		margin-top: 50rpx;
		.del-btn,
		.save-btn{
			width: 108rpx;
			height: 84rpx;
			border-radius: 200rpx;
			background-color: #F5F5F5;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.record-btn {
			width: 200rpx;
			height: 200rpx;
			background-color: #F2EEF9;
			border-radius: 50%;
			position: relative;
			padding: 6rpx;
			&:before {
				content: '';
				position: absolute;
				left: 0;
				top: 0;
				border-radius: 50%;
				width: 100%;
				height: 100%;
				background: conic-gradient(#DBC5FF 0% var(--progress),transparent var(--progress) 100%);
			}
			.record-bg {
				position: relative;
				width: 100%;
				padding: 12rpx;
				height: 100%;
				background-color: #fff;
				border-radius: 50%;
				.record-main {
					width: 100%;
					height: 100%;
					border-radius: 50%;
					background-color: #ece0ff;
				}
			}
		}
	}
  }
}
.dialog__start {
  .dialog-mark {
    animation-name: fade_start;
    animation-duration: var(--dialog-duration);
    animation-timing-function: ease-out;
    animation-fill-mode: forwards;
  }
  .dialog-main {
    animation-name: toTop_start;
    animation-duration: var(--dialog-duration);
    animation-fill-mode: forwards;
    animation-timing-function: ease;
  }
}
.dialog__end {
  .dialog-mark {
    background-color: rgba(0,0,0,.4);
    animation-name: fade_end;
    animation-duration: var(--dialog-duration);
    animation-timing-function: ease-out;
    animation-fill-mode: forwards;
  }
  .dialog-main {
    bottom: 0;
    animation-name: toTop_end;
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
@keyframes toTop_start {
  form {
    bottom: -110vh;
  }
  to {
    bottom: 0;
  }
}
@keyframes fade_end {
  from {
    background-color: rgba(0, 0, 0, 0.4);
  }
  to {
    background-color: rgba(0, 0, 0, 0);
  }
}
@keyframes toTop_end {
  from {
    bottom: 0;
  }
  to {
    bottom: -100vh;
  }
}
</style>
