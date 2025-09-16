<template>
  <!-- 对话框容器，根据动画类名和动画时长样式进行显示和动画效果控制，当dialog为true时显示 -->
  <view class="dialog-container" :class="animation" :style="'--dialog-duration:' + duration +'s'" v-if="dialog">
    <!-- 对话框遮罩层，点击可关闭弹窗 -->
    <view class="dialog-mark" @click="close"></view>
    <!-- 对话框主体内容 -->
    <view class="dialog-main">
      <view class="dialog-main__header">
        <view class="header">
          <!-- 对话框标题 -->
          <view class="dialog-main__header-title">需支付</view>
          <!-- 关闭按钮，点击调用close方法关闭弹窗 -->
          <view class="dialog-main__header-close iconfont icon-guanbi" @click="close"></view>
        </view>
      </view>
      <view class="dialog-main__content">
        <!-- 显示需支付价格 -->
        <view class="price">
          ¥<text>{{ price }}</text>
        </view>
        <!-- 支付方式选择区域 -->
        <view class="pay-type">
          <!-- 单选框组，监听change事件，调用changePayType方法改变支付类型 -->
          <radio-group class="pay-type-radio" @change="changePayType">
            <!-- 遍历支付选项数组，为每个支付选项生成一个单选框 -->
            <label class="radio-item" v-for="(payOption, index) in payOptions" :key="index">
              <view class="left">
                <!-- 支付方式图标，根据选项设置图标类名和颜色 -->
                <view :class="'iconfont'+ payOption.icon +'_font-20'" :style="{ color: payOption.color }"></view>
                <!-- 支付方式标签 -->
                <view class="_pad-left-10">{{ payOption.label }}</view>
                <!-- 如果有余额，显示余额信息 -->
                <text v-if="payOption.balance" class="_font-12" :style="{ color: payOption.balanceColor }">（剩余：¥{{ payOption.balance }}）</text>
              </view>
              <!-- 单选框，设置选项值和是否选中状态 -->
              <radio :value="payOption.value" :checked="payMentPop.type === payOption.value" />
            </label>
          </radio-group>
        </view>
      </view>
      <view class="dialog-footer">
        <!-- 确认支付按钮，点击调用confirm方法 -->
        <view class="confirm-btn" @click="confirm">确认支付</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  // 组件名称
  name: "popup",
  props: {
    // 是否显示弹窗，布尔类型，默认值为false
    IsShow: {
      type: Boolean,
      default: false
    },
    // 需支付价格，数字类型，默认值为0
    price: {
      type: Number,
      default: 0
    },
    // 支付选项数组，数组类型，默认值为包含微信支付和余额支付的选项
    payOptions: {
      type: Array,
      default: () => [
        {
          value: 'weixin',
          label: '微信支付',
          icon: 'icon-weixinzhifu',
          color: '#3FC46A'
        },
        {
          value: 'yue',
          label: '余额支付',
          icon: 'icon-yuezhifu',
          color: '#FFD200',
          balance: 180,
          balanceColor: '#ff1313'
        }
      ]
    }
  },
  data() {
    return {
      // 动画类名，用于控制弹窗的显示和隐藏动画
      animation: '',
      // 动画时长，单位为秒
      duration: 0.5,
      // 控制弹窗是否显示的标志
      dialog: false,
      // 支付弹窗对象，包含当前选择的支付类型
      payMentPop: {
        type: 'weixin'
      }
    }
  },
  mounted() {
    // 组件挂载后执行的逻辑，这里暂时为空
  },
  watch: {
    // 监听IsShow属性的变化
    IsShow: {
      handler(newVal, oldVal) {
        // 计算动画时长对应的毫秒数
        let s = this.duration * 1000;
        let that = this;
        // 如果IsShow变为false，即关闭弹窗
        if (!newVal) {
          // 设置动画类名为dialog__end，表示关闭动画
          that.animation = 'dialog__end';
          // 延迟s毫秒后，将dialog设置为false，隐藏弹窗
          setTimeout(() => {
            that.dialog = false;
          }, s);
        } else {
          // 如果IsShow变为true，即打开弹窗
          that.animation = 'dialog__start';
          that.dialog = true;
        }
      }
    }
  },
  methods: {
    // 关闭弹窗方法，触发Markclose事件并传递false
    close() {
      this.$emit('Markclose', false);
    },
    // 改变支付类型方法，更新payMentPop中的支付类型
    changePayType: function (e) {
      this.payMentPop.type = e.detail.value;
    },
    // 确认支付方法，触发change事件并传递当前选择的支付类型
    confirm() {
      this.$emit('change', this.payMentPop.type);
    }
  }
}
</script>

<style scoped lang="scss">
/* 对话框容器样式，覆盖整个屏幕，设置z-index确保在其他元素之上 */
.dialog-container {
  width: 100%;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9999;
}

/* 对话框遮罩层样式，覆盖整个屏幕 */
.dialog-container.dialog-mark {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100%;
}

/* 对话框主体样式，初始位置在屏幕底部以下，设置背景色和圆角 */
.dialog-container.dialog-main {
  position: absolute;
  bottom: -110vh;
  left: 0;
  right: 0;
  width: 100%;
  background-color: #FFFFFF;
  border-radius: 40rpx 40rpx 0 0;
  min-height: 400rpx;
  padding: 0rpx 0rpx;

  /* 对话框头部样式 */
.dialog-main__header {
    width: 100%;

  .header {
      width: 100%;
      padding: 30rpx 30rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;

      /* 对话框标题样式 */
    .dialog-main__header-title {
        font-size: 32rpx;
        font-weight: bold;
      }

      /* 关闭按钮样式 */
    .dialog-main__header-close {
        position: absolute;
        right: 30rpx;
      }
    }
  }

  /* 对话框内容样式 */
.dialog-main__content {
    width: 100%;
    margin-top: 10rpx;

    /* 价格显示样式 */
  .price {
      font-size: 32rpx;
      text-align: center;

      text {
        font-size: 46rpx;
        font-weight: bold;
        padding-left: 10rpx;
      }
    }

    /* 支付方式选择区域样式 */
  .pay-type {
      margin-top: 20rpx;

      /* 单选框组样式 */
    .pay-type-radio {
      .radio-item {
          padding: 30rpx 30rpx;
          border-bottom: 2rpx solid #eee;

          /* 最后一个单选框去掉底部边框 */
          &:last-child {
            border-bottom: 0;
          }

          display: flex;
          align-items: center;
          justify-content: space-between;

          /* 单选框左侧内容样式 */
        .left {
            font-size: 32rpx;
            display: flex;
            align-items: center;
          }
        }
      }
    }
  }
}

/* 弹窗打开时的动画样式 */
.dialog__start {
  /* 遮罩层动画 */
.dialog-mark {
    animation-name: fade_start;
    animation-duration: var(--dialog-duration);
    animation-timing-function: ease-out;
    animation-fill-mode: forwards;
  }

  /* 对话框主体动画 */
.dialog-main {
    animation-name: toTop_start;
    animation-duration: var(--dialog-duration);
    animation-fill-mode: forwards;
    animation-timing-function: ease;
  }
}

/* 弹窗关闭时的动画样式 */
.dialog__end {
  /* 遮罩层动画 */
.dialog-mark {
    background-color: rgba(0, 0, 0,.4);
    animation-name: fade_end;
    animation-duration: var(--dialog-duration);
    animation-timing-function: ease-out;
    animation-fill-mode: forwards;
  }

  /* 对话框主体动画 */
.dialog-main {
    bottom: 0;
    animation-name: toTop_end;
    animation-duration: var(--dialog-duration);
    animation-fill-mode: forwards;
    animation-timing-function: ease;
  }
}

/* 对话框底部样式 */
.dialog-footer {
  width: 100%;
  padding: 30rpx 30rpx 0;
  padding-bottom: calc(constant(safe-area-inset-bottom));
  padding-bottom: calc(env(safe-area-inset-bottom));
  background-color: #fff;

  /* 确认支付按钮样式 */
.confirm-btn {
    width: 100%;
    border-radius: 200rpx;
    background-color: #F1A5A5;
    color: #5C342C;
    font-size: 30rpx;
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

/* 遮罩层淡入动画 */
@keyframes fade_start {
  from {
    background-color: rgba(0, 0, 0, 0);
  }

  to {
    background-color: rgba(0, 0, 0,.4);
  }
}

/* 对话框主体从底部滑入动画 */
@keyframes toTop_start {
  from {
    bottom: -110vh;
  }

  to {
    bottom: 0;
  }
}

/* 遮罩层淡出动画 */
@keyframes fade_end {
  from {
    background-color: rgba(0, 0, 0, 0.4);
  }

  to {
    background-color: rgba(0, 0, 0, 0);
  }
}

/* 对话框主体滑出到底部动画 */
@keyframes toTop_end {
  from {
    bottom: 0;
  }

  to {
    bottom: -100vh;
  }
}
</style>