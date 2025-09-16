<template>
    <view class="container">
        <!-- 分类内容区 -->
        <scroll-view class="content" scroll-y>
            <!-- 分类图片轮播 -->
            <view class="category-banner">
                <image class="banner-image" src="https://picsum.photos/seed/layoutbanner/750/300" mode="aspectFill" />
                <view class="banner-overlay"></view>
                <view class="banner-title">布局</view>
            </view>
            
            <!-- 子类列表 -->
            <view class="subcategory-list">
                <view class="subcategory-item"
                      @click="navigateToSubcategory('/pages/cq/layout/grid/grid-counter-demo')">
                    <view class="item-cover">
                        <image class="cover-image" mode="aspectFill" />
                        <view class="cover-mask"></view>
                    </view>
                    <view class="item-info">
                        <view class="item-title">grid布局与计数器</view>
                        <view class="item-desc">grid按列排序，和css计数器使用</view>
                    </view>
                    <view class="item-action">
                        <text class="action-icon uni-icon uni-icon-arrowright"></text>
                    </view>
                </view>
				<view class="subcategory-item"
				      @click="navigateToSubcategory('/pages/cq/grid_imgs_count')">
				    <view class="item-cover">
				        <image class="cover-image" mode="aspectFill" />
				        <view class="cover-mask"></view>
				    </view>
				    <view class="item-info">
				        <view class="item-title">图片溢出计数</view>
				        <view class="item-desc">九宫格图片布局溢出计数</view>
				    </view>
				    <view class="item-action">
				        <text class="action-icon uni-icon uni-icon-arrowright"></text>
				    </view>
				</view>
            </view>
			<!-- 分类图片轮播 -->
			<view class="category-banner">
			    <image class="banner-image" src="https://picsum.photos/seed/layoutbanner/750/300" mode="aspectFill" />
			    <view class="banner-overlay"></view>
			    <view class="banner-title">页面示例</view>
			</view>
			
			<!-- 子类列表 -->
			<view class="subcategory-list">
			    <view class="subcategory-item"
			          >
			        <view class="item-cover">
			            <image class="cover-image" mode="aspectFill" />
			            <view class="cover-mask"></view>
			        </view>
			        <view class="item-info">
			            <view class="item-title">商家详情页</view>
			            <view class="item-desc">
							<view class="theme-btn" @click="navigateToSubcategory('/pages/app_page/shop_info?type=1')">介绍</view>
							<view class="theme-btn" @click="navigateToSubcategory('/pages/app_page/shop_info?type=2')">商品列表</view>
						</view>
			        </view>
			        <view class="item-action">
			            <text class="action-icon uni-icon uni-icon-arrowright"></text>
			        </view>
			    </view>
				<view class="subcategory-item" @click="navigateToSubcategory('/pages/app_page/sign_in')"
				      >
				    <view class="item-cover">
				        <image class="cover-image" mode="aspectFill" />
				        <view class="cover-mask"></view>
				    </view>
				    <view class="item-info">
				        <view class="item-title">签到页</view>
				        <view class="item-desc">
							签到页-示例
						</view>
				    </view>
				    <view class="item-action">
				        <text class="action-icon uni-icon uni-icon-arrowright"></text>
				    </view>
				</view>
				<view class="subcategory-item" @click="navigateToSubcategory('/pages/app_page/l_signature')"
				      >
				    <view class="item-cover">
				        <image class="cover-image" mode="aspectFill" />
				        <view class="cover-mask"></view>
				    </view>
				    <view class="item-info">
				        <view class="item-title">签名</view>
				        <view class="item-desc">
							签名页-示例
						</view>
				    </view>
				    <view class="item-action">
				        <text class="action-icon uni-icon uni-icon-arrowright"></text>
				    </view>
				</view>
			</view>
			
			<!-- 效果展示 -->
			<view class="category-banner">
			    <image class="banner-image" src="https://picsum.photos/seed/layoutbanner/750/300" mode="aspectFill" />
			    <view class="banner-overlay"></view>
			    <view class="banner-title">效果展示/功能例子</view>
			</view>
			<!-- 子类列表 -->
			<view class="subcategory-list">
			    <view class="subcategory-item" @click="navigateToSubcategory('/pages/cq/pk_dom')"
			          >
			        <view class="item-cover">
			            <image class="cover-image" mode="aspectFill" />
			            <view class="cover-mask"></view>
			        </view>
			        <view class="item-info">
			            <view class="item-title">pk-投票效果</view>
			            <view class="item-desc">
			    			签到页-示例
			    		</view>
			        </view>
			        <view class="item-action">
			            <text class="action-icon uni-icon uni-icon-arrowright"></text>
			        </view>
			    </view>
			</view>
		</scroll-view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            
        }
    },
    onLoad() {
        // 页面加载时执行
    },
    onShow() {
        // 页面显示时执行
    },
    onReachBottom() {
        // 页面滚动到底部时执行
    },
    methods: {
        // 事件处理方法
        navigateToSubcategory(url) {
            // 导航到子类详情页
            uni.navigateTo({
                url: url
            });
        }
    }
}
</script>

<style scoped lang="scss">
.container {
    padding: 0;
    background-color: #f7f8fa;
    height: 100vh;
}

.content {
    height: 100%;
}

.category-banner {
    position: relative;
    height: 360rpx;
    
    .banner-image {
        width: 100%;
        height: 100%;
    }
    
    .banner-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 180rpx;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
    }
    
    .banner-title {
        position: absolute;
        bottom: 40rpx;
        left: 40rpx;
        font-size: 56rpx;
        font-weight: bold;
        color: white;
        text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.3);
    }
}

.subcategory-list {
    padding: 30rpx 20rpx;
    
    .subcategory-item {
        margin-bottom: 30rpx;
        border-radius: 20rpx;
        overflow: hidden;
        background-color: white;
        box-shadow: 0 5rpx 20rpx rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: row;
        height: 220rpx;
        
        .item-cover {
            flex: 1;
            position: relative;
            height: 100%;
            
            .cover-image {
                width: 100%;
                height: 100%;
            }
            
            .cover-mask {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-color: rgba(0, 0, 0, 0.1);
            }
        }
        
        .item-info {
            flex: 2;
            padding: 30rpx 40rpx;
            display: flex;
            flex-direction: column;
            justify-content: center;
            
            .item-title {
                font-size: 36rpx;
                font-weight: bold;
                color: #333;
                margin-bottom: 10rpx;
            }
            
            .item-desc {
                font-size: 28rpx;
                color: #666;
                line-height: 1.4;
            }
        }
        
        .item-action {
            width: 80rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            
            .action-icon {
                font-size: 32rpx;
                color: #999;
            }
        }
    }
}
.theme-btn {
	color: #fff;
	background: #97a8e3;
	border-radius: 6rpx;
	padding: 4rpx 10rpx;
	text-align: center;
	display: inline-flex;
	margin-right: 10rpx;
}
</style>
    