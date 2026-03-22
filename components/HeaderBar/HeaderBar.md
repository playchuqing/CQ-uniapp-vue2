# HeaderBar 导航栏组件使用文档（Uniapp 小程序）

## 简介
HeaderBar 是一款适用于 Uniapp 小程序的自定义导航栏组件，支持滚动渐显、自定义背景/文字样式、返回/首页跳转、自定义内容等功能，适配 H5、APP、微信小程序等多端。

## 核心特性
- 支持滚动距离触发背景渐显效果
- 自动适配不同端的状态栏、胶囊按钮高度
- 可自定义背景色、文字色、背景图
- 内置返回/首页跳转逻辑，支持自定义首页路径
- 支持插槽自定义导航栏内容

## 安装说明
将组件文件 `HeaderBar.vue` 放入项目组件目录（如 `components`），在需要使用的页面中引入即可。

## 基础用法
### 1. 普通导航栏（无渐显）
```vue
<template>
  <view>
    <HeaderBar
      BarTitle="首页"  <!-- 导航栏标题 -->
      :Config="{
        backgroundColor: '#fff',  // 背景色
        color: '#333'             // 文字颜色
      }"
      :Back="true"  <!-- 是否显示返回按钮 -->
      homePath="/pages/index/home"  <!-- 首页路径 -->
    />
    <!-- 页面内容 -->
  </view>
</template>

<script>
import HeaderBar from '@/components/HeaderBar.vue';

export default {
  components: { HeaderBar }
};
</script>
```

### 2. 滚动渐显导航栏（核心用法）
需在页面 `onPageScroll` 中监听滚动距离，计算透明度比例后传给组件：
```vue
<template>
  <view>
    <!-- 开启渐显功能 -->
    <HeaderBar
      :OpacityScroll="true"  <!-- 必须开启，才会触发渐显 -->
      :scrollTop="scrollRatio"  <!-- 滚动透明度比例（0-1） -->
      BarTitle="滚动渐显示例"
      :Config="{
        backgroundColor: '#fff',  // 渐显后的背景色
        color: '#333'             // 渐显后的文字色
      }"
      :showbgImg="false"  <!-- 渐显模式建议关闭背景图 -->
    />

    <!-- 页面长内容（需足够长以触发滚动） -->
    <view class="page-content">
      <!-- 内容区域 -->
    </view>
  </view>
</template>

<script>
import HeaderBar from '@/components/HeaderBar.vue';

export default {
  components: { HeaderBar },
  data() {
    return {
      scrollRatio: 0  // 透明度比例（0=完全透明，1=完全显示）
    };
  },
  // 关键：监听页面滚动事件
  onPageScroll(e) {
    const scrollTop = e.scrollTop;  // 获取滚动距离（px）
    const maxScroll = 100;          // 触发完全渐显的滚动距离（建议100-200px）
    
    // 计算比例：0-maxScroll区间内，比例从0→1；超过maxScroll固定为1
    this.scrollRatio = scrollTop > maxScroll ? 1 : scrollTop / maxScroll;
  }
};
</script>

<style scoped>
.page-content {
  height: 2000rpx;  /* 模拟长内容 */
  padding-top: 20rpx;
  background-color: #f5f5f5;
}
</style>
```

### 3. 带背景图的导航栏
```vue
<HeaderBar
  BarTitle="背景图导航"
  :showbgImg="true"  <!-- 显示背景图 -->
  :OpacityScroll="false"  <!-- 关闭渐显（也可同时开启） -->
  :Config="{
    bgUrl: '/static/images/header-bg.png',  // 背景图路径
    backgroundColor: 'transparent',        // 背景透明（显示背景图）
    color: '#fff'                          // 白色文字（适配背景图）
  }"
/>
```

### 4. 自定义导航栏内容（插槽用法）
```vue
<HeaderBar
  :OpacityScroll="true"
  :scrollTop="scrollRatio"
>
  <!-- 插槽自定义导航内容，覆盖默认的标题和返回按钮 -->
  <template>
    <view class="custom-header">
      <button @click="goBack" class="back-btn">返回</button>
      <view class="custom-title">自定义标题</view>
      <button @click="goSearch" class="search-btn">搜索</button>
    </view>
  </template>
</HeaderBar>

<script>
export default {
  methods: {
    goBack() {
      // 自定义返回逻辑
      uni.navigateBack();
    },
    goSearch() {
      // 搜索逻辑
    }
  }
};
</script>

<style scoped>
.custom-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 30rpx;
}
.back-btn, .search-btn {
  font-size: 28rpx;
  color: #333;
  background: transparent;
}
.custom-title {
  font-size: 32rpx;
  font-weight: 600;
}
</style>
```

## 属性说明
| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| Config | Object | `{indexBgHid: false, backgroundColor: '#fff', color: '#333', bgUrl: ''}` | 导航栏样式配置：<br>- `indexBgHid`：是否隐藏背景图容器<br>- `backgroundColor`：背景色<br>- `color`：文字颜色<br>- `bgUrl`：背景图路径 |
| homePath | String | `/pages/index/home` | 首页路径（点击首页按钮时跳转） |
| scrollTop | Number | 0 | 滚动透明度比例（仅 `OpacityScroll=true` 时生效），取值范围 0-1 |
| BarTitle | String | 'navigationBar' | 导航栏标题 |
| showbgImg | Boolean | false | 是否显示背景图 |
| OpacityScroll | Boolean | false | 是否开启滚动渐显功能 |
| Back | Boolean | true | 是否显示返回/首页按钮 |

## 事件说明
| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| 无 | 组件内置返回/首页跳转逻辑，无需额外绑定事件 | - |

## 插槽说明
| 插槽名 | 说明 | 作用域参数 |
|--------|------|------------|
| 默认插槽 | 自定义导航栏内容，覆盖默认的标题和返回按钮 | - |

## 关键配置说明
### 1. 滚动渐显核心逻辑
- 开启 `OpacityScroll=true` 后，组件会监听 `scrollTop` 属性变化。
- `scrollTop` 取值 0 时，导航栏背景完全透明；取值 1 时，完全显示背景色。
- 页面需通过 `onPageScroll` 计算滚动比例（建议滚动 100-200px 完成渐显）。

### 2. 多端适配说明
- 组件自动获取状态栏高度、胶囊按钮位置，适配微信小程序、H5、APP。
- 小程序端导航栏总高度 = 状态栏高度 + 胶囊按钮高度 + 上下间距。
- H5/APP 端导航栏总高度 = 状态栏高度 + 44px（默认标题栏高度）。

### 3. 返回/首页按钮逻辑
- 当页面栈长度 = 1 时（当前是首页），返回按钮显示为“首页图标”，点击跳转 `homePath` 配置的路径。
- 当页面栈长度 > 1 时，返回按钮显示为“返回图标”，点击触发 `uni.navigateBack()`。

## 常见问题排查
1. **滚动渐显不生效？**
   - 检查是否开启 `OpacityScroll=true`。
   - 确认 `scrollTop` 传入的是 0-1 之间的数值（而非直接传入滚动距离 px）。
   - 页面需有足够长的内容以触发 `onPageScroll`。

2. **导航栏高度异常？**
   - 组件会自动获取系统信息计算高度，无需手动设置。
   - 若小程序端高度异常，检查是否在 `created` 钩子中获取胶囊按钮信息（组件已处理，无需修改）。

3. **背景图不显示？**
   - 确保 `showbgImg=true`。
   - 检查 `Config.bgUrl` 路径是否正确（相对路径需以 `/` 开头）。
   - 渐显模式下，背景图可能被透明背景覆盖，建议关闭渐显或调整背景图层级。

## 扩展用法
### 自定义渐显区间
```javascript
// 页面 onPageScroll 中，滚动过顶部banner后完全渐显
onPageScroll(e) {
  const scrollTop = e.scrollTop;
  const bannerHeight = 150;  // 顶部banner高度（px）
  // 滚动距离超过banner高度后，完全显示导航栏
  this.scrollRatio = scrollTop > bannerHeight ? 1 : scrollTop / bannerHeight;
}
```

### 渐变背景色
```vue
<HeaderBar
  :OpacityScroll="true"
  :scrollTop="scrollRatio"
  :Config="{
    backgroundColor: 'linear-gradient(to right, #1989fa, #409eff)',  // 渐变背景
    color: '#fff'
  }"
/>
```

要不要我帮你**添加组件样式自定义示例**（比如修改导航栏高度、按钮样式），或者优化滚动渐显的过渡效果？