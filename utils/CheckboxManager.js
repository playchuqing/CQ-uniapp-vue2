/**
 * 复选框管理器 - 支持动态数据更新（增删改查）完整版
 * 解决：数据动态变化后选中状态异常、新数据未纳入管理等问题
 */
export class CheckboxManager {
  /**
   * 构造函数
   * @param {Array} data - 原始数据数组
   * @param {Object} options - 配置项
   * @param {Array} options.defaultSelected - 默认选中的值数组
   * @param {string} options.checkProp - 选中状态属性名（默认'is_check'）
   * @param {Function} options.valueGetter - 自定义值获取函数（用于标识选项唯一性）
   */
  constructor(data = [], options = {}) {
    // 默认配置
    this.options = {
      defaultSelected: [],
      checkProp: 'is_check',
      valueGetter: (index, item) => {
        if (item.value !== undefined) return item.value;
        if (item.id !== undefined) return item.id;
        return index.toString(); // 兜底：用索引作为标识
      },
      ...options
    };

    // 数据存储：originalData为原始数据，processedData为带选中状态的处理后数据
    this.originalData = Array.isArray(data) ? [...data] : [];
    this.processedData = this._initializeData();

    // 初始化日志
    console.log('[CheckboxManager] 初始化完成', {
      dataLength: this.originalData.length,
      defaultSelected: this.options.defaultSelected,
      initialCheckedCount: this.getCheckedItems().length
    });
  }

  /**
   * 内部方法：初始化数据（处理默认选中、补全选中属性）
   * @param {Array} data - 待初始化数据（默认用originalData）
   * @param {Array} keepSelectedValues - 需要保留的选中值（用于数据更新时）
   */
  _initializeData(data = this.originalData, keepSelectedValues = []) {
    // 数据校验：确保输入为数组
    if (!Array.isArray(data)) {
      console.error('[CheckboxManager] 初始化数据必须为数组！', data);
      return [];
    }

    // 确定最终要保留的选中值（优先用传入的keepSelected，其次用默认选中）
    const targetSelected = keepSelectedValues.length > 0 
      ? keepSelectedValues 
      : this.options.defaultSelected;

    // 处理每条数据：补全选中属性，并根据targetSelected设置初始选中状态
    return data.map((item, index) => {
      // 标准化数据：非对象数据包装为对象
      const normalizedItem = typeof item === 'object' && item !== null 
        ? { ...item } 
        : { value: item };

      // 获取当前项的唯一标识（用于匹配选中状态）
      const itemValue = this.options.valueGetter(index, normalizedItem);
      // 设置选中状态：是否在目标选中列表中
      normalizedItem[this.options.checkProp] = targetSelected.includes(itemValue);

      return normalizedItem;
    });
  }

  /**
   * 1. 增量追加数据（如下拉加载更多）
   * @param {Array} newData - 要追加的新数据
   * @returns {Array} 更新后的完整数据
   */
  appendData(newData) {
    if (!Array.isArray(newData) || newData.length === 0) {
      console.warn('[CheckboxManager] 追加数据必须为非空数组！', newData);
      return this.getData();
    }

    // 步骤1：保存当前选中的值（避免新数据影响旧选中状态）
    const currentSelected = this.getCheckedItems().map((item, index) => 
      this.options.valueGetter(index, item)
    );

    // 步骤2：合并数据并重新初始化
    this.originalData = [...this.originalData, ...newData];
    this.processedData = this._initializeData(this.originalData, currentSelected);

    console.log('[CheckboxManager] 数据追加完成', {
      totalLength: this.originalData.length,
      appendedLength: newData.length,
      checkedCount: this.getCheckedItems().length
    });

    return this.getData();
  }

  /**
   * 2. 全量替换数据（如筛选、刷新列表）
   * @param {Array} newData - 新的完整数据源
   * @returns {Array} 更新后的完整数据
   */
  replaceData(newData) {
    if (!Array.isArray(newData)) {
      console.error('[CheckboxManager] 替换数据必须为数组！', newData);
      return this.getData();
    }

    // 步骤1：保存当前有效选中值（仅保留新数据中存在的选中项）
    const currentSelected = this.getCheckedItems().map((item, index) => 
      this.options.valueGetter(index, item)
    );
    // 筛选出：新数据中存在的旧选中值（避免无效选中）
    const validSelected = currentSelected.filter(selectedVal => 
      newData.some((item, index) => this.options.valueGetter(index, item) === selectedVal)
    );

    // 步骤2：替换数据并重新初始化
    this.originalData = [...newData];
    this.processedData = this._initializeData(this.originalData, validSelected);

    console.log('[CheckboxManager] 数据替换完成', {
      oldLength: currentSelected.length,
      newLength: newData.length,
      validCheckedCount: validSelected.length
    });

    return this.getData();
  }

  /**
   * 3. 刷新单条/多条数据（如编辑数据后同步）
   * @param {Object|Array} updateData - 要更新的数据（单条对象或多条数组）
   * @param {Function} matchFn - 匹配函数（判断更新哪条数据，默认按id匹配）
   * @returns {Array} 更新后的完整数据
   */
  refreshData(updateData, matchFn) {
    const updateList = Array.isArray(updateData) ? updateData : [updateData];
    if (updateList.length === 0) {
      console.warn('[CheckboxManager] 刷新数据不能为空！', updateData);
      return this.getData();
    }

    // 步骤1：保存当前选中值
    const currentSelected = this.getCheckedItems().map((item, index) => 
      this.options.valueGetter(index, item)
    );

    // 步骤2：默认匹配规则（按id），支持自定义
    const defaultMatch = (oldItem, newItem) => oldItem.id === newItem.id;
    const finalMatchFn = typeof matchFn === 'function' ? matchFn : defaultMatch;

    // 步骤3：更新原始数据
    this.originalData = this.originalData.map(oldItem => {
      const matchedItem = updateList.find(newItem => finalMatchFn(oldItem, newItem));
      return matchedItem ? { ...oldItem, ...matchedItem } : oldItem;
    });

    // 步骤4：重新初始化数据（保留选中状态）
    this.processedData = this._initializeData(this.originalData, currentSelected);

    console.log('[CheckboxManager] 数据刷新完成', {
      updatedCount: updateList.length,
      updatedIds: updateList.map(item => item.id).filter(Boolean)
    });

    return this.getData();
  }

  /**
   * 4. 删除数据（支持单条/批量）
   * @param {string|number|Function} condition - 删除条件：id值（单删）/筛选函数（批量删）
   * @returns {Array} 更新后的完整数据
   */
  removeData(condition) {
    if (!condition) {
      console.error('[CheckboxManager] 删除条件不能为空！');
      return this.getData();
    }

    // 步骤1：保存当前选中值
    const currentSelected = this.getCheckedItems().map((item, index) => 
      this.options.valueGetter(index, item)
    );

    // 步骤2：根据条件删除数据
    let newOriginalData = [];
    if (typeof condition === 'function') {
      // 批量删除：保留满足条件的（condition为筛选函数，返回false则删除）
      newOriginalData = this.originalData.filter(condition);
    } else {
      // 单条删除：按id/value删除（condition为唯一标识值）
      newOriginalData = this.originalData.filter((item, index) => 
        this.options.valueGetter(index, item) !== condition
      );
    }

    // 步骤3：更新数据并重新初始化
    this.originalData = newOriginalData;
    this.processedData = this._initializeData(this.originalData, currentSelected);

    console.log('[CheckboxManager] 数据删除完成', {
      deletedCount: this.originalData.length - newOriginalData.length,
      remainingLength: newOriginalData.length
    });

    return this.getData();
  }

  /**
   * 更新选中状态（对应页面手动勾选）
   * @param {Array} selectedValues - 选中的唯一标识数组
   * @returns {Array} 更新后的完整数据
   */
  updateSelected(selectedValues) {
    if (!Array.isArray(selectedValues)) {
      console.error('[CheckboxManager] 选中值必须为数组！', selectedValues);
      return this.getData();
    }

    this.processedData = this.processedData.map((item, index) => {
      const itemValue = this.options.valueGetter(index, item);
      item[this.options.checkProp] = selectedValues.includes(itemValue);
      return item;
    });

    console.log('[CheckboxManager] 选中状态更新', {
      selectedCount: selectedValues.length,
      selectedValues
    });

    return this.getData();
  }

  /**
   * 全选/取消全选
   * @param {boolean} isCheckAll - 是否全选（不传则自动切换）
   * @returns {Array} 更新后的完整数据
   */
  toggleAll(isCheckAll) {
    const finalIsCheckAll = typeof isCheckAll === 'boolean' 
      ? isCheckAll 
      : !this.isAllChecked();

    this.processedData = this.processedData.map(item => {
      item[this.options.checkProp] = finalIsCheckAll;
      return item;
    });

    console.log('[CheckboxManager] 全选状态切换', { isCheckAll: finalIsCheckAll });
    return this.getData();
  }

  /**
   * 反选（选中变未选，未选变选中）
   * @returns {Array} 更新后的完整数据
   */
  inverse() {
    this.processedData = this.processedData.map(item => {
      item[this.options.checkProp] = !item[this.options.checkProp];
      return item;
    });

    console.log('[CheckboxManager] 反选完成', {
      newCheckedCount: this.getCheckedItems().length
    });

    return this.getData();
  }

  /**
   * 获取当前选中的项
   * @returns {Array} 选中项数组（返回副本，避免外部修改）
   */
  getCheckedItems() {
    return this.processedData.filter(item => item[this.options.checkProp] === true).map(item => ({ ...item }));
  }

  /**
   * 判断是否全选
   * @returns {boolean} 全选状态
   */
  isAllChecked() {
    const total = this.processedData.length;
    const checkedCount = this.getCheckedItems().length;
    return total > 0 && checkedCount === total;
  }

  /**
   * 获取处理后的数据（返回副本，避免外部篡改）
   * @returns {Array} 带选中状态的完整数据
   */
  getData() {
    return this.processedData.map(item => ({ ...item }));
  }

  /**
   * 重置所有状态（恢复初始化状态）
   */
  reset() {
    this.processedData = this._initializeData();
    console.log('[CheckboxManager] 状态重置完成');
    return this.getData();
  }
}