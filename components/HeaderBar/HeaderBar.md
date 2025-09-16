# HeaderBar 组件使用文档

## 一、组件概述
`HeaderBar` 是一个用于自定义顶部导航栏的组件，支持在不同平台（H5、小程序、APP）上使用。它提供了丰富的配置选项，如背景颜色、标题、返回按钮等，还支持滑动显示导航栏背景的功能。

## 二、安装与引入

### 1. 组件安装
将 `HeaderBar` 组件文件复制到项目的组件目录中，例如：`/components/HeaderBar/index.vue`

### 2. 全局引入（推荐）
在 `main.js` 中全局引入组件：
```javascript
import HeaderBar from './components/HeaderBar/index.vue';

// 全局注册组件
Vue.component('HeaderBar', HeaderBar);
```

### 3. 局部引入
在需要使用的页面中局部引入：
```javascript
import HeaderBar from './components/HeaderBar/index.vue';

export default {
  components: {
    HeaderBar
  }
}
```

## 三、基础使用示例

### 1. 简单示例
```vue
<template>
  <view>
    <!-- 使用默认配置的导航栏 -->
    <HeaderBar />
    
    <!-- 页面内容 -->
    <view class="content">
      <text>这是页面内容</text>
    </view>
  </view>
</template>
```

### 2. 自定义标题和背景色
```vue
<template>
  <view>
    <!-- 自定义标题和背景色 -->
    <HeaderBar 
      BarTitle="我的页面" 
      :Config="{ backgroundColor: '#007AFF', color: '#FFFFFF' }" 
    />
    
    <!-- 页面内容 -->
    <view class="content">
      <text>这是自定义导航栏的页面</text>
    </view>
  </view>
</template>
```

### 3. 滑动显示背景效果
```vue
<template>
  <view>
    <!-- 开启滑动显示背景效果 -->
    <HeaderBar 
      BarTitle="滑动效果" 
      :OpacityScroll="true" 
      :scrollTop="scrollTop" 
    />
    
    <!-- 可滚动内容 -->
    <scroll-view 
      scroll-y="true" 
      @scroll="handleScroll" 
      style="height: 100vh;"
    >
      <view class="long-content">
        <!-- 长内容 -->
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      scrollTop: 0
    }
  },
  methods: {
    handleScroll(e) {
      this.scrollTop = e.detail.scrollTop;
    }
  }
}
</script>
```

## 四、Props 参数说明

| 参数 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| Config | Object | `{ indexBgHid: false, backgroundColor: '#fff', color: '#333333', bgUrl: '' }` | 导航栏配置对象 |
| homePath | String | `/pages/index/home` | 首页路径，当页面栈只有一层时，点击返回按钮会跳转到该路径 |
| scrollTop | Number | 0 | 页面滚动距离，用于控制导航栏背景透明度 |
| BarTitle | String | `navigationBar` | 导航栏标题 |
| showbgImg | Boolean | false | 是否显示背景图片 |
| OpacityScroll | Boolean | false | 是否开启滑动显示导航栏背景效果 |
| Back | Boolean | true | 是否显示返回按钮 |

### Config 对象参数

| 参数 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| indexBgHid | Boolean | false | 是否隐藏导航栏背景 |
| backgroundColor | String | `#fff` | 导航栏背景颜色 |
| color | String | `#333333` | 导航栏文字颜色 |
| bgUrl | String | '' | 导航栏背景图片URL |

## 五、常见使用场景

### 1. 首页导航栏（无返回按钮）
```vue
<HeaderBar 
  BarTitle="首页" 
  :Back="false" 
  :Config="{ backgroundColor: '#007AFF', color: '#FFFFFF' }" 
/>
```

### 2. 详情页导航栏（带返回按钮）
```vue
<HeaderBar 
  BarTitle="商品详情" 
  :Back="true" 
  :Config="{ backgroundColor: '#FFFFFF', color: '#333333' }" 
/>
```

### 3. 透明导航栏（滚动后显示背景）
```vue
<HeaderBar 
  BarTitle="透明导航" 
  :OpacityScroll="true" 
  :scrollTop="scrollTop" 
  :Config="{ backgroundColor: '#007AFF', color: '#FFFFFF', indexBgHid: true }" 
/>
```

### 4. 带背景图片的导航栏
```vue
<HeaderBar 
  BarTitle="背景图导航" 
  :showbgImg="true" 
  :Config="{ bgUrl: 'https://example.com/bg.jpg', color: '#FFFFFF' }" 
/>
```

## 六、注意事项

1. **页面滚动监听**：
   - 当使用 `OpacityScroll` 功能时，需要在页面中监听滚动事件并传递 `scrollTop` 值
   - 建议使用 `scroll-view` 组件或页面的 `onPageScroll` 生命周期函数

2. **平台差异**：
   - 组件会自动适配不同平台（H5、小程序、APP）的状态栏高度
   - 在小程序中会获取胶囊按钮位置，确保布局适配

3. **背景图片**：
   - 使用背景图片时，确保图片URL有效
   - 背景图片默认宽度100%，高度自适应

4. **返回逻辑**：
   - 当页面栈只有一层时，点击返回按钮会跳转到 `homePath` 指定的路径
   - 可通过 `Back` 属性控制是否显示返回按钮

## 七、问题排查

### 1. 导航栏高度异常
- 检查是否正确获取了设备信息
- 确保没有其他样式影响导航栏高度

### 2. 背景透明度不生效
- 确认已正确传递 `scrollTop` 值
- 检查 `OpacityScroll` 属性是否设置为 `true`

### 3. 返回按钮不显示
- 检查 `Back` 属性是否设置为 `false`
- 确认页面栈信息是否正确获取

### 4. 背景图片不显示
- 检查图片URL是否有效
- 确认 `showbgImg` 属性是否设置为 `true`

如果遇到其他问题，请查看组件源码或联系开发人员获取支持。