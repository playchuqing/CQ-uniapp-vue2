/**
 * 文件下载工具类
 * 封装了小程序端的文件下载功能，提供统一的接口和错误处理
 */
export default class Downloader {
  /**
   * 下载文件
   * @param {Object} options - 下载配置
   * @param {string} options.url - 文件下载地址
   * @param {string} [options.fileName] - 文件名（可选）
   * @param {function} [options.onProgress] - 下载进度回调函数
   * @param {boolean} [options.showLoading] - 是否显示加载提示
   * @param {string} [options.loadingTitle] - 加载提示标题
   * @returns {Promise<string>} - 下载成功后返回文件路径
   */
  static downloadFile(options) {
    return new Promise((resolve, reject) => {
      const {
        url,
        fileName = '',
        onProgress = () => {},
        showLoading = true,
        loadingTitle = '下载中...'
      } = options;
      
      if (!url) {
        return reject(new Error('下载地址不能为空'));
      }
      
      // 显示加载提示
      if (showLoading) {
        uni.showLoading({
          title: loadingTitle,
          mask: true
        });
      }
      
      // 创建下载任务
      const downloadTask = uni.downloadFile({
        url,
        success: (downloadRes) => {
          if (downloadRes.statusCode === 200) {
            // 临时文件路径
            const tempFilePath = downloadRes.tempFilePath;
            
            // 保存文件到本地
            this.saveFile({
              tempFilePath,
              fileName,
              showLoading: false
            })
              .then((savedFilePath) => {
				  console.log(tempFilePath)
				  console.log(savedFilePath)
                resolve(savedFilePath);
              })
              .catch((err) => {
                reject(err);
              });
          } else {
            reject(new Error(`下载失败，状态码: ${downloadRes.statusCode}`));
          }
        },
        fail: (err) => {
          reject(new Error(`下载失败: ${err.errMsg}`));
        },
        complete: () => {
          // 隐藏加载提示
          if (showLoading) {
            uni.hideLoading();
          }
        }
      });
      
      // 监听下载进度
      downloadTask.onProgressUpdate((res) => {
        onProgress(res.progress);
      });
    });
  }
  
  /**
   * 保存文件到本地
   * @param {Object} options - 保存配置
   * @param {string} options.tempFilePath - 临时文件路径
   * @param {string} [options.fileName] - 文件名（可选）
   * @param {boolean} [options.showLoading] - 是否显示加载提示
   * @param {string} [options.loadingTitle] - 加载提示标题
   * @returns {Promise<string>} - 保存成功后返回文件路径
   */
  static saveFile(options) {
    return new Promise((resolve, reject) => {
      const {
        tempFilePath,
        fileName = '',
        showLoading = true,
        loadingTitle = '保存中...'
      } = options;
      
      if (!tempFilePath) {
        return reject(new Error('临时文件路径不能为空'));
      }
      
      // 显示加载提示
      if (showLoading) {
        uni.showLoading({
          title: loadingTitle,
          mask: true
        });
      }
      
      // 保存文件
      uni.saveFile({
        tempFilePath,
        success: (saveRes) => {
          // 保存成功，返回文件路径
          resolve(saveRes.savedFilePath);
        },
        fail: (err) => {
          // 保存失败，可能是没有权限
          if (err.errMsg.includes('permission denied')) {
            // 请求文件存储权限
            this.requestPermission()
              .then(() => {
                // 重新尝试保存
                return this.saveFile({
                  tempFilePath,
                  fileName,
                  showLoading: false
                });
              })
              .then((savedFilePath) => {
                resolve(savedFilePath);
              })
              .catch((permissionErr) => {
                reject(permissionErr);
              });
          } else {
            reject(new Error(`保存文件失败: ${err.errMsg}`));
          }
        },
        complete: () => {
          // 隐藏加载提示
          if (showLoading) {
            uni.hideLoading();
          }
        }
      });
    });
  }
  
  /**
   * 检查文件是否存在
   * @param {string} filePath - 文件路径
   * @returns {Promise<boolean>} - 文件是否存在
   */
  static checkFileExists(filePath) {
    return new Promise((resolve, reject) => {
      uni.getSavedFileInfo({
        filePath,
        success: () => {
          resolve(true);
        },
        fail: (err) => {
          if (err.errMsg.includes('file not found')) {
            resolve(false);
          } else {
            reject(new Error(`检查文件失败: ${err.errMsg}`));
          }
        }
      });
    });
  }
  
  /**
   * 删除文件
   * @param {string} filePath - 文件路径
   * @returns {Promise<void>}
   */
  static deleteFile(filePath) {
    return new Promise((resolve, reject) => {
      uni.removeSavedFile({
        filePath,
        success: () => {
          resolve();
        },
        fail: (err) => {
          reject(new Error(`删除文件失败: ${err.errMsg}`));
        }
      });
    });
  }
  
  /**
   * 获取文件信息
   * @param {string} filePath - 文件路径
   * @returns {Promise<Object>} - 文件信息
   */
  static getFileInfo(filePath) {
    return new Promise((resolve, reject) => {
      uni.getSavedFileInfo({
        filePath,
        success: (res) => {
          resolve(res);
        },
        fail: (err) => {
          reject(new Error(`获取文件信息失败: ${err.errMsg}`));
        }
      });
    });
  }
  
  /**
   * 打开文件
   * @param {string} filePath - 文件路径
   * @returns {Promise<void>}
   */
  static openFile(filePath) {
    return new Promise((resolve, reject) => {
      uni.openDocument({
        filePath,
        success: () => {
          resolve();
        },
        fail: (err) => {
          reject(new Error(`打开文件失败: ${err.errMsg}`));
        }
      });
    });
  }
  
  /**
   * 请求文件存储权限
   * @returns {Promise<void>}
   */
  static requestPermission() {
    return new Promise((resolve, reject) => {
      // 注意：小程序端没有直接请求文件存储权限的API
      // 这里只是一个示例，实际情况可能需要根据具体平台调整
      
      // 模拟权限请求
      setTimeout(() => {
        // 这里应该是实际的权限请求逻辑
        resolve();
      }, 500);
    });
  }
}
