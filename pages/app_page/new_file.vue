<template>
  <!-- 唯一滚动载体：页面原生滚动（也可改用scroll-view scroll-y） -->
  <view class="root-container">
    <!-- 1. 页面内容区：滑动到指定位置后，容器内容自然衔接 -->
    <view class="page-content">
      <!-- 页面原有内容（如列表、图文等） -->
    </view>
    
    <!-- 2. 目标容器区：视觉上作为“切换后的滚动主体”，实际是内容流的一部分 -->
    <view class="target-container" :style="{ position: isSticky ? 'sticky' : 'relative', top: 0 }">
      <!-- 容器需要展示的内容（如悬浮列表、详情区等） -->
      <view class="container-content" style="height: 2000rpx;">
        容器滚动内容
      </view>
    </view>
  </view>
</template>

<script>
	export default {
	  data() {
	    return {
	      startY: 0,
	      isContainerActive: false
	    };
	  },
	  onLoad() {
	    // 监听页面触摸事件（H5/小程序/App兼容）
	    uni.createSelectorQuery().select('body').onTouchStart((e) => {
	      this.startY = e.touches[0].clientY;
	    }).exec();
	    
	    uni.createSelectorQuery().select('body').onTouchMove((e) => {
	      const moveY = e.touches[0].clientY - this.startY;
	      const scrollTop = uni.pageScrollGetScrollTop();
	      
	      // 滚动到阈值且向上滑动，激活容器
	      if (scrollTop >= 500 && moveY < 0) {
	        e.preventDefault(); // 阻止页面滚动
	        this.isContainerActive = true;
	        // 手动滚动容器（获取容器实例并调整scrollTop）
	        uni.createSelectorQuery().select('#target-container').boundingClientRect(rect => {
	          const container = uni.createSelectorQuery().select('#target-container');
	          container.scrollTop((res) => {
	            container.scrollTo({
	              scrollTop: res.scrollTop - moveY * 0.8, // 阻尼系数模拟原生手感
	              duration: 0
	            });
	          }).exec();
	        }).exec();
	      } else {
	        this.isContainerActive = false;
	      }
	    }, { passive: false }).exec(); // 必须设置passive: false才能阻止默认行为
	  }
	};
</script>

<style scoped lang="scss">
	.root-container {
	  min-height: 100vh; /* 确保滚动载体占满屏幕 */
	}
	.page-content {
	  height: 1000rpx; /* 页面内容高度，可自适应 */
	  background: #f5f5f5;
	}
	.target-container {
	  width: 100%;
	  background: #fff;
	  /* 粘性定位是视觉切换的核心 */
	  position: sticky;
	  top: 0;
	  /* 容器高度占满视口剩余空间（可选） */
	  min-height: calc(100vh - 0px); 
	}
	.container-content {
	  /* 容器内内容高度超过容器高度，形成滚动 */
	  height: 2000rpx;
	}
</style>