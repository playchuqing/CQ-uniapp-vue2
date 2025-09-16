<template>
  <view class="voice-recorder">
    <view class="record-btn" 
          @touchstart="startRecord" 
          @touchend="endRecord" 
          @touchcancel="cancelRecord">
      {{ recording ? '松开结束' : '长按录音' }}
    </view>
    <view v-if="showTips" class="tips">{{ tipsText }}</view>
    <view v-if="uploading" class="uploading">上传中...</view>
    <view v-if="localSaved" class="saved-tip">
      <text>已保存到本地: {{ localFilePath }}</text>
      <button @click="playLocalVoice">播放</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      recording: false,
      showTips: false,
      tipsText: '',
      uploading: false,
      localSaved: false,
      localFilePath: '',
      timer: null,
      startTimestamp: 0,
      recorderManager: null
    }
  },
  methods: {
    startRecord(e) {
      this.startTimestamp = Date.now();
      this.recording = true;
      this.showTips = true;
      this.tipsText = '正在录音...';
      
      // 初始化录音管理器
      this.recorderManager = uni.getRecorderManager();
      
      // 监听录音错误
      this.recorderManager.onError(err => {
        console.error('录音错误:', err);
        this.resetRecorder();
        uni.showToast({
          title: '录音失败',
          icon: 'none'
        });
      });
      
      // 监听录音完成
      this.recorderManager.onStop(res => {
        console.log('录音完成:', res);
        if (res.tempFilePath) {
          this.saveToLocal(res.tempFilePath);
        } else {
          uni.showToast({
            title: '录音文件不存在',
            icon: 'none'
          });
        }
      });
      
      // 正确启动录音的方式
      this.recorderManager.start({
        format: 'mp3', // 指定录音格式为mp3
      });
      
      // 自动停止计时器(最长60秒)
      this.timer = setTimeout(() => {
        if (this.recording) {
          this.endRecord();
        }
      }, 60000);
    },
    
    endRecord() {
      this.recording = false;
      clearTimeout(this.timer);
      
      // 检查录音时长
      const duration = Date.now() - this.startTimestamp;
      if (duration < 1000) {
        this.resetRecorder();
        this.tipsText = '录音时间太短';
        setTimeout(() => {
          this.showTips = false;
        }, 1500);
        return;
      }
      
      // 停止录音
      this.recorderManager.stop();
    },
    
    cancelRecord() {
      this.recording = false;
      clearTimeout(this.timer);
      this.resetRecorder();
      this.tipsText = '已取消录音';
      setTimeout(() => {
        this.showTips = false;
      }, 1500);
      this.recorderManager.stop();
    },
    
    resetRecorder() {
      this.recording = false;
      this.showTips = false;
      this.uploading = false;
      this.localSaved = false;
      this.timer = null;
      this.startTimestamp = 0;
    },
    
    // 保存到本地
    saveToLocal(tempFilePath) {
		let that = this;
      uni.saveFile({
        tempFilePath: tempFilePath,
        success: (res) => {
          console.log('保存到本地成功:', res);
          that.localSaved = true;
          that.localFilePath = res.savedFilePath;
          
          // 保存文件信息到本地存储
          const savedVoices = uni.getStorageSync('savedVoices') || [];
          savedVoices.push({
            id: Date.now(),
            filePath: res.savedFilePath,
            timestamp: new Date().toISOString(),
            duration: (Date.now() - that.startTimestamp) / 1000 // 秒
          });
          uni.setStorageSync('savedVoices', savedVoices);
          
          uni.showToast({
            title: '已保存到本地',
            icon: 'success'
          });
          that.$emit('uploadSuccess',res.savedFilePath)
          // 如果需要同时上传到服务器，取消下面的注释
          // this.uploadVoiceFile(res.savedFilePath);
        },
        fail: (err) => {
          console.error('保存到本地失败:', err);
          uni.showToast({
            title: '保存失败',
            icon: 'none'
          });
        }
      });
    },
    
    // 播放本地语音
    playLocalVoice() {
      if (this.localFilePath) {
        const innerAudioContext = uni.createInnerAudioContext();
        innerAudioContext.src = this.localFilePath;
        innerAudioContext.play();
      }
    },
    
    // 上传到服务器(保持原有代码，可根据需要使用)
    uploadVoiceFile(filePath) {
      this.uploading = true;
      uni.uploadFile({
        url: 'https://your-api-domain.com/upload/voice', // 替换为实际接口地址
        filePath: filePath,
        name: 'voiceFile',
        formData: {
          userId: uni.getStorageSync('userId') || '', // 示例参数
          timestamp: Date.now(),
          fileType: 'mp3' // 告诉后端文件类型
        },
        success: (res) => {
          console.log('上传成功:', res);
          if (res.statusCode === 200) {
            try {
              const result = JSON.parse(res.data);
              if (result.code === 0) {
                uni.showToast({
                  title: '上传成功',
                  icon: 'success'
                });
                // 触发上传成功事件
                this.$emit('uploadSuccess', result.data);
              } else {
                uni.showToast({
                  title: result.message || '上传失败',
                  icon: 'none'
                });
              }
            } catch (e) {
              console.error('解析响应失败:', e);
              uni.showToast({
                title: '服务器响应异常',
                icon: 'none'
              });
            }
          } else {
            uni.showToast({
              title: `上传失败(${res.statusCode})`,
              icon: 'none'
            });
          }
        },
        fail: (err) => {
          console.error('上传失败:', err);
          uni.showToast({
            title: '网络连接失败',
            icon: 'none'
          });
        },
        complete: () => {
          this.uploading = false;
        }
      });
    }
  },
  beforeDestroy() {
    this.resetRecorder();
    if (this.recorderManager) {
      this.recorderManager = null;
    }
  }
}
</script>

<style>
.voice-recorder {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.record-btn {
  width: 200px;
  height: 60px;
  line-height: 60px;
  text-align: center;
  background-color: #007AFF;
  color: white;
  border-radius: 30px;
  font-size: 16px;
}

.tips {
  margin-top: 15px;
  color: #666;
  font-size: 14px;
}

.uploading {
  margin-top: 15px;
  color: #007AFF;
  font-size: 14px;
}

.saved-tip {
  margin-top: 15px;
  color: #333;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.saved-tip button {
  margin-left: 10px;
  padding: 5px 10px;
  background-color: #007AFF;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 14px;
}
</style>