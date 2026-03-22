# WaterfallList 瀑布流组件使用文档（Uniapp 小程序）

## 简介
WaterfallList 是一个适用于 Uniapp 小程序的瀑布流布局组件，支持动态加载、高度自适应、自定义内容等功能，可灵活应用于商品列表、图片展示等场景。

## 组件特性
- 自动将列表数据分配到左右两列，保持列高平衡
- 支持图片加载后自动计算高度并调整布局
- 包含空数据、加载中、没有更多数据等状态展示
- 支持自定义列表项、空数据、加载中及没有更多状态的内容
- 支持列表项点击事件

## 安装说明
将组件文件 `WaterfallList.vue` 放入项目的组件目录（如 `components`）中，在需要使用的页面中引入即可。

## 使用示例

### 基础用法
```vue
<template>
  <view class="container">
    <WaterfallList 
      :list="goodsList" 
      :loading="loading" 
      :noMore="noMore"
      @item-click="handleItemClick"
    >
      <!-- 列表项内容 -->
      <template #item="{ item }">
        <view class="goods-item">
          <image 
            :src="item.imgUrl" 
            mode="widthFix"
            @load="onImageLoad(item)"
          ></image>
          <text class="goods-name">{{ item.name }}</text>
          <text class="goods-price">¥{{ item.price }}</text>
        </view>
      </template>
    </WaterfallList>
  </view>
</template>

<script>
import WaterfallList from '@/components/WaterfallList.vue';

export default {
  components: {
    WaterfallList
  },
  data() {
    return {
      goodsList: [],
      loading: false,
      noMore: false,
      page: 1
    };
  },
  onLoad() {
    this.loadData();
  },
  methods: {
    // 加载数据
    loadData() {
      this.loading = true;
      // 模拟接口请求
      setTimeout(() => {
        const newData = [
          { id: 1, name: '商品1', price: 99, imgUrl: '/static/img1.jpg' },
          { id: 2, name: '商品2', price: 199, imgUrl: '/static/img2.jpg' },
          // ...更多数据
        ];
        this.goodsList = [...this.goodsList, ...newData];
        this.loading = false;
        // 判断是否还有更多数据
        this.noMore = this.page >= 3;
      }, 1000);
    },
    // 处理列表项点击
    handleItemClick(item) {
      console.log('点击了', item);
    },
    // 图片加载完成后通知组件重新计算高度
    onImageLoad(item) {
      this.$refs.waterfallList.onImageLoad(item);
    }
  },
  onReachBottom() {
    if (!this.loading && !this.noMore) {
      this.page++;
      this.loadData();
    }
  }
};
</script>
```

### 自定义状态展示
```vue
<WaterfallList 
  ref="waterfallList"
  :list="list" 
  :loading="loading" 
  :noMore="noMore"
  uniqueKey="productId"
>
  <!-- 列表项 -->
  <template #item="{ item }">
    <!-- 自定义列表项内容 -->
  </template>
  
  <!-- 空数据状态 -->
  <template #empty>
    <view class="custom-empty">
      <image src="/static/empty.png" mode="widthFix"></image>
      <text>暂无相关商品</text>
      <button @click="refresh">重新加载</button>
    </view>
  </template>
  
  <!-- 加载中状态 -->
  <template #loading>
    <view class="custom-loading">
      <view class="loading-spinner"></view>
      <text>努力加载中...</text>
    </view>
  </template>
  
  <!-- 没有更多状态 -->
  <template #no-more>
    <text class="custom-no-more">已经到底啦~</text>
  </template>
</WaterfallList>
```

## 属性说明

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| list | Array | [] | 必选，瀑布流展示的数据列表 |
| uniqueKey | String | 'id' | 列表项的唯一标识字段名，用于区分不同项 |
| calcHeightOnImgLoad | Boolean | true | 是否在图片加载完成后重新计算项目高度 |
| defaultItemHeight | Number | 400 | 列表项默认高度，在图片加载完成前使用 |
| preserveScroll | Boolean | true | 是否保持滚动位置 |
| loading | Boolean | false | 是否显示加载中状态 |
| noMore | Boolean | false | 是否显示没有更多数据状态 |

## 事件说明

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| item-click | 列表项被点击时触发 | 被点击的列表项数据 |

## 插槽说明

| 插槽名 | 说明 | 作用域参数 |
|--------|------|------------|
| item | 列表项内容 | { item: 列表项数据, index: 索引 } |
| empty | 空数据状态展示内容 | - |
| loading | 加载中状态展示内容 | - |
| no-more | 没有更多数据状态展示内容 | - |

## 方法说明

| 方法名 | 说明 | 参数 |
|--------|------|------|
| onImageLoad | 通知组件图片加载完成，需要重新计算高度 | item: 包含该图片的列表项数据 |

## 注意事项
1. 当 `calcHeightOnImgLoad` 为 `true` 时，需要在图片加载完成后调用 `onImageLoad` 方法通知组件重新计算高度
2. 列表项数据必须包含 `uniqueKey` 指定的字段，且值唯一
3. 加载更多数据时，只需将新数据添加到 `list` 数组中即可，组件会自动处理新增数据
4. 当需要重新初始化列表（如筛选条件改变），直接替换 `list` 数组即可

## 样式自定义
组件样式使用 scoped 隔离，如需修改样式，可以通过深度选择器（::v-deep）覆盖默认样式：

```scss
::v-deep .waterfall-container {
  gap: 10rpx; // 修改列间距
}

::v-deep .waterfall-item {
  border-radius: 10rpx; // 修改列表项圆角
  box-shadow: none; // 移除阴影
}
```