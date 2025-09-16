/**
 * 复选框管理器 - 带调试提示版本
 * 解决常见问题：默认选中不生效、类型不匹配等
 */
export class CheckboxManager {
  /**
   * 构造函数
   * @param {Array} data - 原始数据数组
   * @param {Object} options - 配置项
   * @param {Array} options.defaultSelected - 默认选中的值数组
   * @param {string} options.checkProp - 选中状态属性名（默认'is_check'）
   * @param {Function} options.valueGetter - 自定义值获取函数
   */
  constructor(data, options = {}) {
    // 配置项默认值
    this.options = {
      defaultSelected: [],
      checkProp: 'is_check',
      valueGetter: (index, item) => {
        // 默认值获取逻辑
        if (item.value !== undefined) return item.value;
        if (item.id !== undefined) return item.id;
        return index.toString();
      },
      ...options
    };

    // 保存原始数据副本
    this.originalData = [...data];
    // 初始化数据并处理默认选中
    this.processedData = this._initializeData();

    // 调试日志：初始化完成
    console.log('[CheckboxManager] 初始化完成', {
      originalDataLength: this.originalData.length,
      defaultSelected: this.options.defaultSelected,
      checkProp: this.options.checkProp,
      initialCheckedCount: this.getCheckedItems().length
    });
  }

  /**
   * 内部方法：初始化数据（含默认选中）
   */
  _initializeData() {
    // 第一步：包装原始数据，补全checkProp
    const baseData = this.originalData.map(item => {
      if (typeof item !== 'object' || item === null) {
        return { value: item, [this.options.checkProp]: false };
      }
      return { ...item, [this.options.checkProp]: item[this.options.checkProp] ?? false };
    });

    // 第二步：处理默认选中
    if (this.options.defaultSelected.length === 0) {
      console.log('[CheckboxManager] 未设置默认选中项');
      return baseData;
    }

    // 收集所有选项的值（用于调试）
    const allItemValues = baseData.map((item, index) => 
      this.options.valueGetter(index, item)
    );
    // console.log('[CheckboxManager] 所有选项的值:', allItemValues);
    // console.log('[CheckboxManager] 待匹配的默认选中值:', this.options.defaultSelected);

    // 处理默认选中并验证匹配情况
    const matchedValues = [];
    const processed = baseData.map((item, index) => {
      const itemValue = this.options.valueGetter(index, item);
      const isDefaultChecked = this.options.defaultSelected.includes(itemValue);
      
      if (isDefaultChecked) {
        matchedValues.push(itemValue);
      }
      
      return { ...item, [this.options.checkProp]: isDefaultChecked };
    });

    // 提示：默认选中匹配结果
    if (matchedValues.length === 0) {
      console.warn('[CheckboxManager] 警告：默认选中项未匹配到任何数据！', {
        defaultSelected: this.options.defaultSelected,
        allItemValues: allItemValues
      });
    } else if (matchedValues.length < this.options.defaultSelected.length) {
      const unmatched = this.options.defaultSelected.filter(
        val => !matchedValues.includes(val)
      );
      console.warn('[CheckboxManager] 警告：部分默认选中项未匹配到数据！', {
        unmatched: unmatched,
        matched: matchedValues
      });
    } else {
      console.log('[CheckboxManager] 默认选中项匹配成功', {
        matchedCount: matchedValues.length,
        matchedValues: matchedValues
      });
    }

    return processed;
  }

  /**
   * 更新选中状态（对应手动勾选）
   * @param {Array} selectedValues - 选中的值数组
   */
  updateSelected(selectedValues) {
    if (!Array.isArray(selectedValues)) {
      console.error('[CheckboxManager] 错误：updateSelected接收的必须是数组！', selectedValues);
      return this.processedData;
    }

    this.processedData = this.processedData.map((item, index) => {
      const itemValue = this.options.valueGetter(index, item);
      const isChecked = selectedValues.includes(itemValue);
      return { ...item, [this.options.checkProp]: isChecked };
    });

    // console.log('[CheckboxManager] 选中状态已更新', {
    //   selectedCount: selectedValues.length,
    //   selectedValues: selectedValues
    // });
    return this.processedData;
  }

  /**
   * 全选/取消全选
   * @param {boolean} isCheckAll - 是否全选
   */
  setAllChecked(isCheckAll) {
    if (typeof isCheckAll !== 'boolean') {
      console.error('[CheckboxManager] 错误：setAllChecked接收的必须是布尔值！', isCheckAll);
      return this.processedData;
    }

    this.processedData = this.processedData.map(item => ({
      ...item,
      [this.options.checkProp]: isCheckAll
    }));
    console.log('[CheckboxManager] 全选状态已更新', { isCheckAll });
    return this.processedData;
  }

  /**
   * 切换全选状态
   */
  toggleAll() {
    const isAllChecked = this.isAllChecked();
    const result = this.setAllChecked(!isAllChecked);
    return result;
  }

  /**
   * 反选
   */
  inverse() {
    this.processedData = this.processedData.map(item => ({
      ...item,
      [this.options.checkProp]: !(item[this.options.checkProp] ?? false)
    }));
    console.log('[CheckboxManager] 已执行反选', {
      newCheckedCount: this.getCheckedItems().length
    });
    return this.processedData;
  }

  /**
   * 获取当前选中的项
   */
  getCheckedItems() {
    const checked = this.processedData.filter(item => item[this.options.checkProp] === true);
    return [...checked]; // 返回副本，避免外部修改
  }

  /**
   * 判断是否全选
   */
  isAllChecked() {
    const checkedCount = this.getCheckedItems().length;
    const result = checkedCount > 0 && checkedCount === this.processedData.length;
    return result;
  }

  /**
   * 获取处理后的数据
   */
  getData() {
    return [...this.processedData]; // 返回副本，避免外部修改
  }
}
