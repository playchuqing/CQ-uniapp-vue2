# CheckboxManager 使用文档  
**版本**：支持动态数据更新（增删改查）完整版  
**适用场景**：uni-app/前端项目中需要管理复选框选中状态、支持数据动态更新（如下拉加载、筛选、删除、编辑）的列表场景  


## 一、快速上手  
### 1. 安装与引入  
将 `CheckboxManager.js` 放入项目工具目录（如 `@/utils/`），在页面中引入：  
```javascript
import { CheckboxManager } from '@/utils/CheckboxManager.js';
```

### 2. 初始化  
在页面 `data` 中创建管理器实例：  
```javascript
data() {
  return {
    checkboxManager: null, // 管理器实例
    list: [] // 列表数据（需与管理器同步）
  };
},
created() {
  // 初始化管理器（支持配置项）
  this.checkboxManager = new CheckboxManager([], {
    defaultSelected: ['1', '3'], // 默认选中的唯一标识数组
    valueGetter: (index, item) => item.id, // 自定义唯一标识（默认取id/value/索引）
    checkProp: 'is_check' // 选中状态属性名（默认'is_check'）
  });
}
```


## 二、核心配置项  
初始化时支持传入配置项 `options`，参数说明：  

| 参数名 | 类型 | 默认值 | 说明 |  
|--------|------|--------|------|  
| `defaultSelected` | Array | `[]` | 默认选中的唯一标识数组（需与 `valueGetter` 返回值类型一致） |  
| `valueGetter` | Function | `(index, item) => item.id/value/index` | 自定义选项唯一标识（用于匹配选中状态） |  
| `checkProp` | String | `'is_check'` | 数据中标记选中状态的属性名（如 `item.is_check`） |  


## 三、数据管理方法  
### 1. 初始化/重置数据  
```javascript
// 初始化数据（构造函数已调用，也可手动重置）
this.checkboxManager._initializeData(initialData);

// 重置所有状态（恢复初始化）
this.checkboxManager.reset();
```

### 2. 增量追加数据（如下拉加载更多）  
```javascript
// newData：新增数据数组
this.checkboxManager.appendData(newData);
// 同步到页面列表
this.list = this.checkboxManager.getData();
```  
**特性**：新数据默认未选中，旧数据选中状态保留。

### 3. 全量替换数据（如筛选/刷新列表）  
```javascript
// newData：筛选后的完整数据数组
this.checkboxManager.replaceData(newData);
this.list = this.checkboxManager.getData();
```  
**特性**：仅保留新数据中存在的旧选中项，自动清理无效选中状态。

### 4. 刷新单条/多条数据（如编辑后同步）  
```javascript
// updateData：单条对象或多条数组；matchFn：匹配规则（默认按id）
this.checkboxManager.refreshData(updatedItem, (oldItem, newItem) => oldItem.id === newItem.id);
this.list = this.checkboxManager.getData();
```  

### 5. 删除数据（单条/批量）  
```javascript
// 单条删除（按唯一标识，如id）
this.checkboxManager.removeData(itemId);

// 批量删除（按筛选函数，保留返回true的项）
this.checkboxManager.removeData(item => !ids.includes(item.id));

this.list = this.checkboxManager.getData();
```  


## 四、选中状态管理  
### 1. 更新选中状态（手动勾选后同步）  
```javascript
// selectedValues：勾选框返回的选中标识数组（如checkbox-group的e.detail.value）
this.checkboxManager.updateSelected(selectedValues);
```

### 2. 全选/取消全选  
```javascript
// 切换全选状态（不传参则自动切换）
this.checkboxManager.toggleAll();

// 强制设置全选/取消（true=全选，false=取消）
this.checkboxManager.toggleAll(true);
```

### 3. 反选（选中↔未选互换）  
```javascript
this.checkboxManager.inverse();
this.list = this.checkboxManager.getData();
```

### 4. 获取选中项  
```javascript
// 获取当前选中的所有项（返回副本，避免外部修改）
const checkedItems = this.checkboxManager.getCheckedItems();
// 获取选中项的id数组
const checkedIds = checkedItems.map(item => item.id);
```

### 5. 判断是否全选  
```javascript
const isAllChecked = this.checkboxManager.isAllChecked(); // 返回布尔值
```


## 五、页面模板集成示例  
### 1. 列表勾选框绑定  
```vue
<checkbox-group @change="handleCheckChange">
  <label v-for="item in list" :key="item.id">
    <checkbox 
      :value="item.id.toString()" 
      :checked="item.is_check" 
    />
    {{ item.name }}
  </label>
</checkbox-group>
```

### 2. 全选框绑定  
```vue
<label @click="handleAllCheck">
  <checkbox :checked="checkboxManager.isAllChecked()" />
  全选（{{ checkboxManager.getCheckedItems().length }}）
</label>
```

### 3. 事件处理方法  
```javascript
methods: {
  // 单个勾选变化
  handleCheckChange(e) {
    this.checkboxManager.updateSelected(e.detail.value);
    this.list = this.checkboxManager.getData();
  },
  
  // 全选切换
  handleAllCheck() {
    this.checkboxManager.toggleAll();
    this.list = this.checkboxManager.getData();
  },
  
  // 下拉加载更多
  async loadMore() {
    const newData = await fetchNewData(); // 接口获取新数据
    this.checkboxManager.appendData(newData);
    this.list = this.checkboxManager.getData();
  },
  
  // 批量操作（如删除/入库）
  batchAction() {
    const checkedItems = this.checkboxManager.getCheckedItems();
    if (checkedItems.length === 0) {
      uni.showToast({ title: '请选择操作项', icon: 'none' });
      return;
    }
    // 执行批量逻辑（如删除）
    this.checkboxManager.removeData(item => !checkedItems.map(i => i.id).includes(item.id));
    this.list = this.checkboxManager.getData();
  }
}
```


## 六、常见场景解决方案  
### 1. 下拉加载更多  
- 调用 `appendData(newData)` 追加数据，自动保留旧选中状态。  

### 2. 筛选列表后刷新  
- 调用 `replaceData(filteredData)` 替换数据，仅保留有效选中项。  

### 3. 单条数据删除  
- 调用 `removeData(itemId)` 删除指定项，自动清理选中状态。  

### 4. 编辑数据后同步  
- 调用 `refreshData(updatedItem)` 更新数据，选中状态与唯一标识绑定（id不变则选中状态不变）。  

### 5. 批量删除  
- 调用 `removeData(item => !ids.includes(item.id))`（ids为需保留项的id数组）。  


## 七、注意事项  
1. **唯一标识一致性**：`valueGetter` 返回的唯一标识（如id）需全局唯一，否则会导致选中状态混乱。  
2. **数据同步**：页面列表需始终从 `checkboxManager.getData()` 获取，避免数据不一致。  
3. **性能优化**：数据量较大（>1000条）时，建议分页加载，避免频繁操作导致卡顿。  
4. **调试日志**：管理器内置详细日志，可通过控制台查看数据更新、选中状态变化过程。  

通过以上方法，可实现复选框状态的统一管理，适配动态数据场景下的所有勾选需求！