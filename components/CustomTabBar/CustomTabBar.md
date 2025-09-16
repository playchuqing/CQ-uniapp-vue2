# CustomTabBar 自定义导航组件使用文档

## 1. 组件介绍
`CustomTabBar` 是一个自定义的底部导航组件，用于在应用中实现页面间的导航切换，支持图标和文字显示，并会自动高亮当前选中的导航项。

## 2. 组件引入

### 2.1 引入方式
在需要使用底部导航的页面中引入组件：
```vue
<template>
  <view>
    <!-- 页面内容 -->
    <CustomTabBar :pathPage="currentPage" />
  </view>
</template>

<script>
import CustomTabBar from '@/components/CustomTabBar.vue' // 根据实际组件路径调整

export default {
  components: {
    CustomTabBar
  },
  data() {
    return {
      currentPage: '/pages/index/pet_calendar' // 当前页面路径
    }
  }
}
</script>
```

## 3. 组件属性

| 属性名 | 类型 | 是否必填 | 默认值 | 说明 |
|--------|------|----------|--------|------|
| pathPage | String | 是 | `/pages/index/index` | 当前页面的路径，用于高亮显示对应的导航项，需与 `tabBarList` 中的 `pagePath` 对应 |

### 3.1 属性验证
`pathPage` 会进行有效性验证，确保其为非空字符串，若验证失败会报错。

## 4. 导航项配置

组件内部的 `tabBarList` 数组定义了所有导航项，每个导航项包含以下属性：

| 属性名 | 类型 | 说明 |
|--------|------|------|
| pagePath | String | 导航项对应的页面路径 |
| iconPath | String | 未选中状态下的图标路径 |
| selectedIconPath | String | 选中状态下的图标路径 |
| text | String | 导航项显示的文字 |

### 4.1 默认配置示例
```javascript
tabBarList: [{
  pagePath: "/pages/index/pet_calendar",
  iconPath: "/static/tabbar/home.png",
  selectedIconPath: "/static/tabbar/home-active.png",
  text: "首页"
},
{
  pagePath: "/pages/index/index",
  iconPath: "/static/tabbar/my.png",
  selectedIconPath: "/static/tabbar/my-active.png",
  text: "个人中心"
}]
```

### 4.2 自定义导航项
如需修改导航项，直接修改 `tabBarList` 数组即可添加、删除或修改导航项信息。

## 5. 跳转逻辑

点击导航项时，组件会根据页面类型自动选择合适的跳转方式：

1. **导航栏页面（在 `tabBarList` 中存在）**：
   - 优先使用 `uni.switchTab` 进行跳转
   - 若跳转失败，会自动尝试 `uni.reLaunch` 重新加载页面

2. **非导航栏页面**：
   - 使用 `uni.navigateTo` 进行跳转

3. **当前页面**：
   - 点击当前已选中的导航项时，不会执行任何跳转操作

## 6. 样式说明

### 6.1 基础样式
- 导航栏固定在页面底部，宽度为100%
- 底部有阴影效果（`0px 0px 8px 0px rgba(99, 99, 99, 0.1)`）
- 自动适配iOS设备的底部安全区域

### 6.2 导航项样式
- 每个导航项平均分配宽度（flex: 1 0）
- 图标大小：46rpx × 46rpx
- 文字大小：26rpx
- 图标与文字间距：8rpx
- 未选中状态颜色：`#bfbfbf`
- 选中状态颜色：`#2c2c2c`

## 7. 注意事项

1. 确保 `pathPage` 的值与当前页面的实际路径完全一致，否则无法正确高亮选中项
2. 图标路径需正确指向实际的图片资源位置
3. 若需要调整样式，可修改组件内的 `<style>` 部分（使用scss语法）
4. 组件会自动计算自身高度并存储在 `tabbarHeight` 中，用于适配页面内容不被导航栏遮挡

## 8. 方法说明

| 方法名 | 说明 | 参数 | 返回值 |
|--------|------|------|--------|
| pageLink | 处理页面跳转逻辑 | url（目标页面路径） | 无 |
| isTabBarPage | 判断页面是否为导航栏页面 | pathPath（页面路径） | Boolean（是否为导航栏页面） |
| getTabbarHeight | 计算导航栏高度并存储 | 无 | 无 |