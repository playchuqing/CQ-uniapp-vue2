<template>
  <view class="scan-container">
    <!-- 扫码区域 -->
    <view class="scan-box" v-if="!isWeixin">
      <view id="qr-reader" style="width: 100%;"></view>
    </view>
    
    <!-- 微信小程序扫码区域 -->
    <!-- #ifdef MP-WEIXIN -->
    <button class="scan-btn" @tap="wxScanCode" v-if="isWeixin">扫码</button>
    <!-- #endif -->
    
    <!-- 其他端扫码按钮 -->
    <!-- #ifndef MP-WEIXIN -->
    <button class="scan-btn" @tap="startScan" v-if="!isScanning && !isWeixin">开始扫码</button>
    <button class="scan-btn stop-btn" @tap="stopScan" v-if="isScanning && !isWeixin">停止扫码</button>
    <!-- #endif -->
    
    <!-- 扫码结果 -->
    <view class="result-box" v-if="scanResult">
      <text class="result-title">扫码结果：</text>
      <text class="result-text">{{ scanResult }}</text>
      <button class="copy-btn" @tap="copyResult">复制结果</button>
    </view>
    
    <!-- 错误提示 -->
    <view class="error-box" v-if="errorMsg">
      <text class="error-text">{{ errorMsg }}</text>
    </view>
  </view>
</template>

<script>
// #ifdef H5
import { Html5QrcodeScanner } from 'html5-qrcode';
// #endif

export default {
  name: 'ScanQrcode',
  data() {
    return {
      isScanning: false,
      scanResult: '',
      errorMsg: '',
      html5QrcodeScanner: null,
      // 判断当前环境
      isWeixin: false,
      // 扫码配置
      config: {
        fps: 10, // 帧率
        qrbox: 250, // 扫码框大小
        aspectRatio: 1, // 宽高比
        disableFlip: false, // 禁止翻转
        formatsToSupport: ['QR_CODE'] // 支持格式
      }
    };
  },
  
  mounted() {
    // 环境判断
    // #ifdef MP-WEIXIN
    this.isWeixin = true;
    // #endif
    
    // #ifdef H5
    this.isWeixin = false;
    // 检查是否支持摄像头
    this.checkCameraSupport();
    // #endif
  },
  
  beforeDestroy() {
    // 组件销毁时停止扫码
    this.stopScan();
  },
  
  methods: {
    // 检查摄像头支持
    async checkCameraSupport() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          this.errorMsg = '您的浏览器不支持摄像头功能';
          return false;
        }
        return true;
      } catch (error) {
        this.errorMsg = '摄像头检查失败：' + error.message;
        return false;
      }
    },
    
    // 开始扫码（H5端）
    async startScan() {
      // #ifdef H5
      try {
        this.errorMsg = '';
        this.scanResult = '';
        
        // 检查摄像头权限
        const hasPermission = await this.checkCameraSupport();
        if (!hasPermission) return;
        
        // 清理之前的扫描器
        if (this.html5QrcodeScanner) {
          await this.html5QrcodeScanner.clear();
        }
        
        // 创建新的扫描器
        this.html5QrcodeScanner = new Html5QrcodeScanner(
          "qr-reader",
          {
            fps: this.config.fps,
            qrbox: this.config.qrbox,
            aspectRatio: this.config.aspectRatio,
            disableFlip: this.config.disableFlip,
            formatsToSupport: this.config.formatsToSupport
          },
          false
        );
        
        // 开始扫描
        this.html5QrcodeScanner.render(
          (decodedText, decodedResult) => {
            this.onScanSuccess(decodedText, decodedResult);
          },
          (errorMessage) => {
            this.onScanFailure(errorMessage);
          }
        );
        
        this.isScanning = true;
        
      } catch (error) {
        this.errorMsg = '启动扫码失败：' + error.message;
        console.error('扫码启动错误:', error);
      }
      // #endif
      
      // #ifdef MP-WEIXIN || MP
      this.wxScanCode();
      // #endif
    },
    
    // 扫码成功回调
    onScanSuccess(decodedText, decodedResult) {
      console.log('扫码成功:', decodedText);
      this.scanResult = decodedText;
      
      // 可以选择自动停止扫码
      // this.stopScan();
      
      // 触发成功事件
      this.$emit('scan-success', decodedText);
      
      // 震动反馈
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(200);
      }
      
      // 显示成功提示
      uni.showToast({
        title: '扫码成功',
        icon: 'success',
        duration: 2000
      });
    },
    
    // 扫码失败回调
    onScanFailure(error) {
      // 不是所有错误都需要提示，可以忽略一些常见错误
      if (error && !error.includes('NotFoundException')) {
        console.warn('扫码错误:', error);
      }
    },
    
    // 停止扫码
    stopScan() {
      // #ifdef H5
      if (this.html5QrcodeScanner) {
        try {
          this.html5QrcodeScanner.clear().then(() => {
            console.log('扫码已停止');
            this.html5QrcodeScanner = null;
            this.isScanning = false;
          }).catch(err => {
            console.error('停止扫码失败:', err);
          });
        } catch (error) {
          console.error('停止扫码异常:', error);
          this.html5QrcodeScanner = null;
          this.isScanning = false;
        }
      }
      // #endif
    },
    
    // 微信小程序扫码
    wxScanCode() {
      // #ifdef MP-WEIXIN
      uni.scanCode({
        onlyFromCamera: true, // 是否只能从相机扫码
        scanType: ['qrCode'], // 扫码类型
        success: (res) => {
          console.log('微信扫码成功:', res);
          this.scanResult = res.result;
          this.$emit('scan-success', res.result);
          
          uni.showToast({
            title: '扫码成功',
            icon: 'success',
            duration: 2000
          });
        },
        fail: (err) => {
          console.error('微信扫码失败:', err);
          this.errorMsg = '扫码失败：' + err.errMsg;
        }
      });
      // #endif
    },
    
    // 复制结果
    copyResult() {
      if (!this.scanResult) return;
      
      // #ifdef H5
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(this.scanResult)
          .then(() => {
            uni.showToast({
              title: '复制成功',
              icon: 'success'
            });
          })
          .catch(err => {
            console.error('复制失败:', err);
            this.fallbackCopyText();
          });
      } else {
        this.fallbackCopyText();
      }
      // #endif
      
      // #ifdef MP-WEIXIN
      uni.setClipboardData({
        data: this.scanResult,
        success: () => {
          uni.showToast({
            title: '复制成功',
            icon: 'success'
          });
        }
      });
      // #endif
    },
    
    // 兼容性复制
    fallbackCopyText() {
      const textArea = document.createElement('textarea');
      textArea.value = this.scanResult;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        uni.showToast({
          title: '复制成功',
          icon: 'success'
        });
      } catch (err) {
        console.error('复制失败:', err);
      }
      document.body.removeChild(textArea);
    },
    
    // 重置扫码
    resetScan() {
      this.stopScan();
      this.scanResult = '';
      this.errorMsg = '';
      this.isScanning = false;
    }
  }
};
</script>

<style scoped>
.scan-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
}

.scan-box {
  width: 100%;
  max-width: 500rpx;
  height: 500rpx;
  margin: 20rpx 0;
  border: 2px solid #4CAF50;
  border-radius: 10rpx;
  overflow: hidden;
  background-color: #000;
}

.scan-btn {
  width: 80%;
  margin: 20rpx 0;
  padding: 20rpx;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 10rpx;
  font-size: 32rpx;
}

.stop-btn {
  background-color: #f44336;
}

.result-box {
  width: 100%;
  margin-top: 20rpx;
  padding: 20rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
}

.result-title {
  font-weight: bold;
  color: #333;
  font-size: 32rpx;
}

.result-text {
  display: block;
  margin: 10rpx 0;
  padding: 10rpx;
  background-color: white;
  border-radius: 5rpx;
  word-break: break-all;
  font-size: 28rpx;
}

.copy-btn {
  width: 100%;
  margin-top: 10rpx;
  padding: 15rpx;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 5rpx;
}

.error-box {
  width: 100%;
  margin-top: 20rpx;
  padding: 20rpx;
  background-color: #ffebee;
  border-radius: 10rpx;
}

.error-text {
  color: #f44336;
  font-size: 28rpx;
}
</style>