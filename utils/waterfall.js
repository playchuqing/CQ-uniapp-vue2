/**
 * 瀑布流管理器
 */
export class WaterfallManager {
  constructor() {
    this.leftColumnList = []
    this.rightColumnList = []
    this.leftColumnHeight = 0
    this.rightColumnHeight = 0
    this.loadedItems = new Set()
    this.pendingItems = []
    this.isDistributing = false
    this.itemHeights = new Map()
  }

  /**
   * 初始化瀑布流
   * @param {Array} initialList - 初始数据列表
   */
  init(initialList = []) {
    this.leftColumnList = []
    this.rightColumnList = []
    this.leftColumnHeight = 0
    this.rightColumnHeight = 0
    this.loadedItems.clear()
    this.itemHeights.clear()
    this.pendingItems = [...initialList]
    
    this.distributePendingItems()
  }

  /**
   * 分配待处理的项目到左右列
   */
  distributePendingItems() {
    if (this.isDistributing || this.pendingItems.length === 0) return
    
    this.isDistributing = true
    
    const distributeNext = () => {
      if (this.pendingItems.length === 0) {
        this.isDistributing = false
        return
      }
      
      const item = this.pendingItems.shift()
      
      // 根据当前列高度决定插入哪一列，并记录估算高度
      const estimated = 400
      if (this.leftColumnHeight <= this.rightColumnHeight) {
        this.leftColumnList.push(item)
        this.itemHeights.set(item.id, estimated)
        this.leftColumnHeight += estimated
      } else {
        this.rightColumnList.push(item)
        this.itemHeights.set(item.id, estimated)
        this.rightColumnHeight += estimated
      }
      
      // 继续分配下一个，给DOM更新留时间
      setTimeout(distributeNext, 50)
    }
    
    distributeNext()
  }

  /**
   * 添加新项目到待分配队列
   * @param {Array} newItems - 新项目数组
   */
  addItems(newItems) {
    this.pendingItems.push(...newItems)
    this.distributePendingItems()
  }

  /**
   * 图片加载完成回调
   * @param {Object} item - 项目对象
   * @param {string} column - 列标识 'left' | 'right'
   * @param {Function} callback - 计算高度后的回调
   */
  onImageLoad(item, column, callback) {
    if (this.loadedItems.has(item.id)) return
    this.loadedItems.add(item.id)
    
    // 使用 nextTick 确保 DOM 更新后执行
    setTimeout(() => {
      this.calculateItemHeight(item, column, callback)
    }, 0)
  }

  /**
   * 计算项目实际高度并更新列高度
   * @param {Object} item - 项目对象
   * @param {string} column - 列标识
   * @param {Function} callback - 选择器查询回调
   */
  calculateItemHeight(item, column, callback) {
    if (typeof callback !== 'function') {
      console.warn('calculateItemHeight: callback is required')
      return
    }

    callback(`#item-${item.id}`, (res) => {
      if (res && res[0]) {
        const height = res[0].height || 0
        const prev = this.itemHeights.get(item.id) || 0
        this.itemHeights.set(item.id, height)
        
        // 以差值更新列高度（避免重复累加）
        const delta = height - prev
        if (column === 'left') {
          this.leftColumnHeight = Math.max(0, this.leftColumnHeight + delta)
        } else {
          this.rightColumnHeight = Math.max(0, this.rightColumnHeight + delta)
        }
      } else {
        // 获取失败时保持原有估算
        if (!this.itemHeights.has(item.id)) {
          const estimated = 400
          this.itemHeights.set(item.id, estimated)
          if (column === 'left') {
            this.leftColumnHeight = Math.max(0, this.leftColumnHeight + estimated)
          } else {
            this.rightColumnHeight = Math.max(0, this.rightColumnHeight + estimated)
          }
        }
      }
    })
  }

  /**
   * 获取当前状态
   */
  getState() {
    return {
      leftColumnList: this.leftColumnList,
      rightColumnList: this.rightColumnList,
      leftColumnHeight: this.leftColumnHeight,
      rightColumnHeight: this.rightColumnHeight
    }
  }

  /**
   * 重置状态
   */
  reset() {
    this.leftColumnList = []
    this.rightColumnList = []
    this.leftColumnHeight = 0
    this.rightColumnHeight = 0
    this.loadedItems.clear()
    this.itemHeights.clear()
    this.pendingItems = []
    this.isDistributing = false
  }

  /**
   * 清理资源
   */
  destroy() {
    this.reset()
    if (this.loadedItems && typeof this.loadedItems.clear === 'function') this.loadedItems.clear()
    if (this.itemHeights && typeof this.itemHeights.clear === 'function') this.itemHeights.clear()
    this.pendingItems = []
  }
}

/**
 * 创建瀑布流管理器实例
 */
export function createWaterfallManager() {
  return new WaterfallManager()
}

export default WaterfallManager