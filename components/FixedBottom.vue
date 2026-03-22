<template>
  <view class="fixed-bottom-section">
    <!-- 占位区域（抵消底部固定区域高度） -->
    <view 
      class="placeholder" 
      :style="{ height: `${containerHeight + safeAreaBottom + 30}px` }"
    ></view>
    
    <!-- 固定底部容器（通过内联样式处理安全区域） -->
    <view 
      class="fixed-container" 
      :style="[
        { backgroundColor: bgColor },
        { paddingBottom: safeArea ? (safeAreaBottom + 'px') : '0' }, // 动态安全区域内边距
        customStyle
      ]"
      ref="fixedContainer"
    >
      <!-- 插槽：默认按钮样式 -->
      <slot>
        <view class="default-btn" @click="$emit('defaultClick')">
          默认操作
        </view>
      </slot>
    </view>
  </view>
</template>

<script>
export default {
  name: 'FixedBottomSection',
  props: {
    bgColor: {
      type: String,
      default: '#ffffff'
    },
    customStyle: {
      type: Object,
      default: () => ({})
    },
    safeArea: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      containerHeight: 0,
      safeAreaBottom: 0 // 底部安全区域高度（px）
    };
  },
  mounted() {
    this.getSafeAreaInfo();
    this.getContainerHeight();
    uni.onWindowResize(this.handleWindowResize);
  },
  beforeDestroy() {
    uni.offWindowResize(this.handleWindowResize);
  },
  methods: {
    // 获取安全区域信息（兼容所有平台）
    getSafeAreaInfo() {
      if (this.safeArea) {
        try {
          const systemInfo = uni.getSystemInfoSync();
          // 兼容不同平台的安全区域字段
          this.safeAreaBottom = systemInfo.safeAreaInsets.bottom || 15;
        } catch (error) {
          console.warn('获取安全区域失败：', error);
          this.safeAreaBottom = 0;
        }
      }
    },
    getContainerHeight() {
      this.$nextTick(() => {
        const query = uni.createSelectorQuery().in(this);
        query.select('.fixed-container').boundingClientRect(rect => {
          if (rect) this.containerHeight = rect.height;
        }).exec();
      });
    },
    handleWindowResize() {
      this.getContainerHeight();
    }
  }
};
</script>

<style scoped lang="scss">
.fixed-bottom-section {
  .placeholder {
    width: 100%;
  }

  .fixed-container {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    z-index: 999;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
    padding: 20rpx; // 基础内边距（左右上）
    box-sizing: border-box; // 确保padding不影响宽度
  }

  // 默认按钮样式
  .default-btn {
    width: 100%;
    height: 48px;
    border-radius: 200rpx;
    background-color: rgba(0, 239, 27, 1.0);
    color: #ffffff;
    font-size: 14px;
    text-align: center;
    font-family: Arial, sans-serif;
    border: 1px solid rgba(201, 201, 201, 1);
    line-height: 48px;
    box-sizing: border-box;
    cursor: pointer;
  }
}
</style>