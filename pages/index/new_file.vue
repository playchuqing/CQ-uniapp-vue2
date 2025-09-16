<template>
    <view class="container">
        <!-- 左侧分类栏 -->
        <view class="category-container">
            <scroll-view 
                class="category-scroll" 
                scroll-y 
                :scroll-into-view="'cat_' + currentIndex"
                scroll-with-animation
            >
                <view 
                    class="category-item" 
                    :class="{ 'active': currentIndex === index }" 
                    :id="'cat_' + index"
                    v-for="(item, index) in categoryList" 
                    :key="item.id" 
                    @click="scrollToCategory(index)"
                >
                    {{ item.name }}
                </view>
            </scroll-view>
        </view>
        
        <!-- 右侧商品区 -->
        <view class="goods-container">
            <scroll-view 
                class="goods-scroll" 
                scroll-y 
                @scroll="onGoodsScroll"
                :scroll-into-view="scrollIntoGoodsId"
                scroll-with-animation
            >
                <view 
                    class="goods-group" 
                    v-for="(group, index) in goodsList" 
                    :key="group.categoryId"
                    :id="'goods_' + index"
                >
                    <view class="group-title">{{ group.categoryName }}</view>
                    <view class="goods-list">
                        <view 
                            class="goods-item" 
                            v-for="(item, idx) in group.goods" 
                            :key="item.id"
                        >
                            <image class="goods-img" :src="item.image" mode="aspectFill"></image>
                            <view class="goods-info">
                                <view class="goods-name">{{ item.name }}</view>
                                <view class="goods-price">¥{{ item.price.toFixed(2) }}</view>
                            </view>
                        </view>
                    </view>
                </view>
            </scroll-view>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            categoryList: [], // 分类数据
            goodsList: [], // 商品数据
            currentIndex: 0, // 当前选中的分类索引
            scrollIntoGoodsId: '', // 控制右侧滚动的ID
            isScrolling: false, // 是否正在滚动
            scrollTimer: null, // 滚动定时器
            categoryPositions: [], // 分类位置信息
            isClick: false // 是否是点击触发的滚动
        }
    },
    onLoad() {
        this.initData();
        this.$nextTick(() => {
            this.updateCategoryPositions();
        });
    },
    methods: {
        // 初始化数据
        initData() {
            // 模拟分类数据
            this.categoryList = [];
            for (let i = 1; i <= 20; i++) {
                this.categoryList.push({
                    id: i,
                    name: `分类${i}`
                });
            }
            
            // 模拟商品数据
            this.goodsList = [];
            for (let i = 1; i <= 20; i++) {
                const goods = [];
                for (let j = 1; j <= 5; j++) {
                    goods.push({
                        id: i * 100 + j,
                        name: `商品${i}-${j}`,
                        price: Math.random() * 100 + 10,
                        image: `https://picsum.photos/seed/goods${i}${j}/200/200`
                    });
                }
                this.goodsList.push({
                    categoryId: i,
                    categoryName: `分类${i}`,
                    goods: goods
                });
            }
        },
        
        // 更新分类位置信息
        updateCategoryPositions() {
            const query = uni.createSelectorQuery().in(this);
            this.categoryPositions = [];
            
            // 获取每个分类容器的位置信息
            this.goodsList.forEach((_, index) => {
                query.select(`#goods_${index}`).boundingClientRect(rect => {
                    if (rect) {
                        this.categoryPositions[index] = {
                            top: rect.top,
                            height: rect.height,
                            bottom: rect.top + rect.height
                        };
                        
                        // 确保数据完整后进行排序
                        if (this.categoryPositions.length === this.goodsList.length) {
                            this.categoryPositions.sort((a, b) => a.top - b.top);
                        }
                    }
                }).exec();
            });
        },
        
        // 点击左侧分类，右侧滚动到对应分类
        scrollToCategory(index) {
            if (this.isScrolling || index === this.currentIndex) return;
            
            this.isClick = true;
            this.isScrolling = true;
            this.currentIndex = index;
            this.scrollIntoGoodsId = `goods_${index}`;
            
            // 滚动动画结束后重置状态
            setTimeout(() => {
                this.isScrolling = false;
                this.isClick = false;
            }, 500);
        },
        
        // 右侧商品滚动事件
        onGoodsScroll(e) {
            // 如果是点击触发的滚动，不处理
            if (this.isClick || this.isScrolling) return;
            
            const scrollTop = e.detail.scrollTop;
            console.log(scrollTop,1999)
            // 使用节流，避免频繁计算
            clearTimeout(this.scrollTimer);
            this.scrollTimer = setTimeout(() => {
                // 确保分类位置信息已初始化
                if (this.categoryPositions.length !== this.goodsList.length) {
                    this.updateCategoryPositions();
                    return;
                }
                
                // 找到当前应该高亮的分类
                let currentIndex = 0;
                const windowHeight = uni.getSystemInfoSync().windowHeight;
                
                // 遍历所有分类区域，找到在可视区域内占比最大的分类
                let maxVisibleRatio = 0;
                this.categoryPositions.forEach((pos, index) => {
                    // 计算分类区域在可视区域内的部分
                    const visibleTop = Math.max(scrollTop, pos.top);
                    const visibleBottom = Math.min(scrollTop + windowHeight, pos.bottom);
                    const visibleHeight = visibleBottom - visibleTop;
                    
                    // 计算可见比例
                    const visibleRatio = visibleHeight / pos.height;
                    
                    // 如果可见比例大于0.5或者比之前的都大，则认为这个分类是当前主要可见的
                    if ((visibleRatio > 0.5 && visibleRatio > maxVisibleRatio) || 
                        (visibleRatio > maxVisibleRatio && visibleRatio > 0.2)) {
                        maxVisibleRatio = visibleRatio;
                        currentIndex = index;
                    }
                });
                
                // 更新当前选中的分类
                if (currentIndex !== this.currentIndex) {
                    this.currentIndex = currentIndex;
                }
            }, 50);
        }
    },
    onReady() {
        this.updateCategoryPositions();
    },
    onShow() {
        this.updateCategoryPositions();
    },
    onPageScroll() {
        this.updateCategoryPositions();
    }
}
</script>

<style lang="scss">
// 保持原有样式不变
.container {
    display: flex;
    height: 100vh;
}

// 左侧分类栏样式
.category-container {
    width: 20%;
    background-color: #f8f8f8;
}

.category-scroll {
    height: 100%;
}

.category-item {
    height: 60px;
    line-height: 60px;
    text-align: center;
    font-size: 14px;
    border-bottom: 1px solid #eee;
    color: #333;
    background-color: #f8f8f8;
    
    &.active {
        color: #ff5500;
        background-color: #fff;
        position: relative;
        
        &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 3px;
            height: 20px;
            background-color: #ff5500;
        }
    }
}

// 右侧商品区样式
.goods-container {
    width: 80%;
    background-color: #fff;
}

.goods-scroll {
    height: 100%;
}

.goods-group {
    padding: 0 15px;
}

.group-title {
    height: 40px;
    line-height: 40px;
    font-size: 16px;
    font-weight: bold;
    color: #333;
}

.goods-list {
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 15px;
}

.goods-item {
    width: 50%;
    padding: 5px;
    box-sizing: border-box;
}

.goods-img {
    width: 100%;
    height: 120px;
    border-radius: 8px;
}

.goods-info {
    padding: 5px 0;
}

.goods-name {
    font-size: 14px;
    color: #333;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.goods-price {
    font-size: 16px;
    color: #ff5500;
    margin-top: 5px;
}
</style>    