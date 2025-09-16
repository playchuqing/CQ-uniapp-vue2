<script>
export default {
  name: "cq-popup",
  props: {
    modal: {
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
      dialog:false
    }
  },
  mounted() {
	  console.log('mounted')
  },
  watch:{
    modal: {
      handler(newVal,oldVal) {
        let s = this.duration * 1000;
        let that = this;
        if(newVal) {
          that.animation = 'dialog__start';
		  that.dialog = true;
        }else {
          that.animation = 'dialog__end';
		  setTimeout(() => {
			  that.dialog = false;
		  },s);
        }
      },
	  immediate:true
    }
  },
  methods: {
    closed() {
      this.$emit('closed');
	  this.close();
    },
	// 关闭事件
	close() {
		this.$emit('update:modal', false);
	},
  }
}
</script>

<template>
  <view class="dialog-container" :class="animation" :style="'--dialog-duration:'+ duration +'s' " v-if="dialog">
    <view class="dialog-mark" @click="close"></view>
    <view class="dialog-main">
      <view class="dialog-main__header">
        <slot name="header">
          <view class="header">
            <view class="dialog-main__header-title">{{ title }}</view>
            <view class="iconfont-cq cq-guanbi dialog-main__header-close" @click="close"></view>
          </view>
        </slot>
        <slot>这是一个弹窗</slot>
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
    .header {
      width: 100%;
      padding: 30rpx 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .dialog-main__header-title {
        font-size: 32rpx;
        font-weight: bold;
      }
	  .dialog-main__header-close {
		  font-size: 46rpx;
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
