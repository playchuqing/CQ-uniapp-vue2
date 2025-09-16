<script>
/**
 * 支持吸附边距的可移动区域组件
 * 多平台兼容：微信小程序、Web端H5和App（统一使用movable-area）
 */
export default {
    name: "CqMovableArea",
    props: {
        // 容器类型：'container'根据容器 或 'viewport'根据视口
        containerType: {
            type: String,
            default: 'viewport',
            validator: value => ['container', 'viewport'].includes(value)
        },
        // 容器宽度 - containerType类型 = container有效
        containerW: {
            type: Number,
            default: 0,
        },
        // 容器高度 - containerType类型 = container有效
        containerH: {
            type: Number,
            default: 0,
        },
        // 移动区域宽度
        viewWidth: {
            type: Number,
            default: 65
        },
        // 移动区域高度
        viewHeight: {
            type: Number,
            default: 65
        },
        // X轴初始位置百分比(0-100)
        initXPercent: {
            type: Number,
            default: 80
        },
        // Y轴初始位置百分比(0-100)
        initYPercent: {
            type: Number,
            default: 90
        },
        // 是否记忆位置
        rememberPosition: {
            type: Boolean,
            default: false
        },
        // 存储位置的键名
        storageKey: {
            type: String,
            default: 'movableViewPosition'
        },
        // 是否禁用移动
        disabled: {
            type: Boolean,
            default: false
        },
        // 是否显示吸附效果
        enableAdsorb: {
            type: Boolean,
            default: true
        },
        // 吸附方向：'horizontal'、'vertical'、'both'
        adsorbDirection: {
            type: String,
            default: 'both',
            validator: value => ['horizontal', 'vertical', 'both'].includes(value)
        },
        // 水平吸附边距（距离边缘的距离）
        horizontalAdsorbMargin: {
            type: Number,
            default: 15
        },
        // 垂直吸附边距（距离边缘的距离）
        verticalAdsorbMargin: {
            type: Number,
            default: 30
        }
    },
    data() {
        return {
            windowWidth: 0, // 视口宽度
            windowHeight: 0, // 视口高度
            containerWidth: 0, // 实际容器宽度
            containerHeight: 0, // 实际容器高度
            currentX: 0, // 当前X坐标
            currentY: 0, // 当前Y坐标
            startX: 0, // 触摸开始X坐标
            startY: 0, // 触摸开始Y坐标
            isMoving: false, // 是否正在移动
            isTapped: true, // 是否点击操作
            tapTimeout: null, // 点击延迟定时器
            lastTapTime: 0, // 上次点击时间
            doubleTapInterval: 300, // 双击间隔时间(ms)
            hasSavedPosition: false, // 是否有保存的位置
            isApp: false, // 是否为App平台
            isWx: false, // 是否为微信小程序平台
        }
    },
    watch: {
        disabled(val) {
            if (val) {
                this.savePosition();
            }
        }
    },
    mounted() {
        this.detectPlatform();
        this.getContainerInfo();
        this.loadSavedPosition();
        this.initPosition();
        
        // H5平台监听窗口大小变化
        // #ifdef H5
        window.addEventListener('resize', this.handleResize);
        // #endif
    },
    beforeDestroy() {
        // H5平台移除窗口监听
        // #ifdef H5
        window.removeEventListener('resize', this.handleResize);
        // #endif
    },
    methods: {
        // 检测当前运行平台
        detectPlatform() {
            // #ifdef APP-PLUS
            this.isApp = true;
            // #endif
            
            // #ifdef MP-WEIXIN
            this.isWx = true;
            // #endif
        },
        
        // 获取容器信息
        getContainerInfo() {
            const that = this;
            uni.getSystemInfo({
                success(res) {
                    that.windowWidth = res.windowWidth;
                    that.windowHeight = res.windowHeight;
                    
                    if (that.containerType === 'container') {
                        that.containerWidth = Math.max(that.containerW, that.viewWidth * 2);
                        that.containerHeight = Math.max(that.containerH, that.viewHeight * 2);
                    } else {
                        that.containerWidth = res.windowWidth;
                        that.containerHeight = res.windowHeight;
                    }
                    
                    that.$nextTick(() => {
                        that.initPosition();
                    });
                }
            });
        },
        
        // 初始化位置
        initPosition() {
            if (this.disabled) return;
            if (this.hasSavedPosition) return;
            
            const maxX = this.containerWidth - this.viewWidth;
            const maxY = this.containerHeight - this.viewHeight;
            
            this.currentX = Math.min(maxX, Math.max(0, Math.round(maxX * this.initXPercent / 100)));
            this.currentY = Math.min(maxY, Math.max(0, Math.round(maxY * this.initYPercent / 100)));
        },
        
        // 加载保存的位置
        loadSavedPosition() {
            if (!this.rememberPosition) return;
            
            try {
                const position = uni.getStorageSync(this.storageKey);
                if (position && typeof position === 'object') {
                    this.currentX = position.x;
                    this.currentY = position.y;
                    this.hasSavedPosition = true;
                }
            } catch (e) {
                console.error('Failed to load saved position:', e);
            }
        },
        
        // 保存当前位置
        savePosition() {
            if (!this.rememberPosition) return;
            
            try {
                const position = {
                    x: this.currentX,
                    y: this.currentY
                };
                uni.setStorageSync(this.storageKey, position);
            } catch (e) {
                console.error('Failed to save position:', e);
            }
        },
        
        // 窗口大小变化处理
        handleResize() {
            this.getContainerInfo();
        },
        
        // 移动开始
        handleMoveStart(e) {
            if (this.disabled) return;
            
            this.isMoving = true;
            this.isTapped = true;
            
            // 统一通过touches获取坐标（多平台兼容）
            const touch = e.touches ? e.touches[0] : e;
            this.startX = touch.clientX;
            this.startY = touch.clientY;
            
            if (this.tapTimeout) {
                clearTimeout(this.tapTimeout);
                this.tapTimeout = null;
            }
            
            this.$emit('move-start', {
                x: this.currentX,
                y: this.currentY
            });
        },
        
        // 移动中
        handleMoving(e) {
            if (this.disabled) return;
            
            // 统一通过touches获取坐标（多平台兼容）
            const touch = e.touches ? e.touches[0] : e;
            const clientX = touch.clientX;
            const clientY = touch.clientY;
            
            const deltaX = Math.abs(clientX - this.startX);
            const deltaY = Math.abs(clientY - this.startY);
            
            if (deltaX > 5 || deltaY > 5) {
                this.isTapped = false;
            }
            
            if (!this.isTapped) {
                const newX = this.currentX + (clientX - this.startX);
                const newY = this.currentY + (clientY - this.startY);
                
                this.currentX = this.checkBoundaryX(newX);
                this.currentY = this.checkBoundaryY(newY);
                
                this.startX = clientX;
                this.startY = clientY;
                
                this.$emit('moving', {
                    x: this.currentX,
                    y: this.currentY
                });
            }
        },
        
        // 移动结束
        handleMoveEnd(e) {
            if (this.disabled) return;
            
            this.isMoving = false;
            
            if (this.enableAdsorb) {
                this.adsorbToEdge();
            }
            
            this.savePosition();
            
            if (this.isTapped) {
                const now = Date.now();
                if (now - this.lastTapTime < this.doubleTapInterval) {
                    this.$emit('double-tap', {
                        x: this.currentX,
                        y: this.currentY
                    });
                    this.lastTapTime = 0;
                } else {
                    this.tapTimeout = setTimeout(() => {
                        this.$emit('tap', {
                            x: this.currentX,
                            y: this.currentY
                        });
                        this.tapTimeout = null;
                    }, this.doubleTapInterval);
                    this.lastTapTime = now;
                }
            }
            
            this.$emit('move-end', {
                x: this.currentX,
                y: this.currentY
            });
        },
        
        // X轴边界检查
        checkBoundaryX(x) {
            const maxX = this.containerWidth - this.viewWidth;
            return Math.min(maxX, Math.max(0, x));
        },
        
        // Y轴边界检查
        checkBoundaryY(y) {
            const maxY = this.containerHeight - this.viewHeight;
            return Math.min(maxY, Math.max(0, y));
        },
        
        // 吸附到边缘（考虑边距）
        adsorbToEdge() {
            const centerX = this.containerWidth / 2;
            const centerY = this.containerHeight / 2;
            
            if (this.adsorbDirection === 'horizontal' || this.adsorbDirection === 'both') {
                const leftPosition = this.horizontalAdsorbMargin;
                const rightPosition = this.containerWidth - this.viewWidth - this.horizontalAdsorbMargin;
                this.currentX = this.currentX < centerX ? leftPosition : rightPosition;
            }
            
            if (this.adsorbDirection === 'vertical' || this.adsorbDirection === 'both') {
                const topPosition = this.verticalAdsorbMargin;
                const bottomPosition = this.containerHeight - this.viewHeight - this.verticalAdsorbMargin;
                this.currentY = this.currentY < centerY ? topPosition : bottomPosition;
            }
        },
        
        // 阻止事件穿透
        stopPropagation(e) {
            e.stopPropagation();
        }
    }
}
</script>

<template>
    <view class="movable-container" 
          :style="{position: containerType === 'viewport' ? 'fixed' : 'absolute'}"
          @touchmove.stop.prevent
          @click.stop>
        
        <!-- 所有平台统一使用movable-area组件 -->
        <movable-area class="movable-area"
                      :style="{width: containerWidth + 'px', height: containerHeight + 'px'}">
            <movable-view 
                :x="currentX" 
                :y="currentY" 
                direction="all" 
                :out-of-bounds="false"
                :disabled="disabled"
                @touchstart="handleMoveStart"
                @touchmove="handleMoving"
                @touchend="handleMoveEnd"
                @touchcancel="handleMoveEnd"
                class="movable-view">
                <view class="movable-view-content" 
                      @click.stop="stopPropagation"
                      :class="{'disabled': disabled, 'moving': isMoving}">
                    <slot name="main">
                        <view class="movable-view-main">
                            <text class="icon" :class="{'fa-pause': isMoving, 'fa-comment': !isMoving}"></text>
                        </view>
                    </slot>
                </view>
            </movable-view>
        </movable-area>
    </view>
</template>

<style scoped lang="scss">
.movable-container {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
    pointer-events: none;
    
    .movable-area {
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden; /* 防止溢出 */
        
        .movable-view {
            position: relative;
            height: auto !important;
            width: auto !important;
            pointer-events: auto;
            
            .movable-view-content {
                transition: all 0.2s ease;
                
                &.disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
                
                &.moving {
                    transform: scale(1.05);
                }
                
                .movable-view-main {
                    width: 65px;
                    height: 65px;
                    position: relative;
                    background-color: #409eff;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.4);
                    
                    .icon {
                        font-family: 'FontAwesome';
                        font-size: 24px;
                    }
                }
            }
        }
    }
}
</style>