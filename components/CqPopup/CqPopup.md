# cq-popup 弹窗组件使用文档
## 1. 组件概述
`cq-popup` 是一款基于 Vue 的底部弹出式弹窗组件，支持平滑的显示/隐藏动画，具备模态遮罩层、自定义标题、内容插槽等功能，可灵活用于表单弹窗、信息展示、操作确认等业务场景，适配移动端（基于 rpx 单位）。


## 2. 组件属性（Props）
| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `modal` | Boolean | false | 控制弹窗的显示/隐藏状态（双向绑定），`true` 显示，`false` 隐藏 |
| `title` | String | '' | 弹窗标题，若无需默认标题布局，可通过 `header` 插槽自定义 |


## 3. 组件事件（Events）
| 事件名 | 触发时机 | 说明 |
|--------|----------|------|
| `closed` | 弹窗完全关闭后 | 弹窗隐藏动画结束、`dialog` 状态置为 `false` 时触发，可用于后续业务逻辑（如重置表单） |
| `update:modal` | 点击关闭按钮/遮罩层时 | 触发该事件更新父组件的 `modal` 值（双向绑定核心，无需手动调用） |


## 4. 组件插槽（Slots）
| 插槽名 | 位置 | 说明 |
|--------|------|------|
| 默认插槽 | 弹窗主体区域（标题下方） | 用于自定义弹窗核心内容，如表单、列表、文本说明等 |
| `header` | 弹窗顶部标题区域 | 覆盖默认标题布局，可自定义标题栏（如添加图标、修改标题样式） |


## 5. 组件内部状态与配置
| 状态/配置项 | 类型 | 默认值 | 说明 |
|-------------|------|--------|------|
| `animation` | String | '' | 控制动画类名，内部自动根据 `modal` 状态切换为 `dialog__start`（显示）/`dialog__end`（隐藏） |
| `duration` | Number | 0.5 | 动画时长（单位：秒），可在组件内直接修改，或扩展为 Props 支持外部配置 |
| `dialog` | Boolean | false | 控制弹窗 DOM 是否渲染（优化性能），显示时先置为 `true` 再执行动画，隐藏时动画结束后置为 `false` |


## 6. 使用示例
### 6.1 基础用法（默认标题+自定义内容）
```vue
<template>
  <view>
    <!-- 触发按钮 -->
    <button @click="showPopup = true">打开弹窗</button>
    
    <!-- 弹窗组件 -->
    <cq-popup 
      :modal.sync="showPopup"  <!-- 双向绑定控制显示/隐藏 -->
      title="基础弹窗"          <!-- 默认标题 -->
      @closed="handlePopupClosed"  <!-- 弹窗关闭后的回调 -->
    >
      <!-- 默认插槽：自定义弹窗内容 -->
      <view class="popup-content">
        <text>这是弹窗的核心内容，可放置表单、文本等</text>
        <button @click="showPopup = false" style="margin-top: 20rpx;">确认</button>
      </view>
    </cq-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      showPopup: false  // 控制弹窗显示的状态变量
    }
  },
  methods: {
    // 弹窗关闭后的回调逻辑
    handlePopupClosed() {
      console.log("弹窗已完全关闭");
      // 可执行重置表单、刷新数据等操作
    }
  }
}
</script>

<style scoped>
.popup-content {
  padding: 20rpx 0;
  text-align: center;
}
</style>
```

### 6.2 自定义标题栏（使用 header 插槽）
```vue
<cq-popup :modal.sync="showPopup" @closed="handlePopupClosed">
  <!-- header 插槽：自定义标题栏 -->
  <template #header>
    <view class="custom-header">
      <view class="back-icon" @click="showPopup = false">
        <text class="iconfont icon-fanhui"></text>
      </view>
      <view class="custom-title">自定义标题栏</view>
      <view class="empty"></view>  <!-- 占位，保持标题栏左右对齐 -->
    </view>
  </template>
  
  <!-- 默认插槽：弹窗内容 -->
  <view>
    <text>标题栏已自定义，包含返回图标</text>
  </view>
</cq-popup>

<style scoped>
.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 0;
}
.back-icon .iconfont {
  font-size: 32rpx;
}
.custom-title {
  font-size: 32rpx;
  font-weight: bold;
}
.empty {
  width: 32rpx;  /* 与返回图标宽度一致，保证标题居中 */
}
</style>
```
