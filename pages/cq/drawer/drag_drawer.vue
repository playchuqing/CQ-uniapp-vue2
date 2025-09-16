<template>
  <view class="container">
    <view class="map-box">
      <map :latitude="21.858774" :longitude="111.992277"></map>
    </view>
    <view class="drawer" :style="{ transform: `translateY(${drawerY}px)` }">
      <view class="drawer-header" @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd">
        <view class="drawer-block"></view>
      </view>
      <view class="drawer-main">
        <scroll-view scroll-y class="drawer-content" :style="{ height: contentHeight + 'px' }">
          <!-- 抽屉内容 -->
          <view v-for="i in 30" :key="i" class="content-item">内容项 {{i}}</view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      drawerY: 0,
      startY: 0,
      minY: 100, // 最小高度，露出header部分
      maxY: 0,
      screenHeight: 0,
      contentHeight: 0,
      lastDirection: null, // 上次滑动方向
      velocity: 0, // 滑动速度
      lastTime: 0,
      lastY: 0
    };
  },
  onLoad() {
    this.initDrawer();
  },
  onReady() {
    this.calculateMaxY();
  },
  methods: {
    initDrawer() {
      const systemInfo = uni.getSystemInfoSync();
      this.screenHeight = systemInfo.windowHeight;
      this.drawerY = this.screenHeight - 200; // 初始位置
      this.minY = this.screenHeight * 0.2; // 最小露出20%屏幕
    },
    calculateMaxY() {
      uni.createSelectorQuery().in(this).select('.drawer-main').boundingClientRect(rect => {
        if (rect) {
          this.maxY = this.screenHeight - rect.height;
          this.contentHeight = rect.height - 60; // 减去header高度
        }
      }).exec();
    },
    handleTouchStart(event) {
      this.startY = event.touches[0].clientY;
      this.lastY = this.startY;
      this.lastTime = Date.now();
      this.velocity = 0;
    },
    handleTouchMove(event) {
      const currentY = event.touches[0].clientY;
      const deltaY = currentY - this.startY;
      
      // 计算滑动速度
      const now = Date.now();
      const timeDelta = now - this.lastTime;
      if (timeDelta > 0) {
        this.velocity = (currentY - this.lastY) / timeDelta;
        this.lastY = currentY;
        this.lastTime = now;
      }
      
      // 限制滑动范围
      let newDrawerY = this.drawerY + deltaY;
      newDrawerY = Math.max(newDrawerY, this.minY);
      newDrawerY = Math.min(newDrawerY, this.screenHeight - 100); // 保留底部100px
      
      this.drawerY = newDrawerY;
      this.startY = currentY;
      
      // 阻止页面滚动
      event.preventDefault();
    },
    handleTouchEnd() {
      // 根据滑动速度决定是否自动展开/收起
      const threshold = 0.3; // 速度阈值
      
      if (Math.abs(this.velocity) > threshold) {
        if (this.velocity > 0) {
          // 向下滑动，收起抽屉
          this.animateDrawer(this.screenHeight - 150);
        } else {
          // 向上滑动，展开抽屉
          this.animateDrawer(this.minY);
        }
      } else {
        // 根据当前位置决定吸附到顶部还是底部
        const middle = (this.screenHeight - this.minY) / 2;
        if (this.drawerY < middle) {
          this.animateDrawer(this.minY);
        } else {
          this.animateDrawer(this.screenHeight - 150);
        }
      }
    },
    animateDrawer(targetY) {
      this.drawerY = targetY;
    }
  }
};
</script>

<style scoped>
.container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.map-box {
  width: 100%;
  height: 100%;
  position: fixed;
}

map {
  width: 100%;
  height: 100%;
}

.drawer {
  position: absolute;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  top: 0;
  transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 10;
}

.drawer-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  flex-shrink: 0;
  position: relative;
  background-color: #fff;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

.drawer-block {
  width: 60px;
  height: 6px;
  border-radius: 3px;
  background-color: #ddd;
  position: absolute;
  top: 10px;
}

.drawer-main {
  width: 100%;
  flex: 1;
  background-color: #fff;
  overflow: hidden;
}

.drawer-content {
  padding: 16px;
  box-sizing: border-box;
}

.content-item {
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}
</style>