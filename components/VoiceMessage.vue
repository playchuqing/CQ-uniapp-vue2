<template>
    <view class="voice-message" @click="togglePlay" :style="{background:bgColor}">
        <view class="play-button iconfont2" 
              :class="{'icon-bofang': !isPlaying, 'icon-Gc_11_face-PauseCircle': isPlaying}">
        </view>
        <div class="waveform-container" :class="{'playing': isPlaying}">
            <!-- 波形动画元素 -->
            <div class="waveform-group">
                <div class="waveform-item" v-for="item in 3" :key="item">
                    <div class="waveform-line" v-for="line in 5" :key="line"></div>
                </div>
            </div>
        </div>
        <view class="_white _font-14">{{ currentTime }}S</view>
    </view>
</template>

<script>
export default {
    name: 'VoiceMessage',
    props: {
        // 接收音频URL作为props
		bgColor:{
			type:String,
			default:null
		},
        audioSrc: {
            type: String,
            required: true
        },
        // 可选：初始显示的时间
        initialTime: {
            type: Number,
            default: 0
        }
    },
    data() {
        return {
            isPlaying: false,
            currentTime: this.initialTime,
            audioContext: null,
            timer: null
        }
    },
    created() {
        this.initAudioContext();
    },
    beforeDestroy() {
        this.releaseResources();
    },
    methods: {
        initAudioContext() {
            // 创建内部音频上下文
            this.audioContext = uni.createInnerAudioContext();
            this.audioContext.src = this.audioSrc;
            
            // 监听音频事件
            this.audioContext.onPlay(() => {
                this.isPlaying = true;
                this.updateProgress();
            });
            
            this.audioContext.onPause(() => {
                this.isPlaying = false;
                this.clearTimer();
            });
            
            this.audioContext.onStop(() => {
                this.resetPlayer();
            });
            
            this.audioContext.onEnded(() => {
                this.resetPlayer();
            });
            
            this.audioContext.onError(err => {
                console.error('音频播放错误:', err);
                this.resetPlayer();
                uni.showToast({
                    title: '音频播放失败',
                    icon: 'none'
                });
            });
        },
        
        togglePlay() {
            // 切换播放/暂停状态
            if (this.isPlaying) {
                this.audioContext.pause();
            } else {
                this.audioContext.play();
            }
        },
        
        updateProgress() {
            // 更新播放进度
            this.currentTime = Math.floor(this.audioContext.currentTime);
            this.timer = setTimeout(() => {
                if (this.audioContext.paused) return;
                this.updateProgress();
            }, 500);
        },
        
        clearTimer() {
            // 清除计时器
            if (this.timer) {
                clearTimeout(this.timer);
                this.timer = null;
            }
        },
        
        resetPlayer() {
            // 重置播放器状态
            this.isPlaying = false;
            this.currentTime = 0;
            this.clearTimer();
        },
        
        releaseResources() {
            // 释放资源
            this.clearTimer();
            if (this.audioContext) {
                this.audioContext.stop();
                this.audioContext.destroy();
                this.audioContext = null;
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.voice-message {
    border-radius: 200rpx;
    background-color: #a378ff;
    padding: 0 26rpx;
    display: inline-flex;
    height: 84rpx;
    align-items: center;
    column-gap: 10rpx;

    .play-button {
        font-size: 50rpx;
        color: #fff;
    }

    .waveform-container {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8rpx;

        .waveform-group {
            display: flex;
            gap: 8rpx;
        }

        .waveform-item {
            width: 52rpx;
            height: 52rpx;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .waveform-line {
                background-color: #fff;
                width: 4rpx;
                transform-origin: center;
                height: 60%;
                transition: all 0.3s;
				&:nth-child(1) {
					height: 40%;
				}
				
				&:nth-child(2) {
					height: 60%;
				}
				
				&:nth-child(3) {
					height: 100%;
				}
				
				&:nth-child(4) {
					height: 60%;
				}
				
				&:nth-child(5) {
					height: 40%;
				}
            }
        }
    }

    .playing .waveform-line {
        animation: wave 1s infinite ease-in-out;

        &:nth-child(1) {
            animation-delay: -0.8s;
        }

        &:nth-child(2) {
            animation-delay: -0.6s;
        }

        &:nth-child(3) {
            animation-delay: -0.4s;
        }

        &:nth-child(4) {
            animation-delay: -0.2s;
        }
    }

    @keyframes wave {
        0%, 100% {
            transform: scaleY(0.3);
        }
        50% {
            transform: scaleY(1);
        }
    }
}
</style>    