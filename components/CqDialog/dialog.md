# `cq-dialog` 组件使用说明

## 简介
`cq-dialog` 是一款基于 Vue 的对话框组件，支持自定义图标、标题、内容及按钮样式，可实现提示、确认等弹窗交互，内置显示/隐藏动画，适用于多种场景。


## 基础用法
### 安装与引入
1. 将组件文件（如 `dialog.vue`）放入项目组件目录（如 `@/components/CqDialog/`）
2. 在页面中引入并注册组件：
```vue
import CqDialog from '@/components/CqDialog/dialog.vue'
export default {
  components: { CqDialog }
}
```


### 基本示例
```vue
<template>
  <view>
    <button @click="showDialog = true">打开弹窗</button>
    <!-- 基础弹窗 -->
    <CqDialog 
      :modal.sync="showDialog" 
      icon="success" 
      title="操作成功" 
      message="数据已保存"
    />
  </view>
</template>

<script>
export default {
  data() {
    return { showDialog: false }
  }
}
</script>
```


## 组件属性
| 属性名          | 类型    | 默认值          | 说明                                                                 |
|-----------------|---------|-----------------|----------------------------------------------------------------------|
| `modal`         | Boolean | `false`         | 控制弹窗显示/隐藏（需配合 `.sync` 修饰符双向绑定）                    |
| `icon`          | String  | `'success'`     | 图标类型，支持：`success`（成功）、`warn`（警告）、`error`（错误）     |
| `title`         | String  | `'提示'`        | 弹窗标题                                                             |
| `message`       | String  | `null`          | 弹窗内容文本（支持通过插槽自定义）                                   |
| `mask`          | Boolean | `true`          | 是否显示遮罩层                                                       |
| `showAnimation` | Boolean | `false`         | 是否启用显示/隐藏动画                                                 |
| `top`           | String  | `null`          | 弹窗距离页面顶部的百分比（如 `'30'` 表示 30%）                       |
| `btnConfig`     | Object  | 见下方默认配置  | 按钮配置，包含按钮显示状态、文本及样式                               |


### `btnConfig` 默认配置
```javascript
{
  cancelBtn: false,    // 是否显示取消按钮
  cancelText: '关闭',  // 取消按钮文本
  confirmText: '好的', // 确认按钮文本
  btnStyle: [{}, {}]   // 按钮样式数组（[取消按钮样式, 确认按钮样式]）
}
```


## 事件
| 事件名    | 说明                     |
|-----------|--------------------------|
| `confirm` | 点击确认按钮时触发       |
| `cancel`  | 点击取消按钮时触发       |


## 插槽
| 插槽名   | 说明                 |
|----------|----------------------|
| `message` | 自定义 `message` 内容 |
| `icon`   | 自定义图标区域       |


## 进阶示例
### 1. 带取消按钮的确认弹窗
```vue
<CqDialog 
  :modal.sync="showDialog" 
  title="确认删除" 
  message="确定要删除这条数据吗？"
  :btnConfig="{
    cancelBtn: true,
    cancelText: '取消',
    confirmText: '删除'
  }"
  @confirm="handleDelete"
  @cancel="handleCancel"
/>
```

### 2. 带动画的弹窗
```vue
<CqDialog 
  :modal.sync="showDialog" 
  icon="warn"
  title="注意" 
  message="此操作不可逆"
  :showAnimation="true"  // 启用动画
  :btnConfig="{cancelBtn: true}"
/>
```

### 3. 自定义按钮样式
```vue
<CqDialog 
  :modal.sync="showDialog" 
  title="自定义样式"
  :btnConfig="{
    cancelBtn: true,
    btnStyle: [
      { backgroundColor: '#f0f0f0', color: '#333' },  // 取消按钮
      { backgroundColor: '#ff4d4f', color: '#fff' }   // 确认按钮
    ]
  }"
/>
```

### 4. 自定义内容（插槽）
```vue
<CqDialog 
  :modal.sync="showDialog" 
  title="用户信息"
>
  <!-- 匿名插槽自定义内容 -->
  <view class="custom-content">
    <view>姓名：张三</view>
    <view>年龄：25</view>
  </view>
</CqDialog>
```


## 注意事项
1. 控制弹窗显示/隐藏时，需使用 `.sync` 修饰符（如 `:modal.sync="showDialog"`）
2. `btnStyle` 中配置的样式会覆盖组件默认样式
3. 当 `showAnimation` 为 `true` 时，弹窗会有淡入淡出及缩放动画
4. 若需调整弹窗位置，可通过 `top` 属性设置距离顶部的百分比