<template>
  <view class="container">
    <!-- 列表容器 -->
    <view class="product-list">
      <!-- 列表项，使用v-for循环渲染，根据index应用不同样式 -->
      <view 
        :class="{'product-card': true, 'featured': index === 1, 'trending': index === 3}" 
        v-for="(item, index) in list" 
        :key="item"
      >
        <!-- 商品图片区域 -->
        <view class="product-image">
          <image :src="`https://picsum.photos/100/100?random=${item}`" mode="aspectFill" alt="商品图片"></image>
          <!-- 特色标签 -->
          <view v-if="index === 1" class="tag featured-tag">精选</view>
          <!-- 热销标签 -->
          <view v-if="index === 3" class="tag trending-tag">热销</view>
        </view>
        
        <!-- 商品信息区域 -->
        <view class="product-info">
          <view class="product-title">商品名称 {{item}}</view>
          <view class="product-price">¥{{item * 10 + 99}}</view>
          <view class="product-rating">
            <text class="star-icon">★★★★☆</text>
            <text class="rating-text">({{item * 10 + 20}})</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 加载提示 -->
    <view class="loading" v-if="isLoading">
      <text>加载中...</text>
    </view>
    
    <!-- 没有更多数据 -->
    <view class="no-more" v-if="!hasMore && list.length > 0">
      <text>已显示全部商品</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      list: [],           // 存储列表数据
      limit: 5,           // 每页显示数量
      page: 1,            // 当前页码
      total: 18,          // 数据总数
      isLoading: false,   // 是否正在加载
      hasMore: true       // 是否还有更多数据
    }
  },
  
  // 页面加载时初始化数据
  onLoad() {
    this.getList();
  },
  
  // 页面触底时加载更多数据
  onReachBottom() {
    if (!this.hasMore) {
      console.log('已加载全部数据');
      return;
    }
    
    if (this.isLoading) {
      console.log('正在加载中，请稍后...');
      return;
    }
    
    this.loadMore();
  },
  
  methods: {
    // 获取列表数据
    getList() {
      this.isLoading = true;
      
      // 模拟API请求延迟
      setTimeout(() => {
        // 生成当前页数据
        const startIndex = (this.page - 1) * this.limit;
        const endIndex = startIndex + this.limit;
        
        // 处理最后一页数据不足的情况
        const actualLimit = endIndex > this.total ? this.total - startIndex : this.limit;
        
        for (let i = 0; i < actualLimit; i++) {
          this.list.push(startIndex + i);
        }
        
        // 判断是否还有更多数据
        this.hasMore = this.list.length < this.total;
        
        this.isLoading = false;
        
        console.log(`第${this.page}页数据加载完成，共${this.list.length}条`);
      }, 1500);
    },
    
    // 加载更多数据
    loadMore() {
      this.page++;
      this.getList();
    }
  }
}
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  padding: 20rpx 0 176rpx;
  background-color: #f8f8f8;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  padding: 0 20rpx;
  gap: 20rpx;
}

.product-card {
  width: calc((100% - 20rpx) / 2);
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4rpx);
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
  }
}

.product-image {
  position: relative;
  width: 100%;
  height: 360rpx;
  overflow: hidden;
  
  image {
    width: 100%;
    height: 100%;
    transition: transform 0.5s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
}

.tag {
  position: absolute;
  top: 12rpx;
  left: 12rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #fff;
  z-index: 10;
}

.featured-tag {
  background-color: #ff4500;
}

.trending-tag {
  background-color: #ffb703;
}

.product-info {
  padding: 16rpx;
}

.product-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 8rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-price {
  font-size: 32rpx;
  font-weight: 600;
  color: #ff4500;
  margin-bottom: 8rpx;
}

.product-rating {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #999;
  
  .star-icon {
    color: #ffb703;
    margin-right: 4rpx;
  }
}

.loading, .no-more {
  width: 100%;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #999;
  margin: 20rpx 0;
}

// 特色商品样式
.featured {
  border: 2rpx solid #ff4500;
}

// 热销商品样式
.trending {
  border: 2rpx solid #ffb703;
}
</style>