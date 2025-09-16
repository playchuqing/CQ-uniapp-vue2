# CqMovableArea 可移动区域组件使用文档

## 一、组件概述

CqMovableArea 是一个高度可定制的多平台兼容组件，支持在微信小程序、Web 端 H5 和 App 平台上实现元素的自由移动和边缘吸附功能。组件提供丰富的配置选项，可满足不同场景下的交互需求。

## 二、安装与引入

### 1. 安装

将组件文件 `CqMovableArea.vue` 复制到项目的组件目录中。

### 2. 在页面中引入

```vue
<template>
  <view class="content">
    <CqMovableArea>
      <!-- 自定义内容 -->
      <view slot="main" class="custom-content">自定义按钮</view>
    </CqMovableArea>
  </view>
</template>

<script>
import CqMovableArea from '@/components/CqMovableArea.vue'

export default {
  components: {
    CqMovableArea
  }
}
</script>
```

## 三、组件参数

| 参数名               | 类型       | 默认值       | 描述                                                                 |
|----------------------|------------|--------------|----------------------------------------------------------------------|
| containerType        | String     | 'viewport'   | 容器类型：'container'（根据容器）或 'viewport'（根据视口）          |
| containerW           | Number     | 0            | 容器宽度（仅当 containerType 为 'container' 时有效）                |
| containerH           | Number     | 0            | 容器高度（仅当 containerType 为 'container' 时有效）                |
| viewWidth            | Number     | 65           | 移动区域宽度                                                         |
| viewHeight           | Number     | 65           | 移动区域高度                                                         |
| initXPercent         | Number     | 80           | X 轴初始位置百分比 (0-100)                                            |
| initYPercent         | Number     | 80           | Y 轴初始位置百分比 (0-100)                                            |
| rememberPosition     | Boolean    | true         | 是否记忆位置                                                         |
| storageKey           | String     | 'movableViewPosition' | 存储位置的键名                                                      |
| disabled             | Boolean    | false        | 是否禁用移动                                                         |
| enableAdsorb         | Boolean    | true         | 是否显示吸附效果                                                     |
| adsorbDirection      | String     | 'both'       | 吸附方向：'horizontal'（水平）、'vertical'（垂直）、'both'（双向）  |
| horizontalAdsorbMargin | Number   | 0            | 水平吸附边距（距离边缘的距离）                                       |
| verticalAdsorbMargin  | Number   | 0            | 垂直吸附边距（距离边缘的距离）                                       |

## 四、事件

| 事件名       | 描述                     | 返回参数                  |
|--------------|--------------------------|---------------------------|
| move-start   | 开始移动时触发           | { x: 当前X坐标, y: 当前Y坐标 } |
| moving       | 移动过程中触发           | { x: 当前X坐标, y: 当前Y坐标 } |
| move-end     | 移动结束时触发           | { x: 当前X坐标, y: 当前Y坐标 } |
| tap          | 单击时触发               | { x: 当前X坐标, y: 当前Y坐标 } |
| double-tap   | 双击时触发               | { x: 当前X坐标, y: 当前Y坐标 } |

## 五、使用示例

### 1. 基本用法

```vue
<CqMovableArea />
```

### 2. 自定义样式和内容

```vue
<CqMovableArea 
  :viewWidth="80" 
  :viewHeight="80"
  :initXPercent="50"
  :initYPercent="50">
  <view slot="main" class="custom-btn">
    <text class="iconfont icon-message"></text>
    <text class="text">消息</text>
  </view>
</CqMovableArea>

<style>
.custom-btn {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #409eff, #7cb305);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.5);
}

.iconfont {
  font-size: 28px;
}

.text {
  font-size: 12px;
  margin-top: 4px;
}
</style>
```

### 3. 禁用移动和记忆位置

```vue
<CqMovableArea 
  :disabled="true" 
  :rememberPosition="false" />
```

### 4. 自定义吸附边距

```vue
<CqMovableArea 
  :enableAdsorb="true" 
  :adsorbDirection="horizontal"
  :horizontalAdsorbMargin="15" />
```

### 5. 监听事件

```vue
<CqMovableArea 
  @tap="handleTap" 
  @double-tap="handleDoubleTap" 
  @move-end="handleMoveEnd" />

<script>
export default {
  methods: {
    handleTap(position) {
      console.log('点击位置:', position);
    },
    handleDoubleTap(position) {
      console.log('双击位置:', position);
      // 双击后执行特定操作
    },
    handleMoveEnd(position) {
      console.log('移动结束位置:', position);
    }
  }
}
</script>
```

## 六、注意事项

1. 当 containerType 为 'container' 时，确保 containerW 和 containerH 大于 viewWidth 和 viewHeight 的两倍，否则组件会自动调整容器大小。

2. 如需在不同平台使用不同样式，可通过条件编译实现：

```vue
<template>
  <CqMovableArea>
    #ifdef H5
    <view slot="main" class="h5-style">H5平台按钮</view>
    #endif
    
    #ifdef MP-WEIXIN
    <view slot="main" class="wechat-style">微信小程序按钮</view>
    #endif
    
    #ifdef APP-PLUS
    <view slot="main" class="app-style">App平台按钮</view>
    #endif
  </CqMovableArea>
</template>
```

3. 组件使用了 Font Awesome 图标，确保项目中已正确引入。

## 七、常见问题

1. **组件在某些平台无法移动**
   - 检查是否设置了 disabled 为 true
   - 确认平台相关的事件处理是否正确

2. **吸附效果不生效**
   - 确保 enableAdsorb 设置为 true
   - 检查 adsorbDirection 参数是否正确

3. **位置记忆功能失效**
   - 确认 rememberPosition 设置为 true
   - 检查 storageKey 是否与其他存储键冲突

通过以上配置和使用方法，你可以轻松在项目中集成可移动区域组件，并根据需求进行个性化定制。