/**
 * 屏幕方向工具类（兼容H5/小程序/App）
 * 核心能力：判断横竖屏、监听方向变化、动态切换根节点类名
 */
class ScreenOrientation {
  constructor() {
    this.isLandscape = false; // 是否横屏
    this.resizeListener = null; // 监听实例（用于销毁）
    this.init(); // 初始化
  }

  /**
   * 初始化：判断初始方向 + 绑定监听
   */
  init() {
    // 初始判断方向
    this.judgeOrientation();
    // 绑定屏幕尺寸变化监听
    this.bindResizeListener();
    // 初始化根节点类名
    this.setRootClass();
  }

  /**
   * 核心：判断横竖屏（跨端通用逻辑）
   * @returns {Boolean} true=横屏，false=竖屏
   */
  judgeOrientation() {
    let windowWidth, windowHeight;
    // 兼容H5/小程序/App获取屏幕宽高
    if (typeof uni !== 'undefined') {
      const systemInfo = uni.getSystemInfoSync();
      windowWidth = systemInfo.windowWidth;
      windowHeight = systemInfo.windowHeight;
    } else if (typeof window !== 'undefined') {
      windowWidth = window.innerWidth;
      windowHeight = window.innerHeight;
    }
    // 核心判断：宽>高=横屏
    this.isLandscape = windowWidth > windowHeight;
    return this.isLandscape;
  }

  /**
   * 绑定屏幕方向变化监听（跨端适配）
   * @param {Function} callback 方向变化后的自定义回调
   */
  bindResizeListener(callback) {
    // 移除旧监听（避免重复绑定）
    this.unbindResizeListener();

    // H5端：监听window.resize
    // #ifdef H5
    this.resizeListener = () => {
      this.judgeOrientation();
      this.setRootClass();
      callback && callback(this.isLandscape);
    };
    window.addEventListener('resize', this.resizeListener);
    // #endif

    // 小程序端：监听uni.onWindowResize
   //  #ifdef MP
    this.resizeListener = (res) => {
      this.isLandscape = res.size.windowWidth > res.size.windowHeight;
      this.setRootClass();
      callback && callback(this.isLandscape);
    };
    uni.onWindowResize(this.resizeListener);
    // #endif

    // App端：兼容window.resize（同H5）
    // #ifdef APP-PLUS
    this.resizeListener = () => {
      this.judgeOrientation();
      this.setRootClass();
      callback && callback(this.isLandscape);
    };
    window.addEventListener('resize', this.resizeListener);
    // #endif
  }

  /**
   * 动态给根节点切换类名（控制全局布局）
   * 根节点类名：landscape=横屏，portrait=竖屏
   */
  setRootClass() {
    // H5/App：操作html根节点
    // #ifdef H5 || APP-PLUS
    if (document.documentElement) {
      document.documentElement.classList.remove('landscape', 'portrait');
      document.documentElement.classList.add(this.isLandscape ? 'landscape' : 'portrait');
    }
    // #endif

    // 小程序：无法操作html根节点，需通过Vue实例传递类名（或自定义逻辑）
    // #ifdef MP
    // 小程序建议在页面中通过this.isLandscape绑定类名，示例ceshi_index
    // #endif
  }

  /**
   * 移除屏幕方向监听（避免内存泄漏）
   */
  unbindResizeListener() {
    if (!this.resizeListener) return;

    // #ifdef H5 || APP-PLUS
    window.removeEventListener('resize', this.resizeListener);
    // #endif

    // #ifdef MP
    uni.offWindowResize(this.resizeListener);
    // #endif

    this.resizeListener = null;
  }

  /**
   * 销毁工具类（页面卸载时调用）
   */
  destroy() {
    this.unbindResizeListener();
    this.isLandscape = false;
  }
}

// 导出单例（避免重复实例化）
export const screenOrientation = new ScreenOrientation();