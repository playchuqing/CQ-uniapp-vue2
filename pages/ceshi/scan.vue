<template>
    <view class="scan-container">
        <!-- 扫码区域 -->
        <view id="qr-reader" class="qr-reader"></view>
        
        <!-- 扫码框 -->
        <view class="scan-frame">
            <view class="corner top-left"></view>
            <view class="corner top-right"></view>
            <view class="corner bottom-left"></view>
            <view class="corner bottom-right"></view>
            <view class="scan-line"></view>
        </view>
        
        <!-- 简单提示 -->
        <view class="hint">
            <text class="hint-text">对准二维码</text>
            <text class="hint-text">保持光线充足</text>
        </view>
        
        <!-- 关闭按钮 -->
        <view class="close-btn" @click="stopAndClose">
            <text class="close-icon">✕</text>
        </view>
    </view>
</template>

<script>
import { Html5Qrcode } from 'html5-qrcode';

export default {
    data() {
        return {
            html5QrCode: null,
            isScanning: false
        }
    },
    onLoad() {
        this.$nextTick(() => {
            this.initScanner();
        });
    },
    onUnload() {
        this.stopScan();
    },
    methods: {
        async initScanner() {
            try {
                // 检查是否安全环境（非 HTTPS 环境提示）
                if (!window.isSecureContext && 
                    window.location.hostname !== 'localhost' && 
                    window.location.hostname !== '127.0.0.1') {
                    this.showHTTPSWarning();
                    return;
                }
                
                // 创建扫描器
                this.html5QrCode = new Html5Qrcode("qr-reader");
                
                // 获取摄像头
                const cameras = await Html5Qrcode.getCameras();
                if (cameras && cameras.length > 0) {
                    await this.startCamera(cameras[0].id);
                } else {
                    this.showError('未检测到摄像头');
                }
            } catch (error) {
                console.error('初始化失败:', error);
                this.showError('初始化摄像头失败');
            }
        },
        
        async startCamera(cameraId) {
            try {
                const config = {
                    fps: 10,
                    qrbox: { width: 250, height: 250 }
                };
                
                await this.html5QrCode.start(
                    cameraId,
                    config,
                    this.onScanSuccess,
                    this.onScanError
                );
                
                this.isScanning = true;
            } catch (error) {
                console.error('启动摄像头失败:', error);
                
                // 权限被拒绝
                if (error && error.message && error.message.includes('NotAllowedError')) {
                    this.showError('请允许摄像头权限');
                } else {
                    this.showError('启动摄像头失败');
                }
            }
        },
        
        onScanSuccess(decodedText) {
            console.log('扫描成功:', decodedText);
            
            // 振动反馈
            uni.vibrateShort();
            
            // 停止扫描
            this.stopScan();
            
            // 返回结果
            uni.$emit('scanResult', decodedText);
            uni.navigateBack();
        },
        
        onScanError(error) {
            // 忽略常规扫描错误
            console.warn('扫描错误:', error);
        },
        
        async stopScan() {
            if (this.html5QrCode && this.isScanning) {
                try {
                    await this.html5QrCode.stop();
                    this.isScanning = false;
                } catch (error) {
                    console.error('停止扫描失败:', error);
                }
            }
        },
        
        stopAndClose() {
            this.stopScan();
            uni.navigateBack();
        },
        
        showError(message) {
            uni.showModal({
                title: '提示',
                content: message,
                showCancel: false,
                success: () => {
                    uni.navigateBack();
                }
            });
        },
        
        showHTTPSWarning() {
            uni.showModal({
                title: '环境限制',
                content: '摄像头功能需要在 HTTPS 环境下使用\n\n开发环境可用：\n• localhost\n• 127.0.0.1\n• HTTPS 网址',
                showCancel: false,
                success: () => {
                    uni.navigateBack();
                }
            });
        }
    }
}
</script>

<style>
.scan-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #000;
    z-index: 9999;
}

.qr-reader {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
}

.scan-frame {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 500rpx;
    height: 500rpx;
    z-index: 10;
    border: 1rpx solid rgba(255, 255, 255, 0.2);
}

.corner {
    position: absolute;
    width: 40rpx;
    height: 40rpx;
    border-color: #00ff00;
    border-style: solid;
}

.top-left {
    top: -1rpx;
    left: -1rpx;
    border-width: 4rpx 0 0 4rpx;
}

.top-right {
    top: -1rpx;
    right: -1rpx;
    border-width: 4rpx 4rpx 0 0;
}

.bottom-left {
    bottom: -1rpx;
    left: -1rpx;
    border-width: 0 0 4rpx 4rpx;
}

.bottom-right {
    bottom: -1rpx;
    right: -1rpx;
    border-width: 0 4rpx 4rpx 0;
}

.scan-line {
    position: absolute;
    width: 500rpx;
    height: 2rpx;
    background: linear-gradient(90deg, 
        transparent, 
        #00ff00, 
        #00ff00,
        transparent
    );
    top: 20%;
    animation: scan 2s infinite linear;
    z-index: 11;
}

@keyframes scan {
    0% { top: 20%; }
    100% { top: 80%; }
}

.hint {
    position: absolute;
    bottom: 120rpx;
    left: 0;
    width: 100%;
    text-align: center;
    z-index: 10;
}

.hint-text {
    display: block;
    color: rgba(255, 255, 255, 0.8);
    font-size: 28rpx;
    margin-bottom: 10rpx;
    text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
}

.close-btn {
    position: absolute;
    bottom: 40rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 80rpx;
    height: 80rpx;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
}

.close-icon {
    color: white;
    font-size: 36rpx;
    font-weight: bold;
}

/* 遮罩层效果 */
.scan-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1;
}

/* 扫码框区域透明 */
.scan-frame {
    background: transparent;
    z-index: 2;
}

/* 四角高亮效果 */
.corner {
    filter: drop-shadow(0 0 4rpx #00ff00);
}

/* 适配不同屏幕 */
@media (max-width: 375px) {
    .scan-frame {
        width: 400rpx;
        height: 400rpx;
    }
    
    .scan-line {
        width: 400rpx;
    }
}

@media (min-width: 768px) {
    .scan-frame {
        width: 600rpx;
        height: 600rpx;
    }
    
    .scan-line {
        width: 600rpx;
    }
}
</style>