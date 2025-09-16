<template>
  <view class="checkbox-demo-home">
    <!-- 页面标题 -->
    <view class="home-header">
      Checkbox 工具类示例集合
    </view>

    <!-- 示例列表：点击跳转对应页面 -->
    <view class="demo-list">
      <!-- 示例1入口 -->
      <navigator 
        url="/pages/cq/checkboxGroup/checkbox1" 
        class="demo-item"
        hover-class="demo-item-hover"
      >
        <view class="demo-item__title">Checkbox （示例1）</view>
        <view class="demo-item__desc"></view>
        <view class="demo-item__arrow">→</view>
      </navigator>

      <!-- 示例2入口 -->
      <navigator 
        url="/pages/cq/checkboxGroup/checkbox2" 
        class="demo-item"
        hover-class="demo-item-hover"
      >
        <view class="demo-item__title">Checkbox （示例2）</view>
        <view class="demo-item__desc"></view>
        <view class="demo-item__arrow">→</view>
      </navigator>

      <!-- 示例3入口 -->
      <navigator 
        url="/pages/cq/checkboxGroup/checkbox3" 
        class="demo-item"
        hover-class="demo-item-hover"
      >
        <view class="demo-item__title">Checkbox （示例3）</view>
        <view class="demo-item__desc"></view>
        <view class="demo-item__arrow">→</view>
      </navigator>

      <!-- 示例4入口 -->
      <navigator 
        url="/pages/cq/checkboxGroup/checkbox4" 
        class="demo-item"
        hover-class="demo-item-hover"
      >
        <view class="demo-item__title">Checkbox （示例4）</view>
        <view class="demo-item__desc"></view>
        <view class="demo-item__arrow">→</view>
      </navigator>
	  
	  <navigator 
	        url="/pages/cq/checkboxGroup/md_doc" 
	        class="doc-entry"
	        hover-class="doc-entry-hover"
	      >
	        <view class="doc-entry__title">📄 查看 Checkbox 使用指南</view>
	        <view class="demo-item__arrow">→</view>
	      </navigator>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      // 可根据需求添加首页全局数据（如标题、示例分类等）
      pageTitle: "Checkbox 工具类示例"
    };
  },
  onLoad() {
    // 页面加载时可执行的初始化操作（如设置导航栏标题）
    uni.setNavigationBarTitle({
      title: this.pageTitle // 同步设置顶部导航栏标题
    });
  },
  onShow() {
    // 页面显示时的操作（如刷新数据、重置状态等）
    console.log("Checkbox 示例首页已显示");
  },
  onReachBottom() {
    // 页面触底操作（当前首页无滚动内容，可留空或添加提示）
    uni.showToast({
      title: "已到底部～",
      icon: "none",
      duration: 1000
    });
  },
  methods: {
    // 可添加首页通用方法（如跳转拦截、数据处理等）
    handleJump(url) {
      // 若需统一控制跳转逻辑，可在此方法中处理
      uni.navigateTo({
        url: url
      });
    }
  }
};
</script>

<style scoped lang="scss">
/* 首页整体样式 */
.checkbox-demo-home {
  padding: 16rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

/* 页面标题样式 */
.home-header {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
  padding-bottom: 16rpx;
  border-bottom: 1px solid #eee;
}

/* 示例列表容器 */
.demo-list {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

/* 单个示例项样式 */
.demo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 20rpx;
  border-bottom: 1px solid #f5f5f5;
  /* 去除navigator默认下划线（部分端） */
  text-decoration: none;

  /* 最后一项去除下边框 */
  &:last-child {
    border-bottom: none;
  }

  .demo-item__title {
    font-size: 28rpx;
    color: #333;
    font-weight: 500;
    margin-bottom: 8rpx;
  }

  .demo-item__desc {
    font-size: 22rpx;
    color: #999;
    line-height: 1.4;
  }

  .demo-item__arrow {
    font-size: 24rpx;
    color: #ccc;
    margin-left: 16rpx;
  }
}

/* 点击高亮样式（模拟原生列表点击效果） */
.demo-item-hover {
  background-color: #fafafa;
}
.doc-entry {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 20rpx;
  background-color: #fff;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  text-decoration: none;
}

.doc-entry__title {
  font-size: 26rpx;
  color: #2f80ed; /* 蓝色，突出文档入口 */
  font-weight: 500;
}

.doc-entry-hover {
  background-color: #fafafa;
}
</style>