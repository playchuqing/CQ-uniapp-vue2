# CheckboxManager 复选框管理工具类文档
## 1. 工具类简介
`CheckboxManager` 是面向对象封装的复选框状态管理工具，简化数据初始化、选中同步、全选/反选等逻辑，适配 Vue2、Vue3、Uniapp 框架，提供低学习成本的直观 API。


## 2. 快速引入
1. **文件路径**：建议放在项目 `utils` 目录，路径 `@/utils/CheckboxManager.js`
2. **引入方式**：
```javascript
import { CheckboxManager } from '@/utils/CheckboxManager.js';
```


## 3. 核心配置（构造函数）
### 3.1 语法
```javascript
new CheckboxManager(data, [options])
```
### 3.2 参数说明
| 参数       | 类型       | 必传 | 描述                                                                 |
|------------|------------|------|----------------------------------------------------------------------|
| `data`     | Array      | 是   | 原始数据：<br>- 基本类型数组（如 `['选项1', '选项2']`）<br>- 对象数组（如 `[{id:1, name:'选项1'}]`） |
| `options`  | Object     | 否   | 配置项：<br>- `defaultSelected`：默认选中项数组（如 `['选项1']`/`[1]`）<br>- `checkProp`：选中状态属性名（默认 `'is_check'`，可自定义为 `'checked'`）<br>- `valueGetter`：自定义选项值匹配规则（如 `(i, item) => item.id`） |


## 4. 核心 API 汇总
| 方法名               | 参数说明                          | 返回值       | 作用                                   |
|----------------------|-----------------------------------|--------------|----------------------------------------|
| `getData()`          | 无                                | Array        | 获取带选中状态的完整数据（用于循环渲染） |
| `getCheckedItems()`  | 无                                | Array        | 获取已选中的选项数组                   |
| `isAllChecked()`     | 无                                | Boolean      | 判断是否所有选项已选中                 |
| `updateSelected(val)`| `val`：选中的 value 数组（如 `['选项1']`） | Array | 手动勾选/取消时更新选中状态             |
| `toggleAll()`        | 无                                | Array        | 切换全选/取消全选                       |
| `inverse()`          | 无                                | Array        | 反选所有选项（选中↔取消）               |
| `setAllChecked(bool)`| `bool`：`true` 全选，`false` 取消 | Array        | 强制设置全选状态                       |


## 5. 各框架使用示例
### 5.1 Vue2 使用示例
#### 模板
```vue
<template>
  <div class="checkbox-wrap">
    <!-- 复选框列表 -->
    <div v-for="(item, i) in checkboxManager?.getData()" :key="i">
      <input 
        type="checkbox" 
        :value="item.value" 
        :checked="item.is_check" 
        @change="handleCheck"
      >
      <span>{{ item.value }}</span>
    </div>

    <!-- 操作按钮 -->
    <button @click="checkboxManager?.toggleAll()">
      {{ checkboxManager?.isAllChecked() ? '取消全选' : '全选' }}
    </button>
    <button 
      @click="checkboxManager?.inverse()"
      :disabled="!(checkboxManager?.getCheckedItems().length)"
    >
      反选
    </button>

    <!-- 选中结果 -->
    <div>已选中：{{ checkedNames.join('、') }}</div>
  </div>
</template>
```
#### 脚本
```javascript
<script>
import { CheckboxManager } from '@/utils/CheckboxManager.js';

export default {
  data() {
    return {
      checkboxManager: null, // 管理器实例
      checkedNames: [] // 选中项名称（用于展示）
    };
  },
  created() {
    // 1. 实例化管理器（初始化数据+默认选中）
    this.checkboxManager = new CheckboxManager(
      ['选项一', '选项二', '选项三', '选项四'], // 原始数据
      { defaultSelected: ['选项一'] } // 默认选中“选项一”
    );
    // 初始化选中结果
    this.updateCheckedNames();
  },
  methods: {
    // 2. 处理手动勾选
    handleCheck(e) {
      // 收集所有选中的 value（需过滤未选中项）
      const selectedValues = Array.from(
        document.querySelectorAll('input[type="checkbox"]:checked')
      ).map(el => el.value);
      // 调用工具类更新选中状态
      this.checkboxManager.updateSelected(selectedValues);
      // 更新选中结果展示
      this.updateCheckedNames();
    },
    // 3. 更新选中项名称
    updateCheckedNames() {
      this.checkedNames = this.checkboxManager.getCheckedItems().map(item => item.value);
    }
  },
  watch: {
    // 监听选中项变化，更新展示
    'checkboxManager.getCheckedItems'() {
      this.updateCheckedNames();
    }
  }
};
</script>
```


### 5.2 Vue3 使用示例（Composition API）
#### 模板
```vue
<template>
  <div class="checkbox-wrap">
    <!-- 复选框列表 -->
    <div v-for="(item, i) in managerData" :key="i">
      <input 
        type="checkbox" 
        :value="item.value" 
        :checked="item.is_check" 
        @change="handleCheck"
      >
      <span>{{ item.value }}</span>
    </div>

    <!-- 操作按钮 -->
    <button @click="checkboxManager.toggleAll()">
      {{ isAllChecked ? '取消全选' : '全选' }}
    </button>
    <button @click="checkboxManager.inverse()" :disabled="!checkedCount">
      反选
    </button>

    <!-- 选中结果 -->
    <div>已选中：{{ checkedNames.join('、') }}</div>
  </div>
</template>
```
#### 脚本
```javascript
<script setup>
import { ref, computed, onMounted } from 'vue';
import { CheckboxManager } from '@/utils/CheckboxManager.js';

// 1. 初始化管理器实例
const checkboxManager = ref(null);

// 2. 派生状态（从管理器获取，避免重复调用）
const managerData = computed(() => checkboxManager.value.getData());
const isAllChecked = computed(() => checkboxManager.value.isAllChecked());
const checkedItems = computed(() => checkboxManager.value.getCheckedItems());
const checkedCount = computed(() => checkedItems.value.length);
const checkedNames = computed(() => checkedItems.value.map(item => item.value));

// 3. 实例化管理器（onMounted 中执行）
onMounted(() => {
  checkboxManager.value = new CheckboxManager(
    [{ id: 1, name: '苹果' }, { id: 2, name: '香蕉' }, { id: 3, name: '橙子' }],
    { 
      defaultSelected: [1, 3], // 默认选中 ID 1 和 3 的水果
      valueGetter: (i, item) => item.id, // 按 ID 匹配
      checkProp: 'checked' // 自定义选中属性名为 'checked'
    }
  );
});

// 4. 处理手动勾选
const handleCheck = () => {
  const selectedValues = Array.from(
    document.querySelectorAll('input[type="checkbox"]:checked')
  ).map(el => Number(el.value)); // 转为数字（与 ID 类型一致）
  checkboxManager.value.updateSelected(selectedValues);
};
</script>
```


### 5.3 Uniapp 使用示例
#### 模板
```vue
<template>
  <view class="checkbox-page">
    <!-- 复选框列表（加 v-if 避免实例为 null 报错） -->
    <view class="checkbox-container" v-if="checkboxManager">
      <checkbox-group @change="handleCheckboxChange">
        <label class="checkbox-item" v-for="(item, i) in checkboxManager.getData()" :key="i">
          <checkbox :value="item.value" :checked="item.is_check" />
          <text>{{ item.value }}</text>
        </label>
      </checkbox-group>
    </view>

    <!-- 操作按钮 -->
    <view class="action-btn-group" v-if="checkboxManager">
      <button @click="checkboxManager.toggleAll()">
        {{ checkboxManager.isAllChecked() ? '取消全选' : '全选' }}
      </button>
      <button 
        @click="checkboxManager.inverse()"
        :disabled="!checkboxManager.getCheckedItems().length"
      >
        反选
      </button>
    </view>

    <!-- 选中结果 -->
    <view class="result" v-if="checkboxManager && checkboxManager.getCheckedItems().length">
      已选中：{{ checkboxManager.getCheckedItems().map(item => item.value).join('、') }}
    </view>
  </view>
</template>
```
#### 脚本
```javascript
<script>
import { CheckboxManager } from '@/utils/CheckboxManager.js';

export default {
  data() {
    return {
      checkboxManager: null, // 管理器实例
      // 原始数据（可从接口获取）
      foodList: ['红烧肉', '厚切牛排', '手抓饼', '煎饼果子', '香煎豆腐']
    };
  },
  created() {
    // 1. 实例化管理器（Uniapp 中 created 比 onLoad 早，避免模板报错）
    this.checkboxManager = new CheckboxManager(
      this.foodList,
      { defaultSelected: ['红烧肉', '香煎豆腐'] } // 默认选中 2 个选项
    );
  },
  methods: {
    // 2. 处理复选框组变化（Uniapp 自带 change 事件）
    handleCheckboxChange(e) {
      // e.detail.value 是选中的 value 数组（字符串类型）
      this.checkboxManager.updateSelected(e.detail.value);
    }
  }
};
</script>
```
#### 样式
```css
<style scoped>
.checkbox-page { padding: 30rpx; box-sizing: border-box; }
.checkbox-container { margin-bottom: 80rpx; }
.checkbox-item { 
  display: flex; align-items: center; gap: 16rpx;
  margin-bottom: 24rpx; padding: 16rpx; background: #f5f5f5; border-radius: 12rpx;
}
.action-btn-group { 
  display: flex; gap: 30rpx;
  position: fixed; bottom: 30rpx; left: 30rpx; right: 30rpx;
}
.action-btn-group button { 
  flex: 1; padding: 20rpx 0;
  background: #6a538c; color: #fff; border: none; border-radius: 12rpx;
}
.action-btn-group button[disabled] { background: #999 !important; opacity: 0.7; }
.result { margin-top: 24rpx; padding: 16rpx; background: #f0f7ff; border-radius: 12rpx; }
</style>
```


## 6. 常见问题解决
### 6.1 Uniapp 报错：Cannot read property 'getData' of null
- **原因**：模板渲染早于实例初始化（`checkboxManager` 为 `null`）。
- **解决**：在模板使用 `checkboxManager` 的区域加 `v-if="checkboxManager"`，确保实例存在后再渲染。

### 6.2 默认选中项不生效
- **原因**：`defaultSelected` 与 `valueGetter` 返回值类型不一致（如 `[1]`  vs `['1']`）。
- **解决**：统一类型，例如：
```javascript
// 正确示例：ID 为数字类型，defaultSelected 也用数字
new CheckboxManager(goodsList, {
  defaultSelected: [1, 2],
  valueGetter: (i, item) => item.id // item.id 是数字
});
```