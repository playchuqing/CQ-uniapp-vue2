<template>
  <view>
    <view class="mask" v-if="visible" @click="closePicker"></view>
    <view class="picker-container" v-if="visible">
      <view class="picker-header">
        <text class="cancel-btn" @click="closePicker">取消</text>
        <text class="title">请选择分类</text>
        <text class="confirm-btn" @click="confirmSelection">确认</text>
      </view>
      
      <picker-view class="picker-view" :value="pickerValue" @change="onPickerChange">
        <picker-view-column>
          <view class="picker-item" v-for="(item, index) in categories" :key="index">{{ item.name }}</view>
        </picker-view-column>
        <picker-view-column>
          <view class="picker-item" v-for="(item, index) in currentSubCategory" :key="index">{{ item.name }}</view>
        </picker-view-column>
      </picker-view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    categories: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      pickerValue: [0, 0],
      currentSubCategory: []
    }
  },
  watch: {
    visible(val) {
      if (val && this.categories.length) {
        this.initSubCategory()
      }
    },
    categories: {
      handler() {
        this.initSubCategory()
      },
      immediate: true
    }
  },
  methods: {
    initSubCategory() {
      if (this.categories.length) {
        this.currentSubCategory = this.categories[0].children || []
      }
    },
    onPickerChange(e) {
      const val = e.detail.value
      this.pickerValue = val
      if (this.categories[val[0]]) {
        this.currentSubCategory = this.categories[val[0]].children || []
      }
    },
    confirmSelection() {
      if (!this.categories.length) return
      
      const category = this.categories[this.pickerValue[0]] || {}
      const subCategory = (category.children || [])[this.pickerValue[1]] || {}
      
      this.$emit('confirm', {
        category,
        subCategory
      })
      this.$emit('update:visible', false)
    },
    closePicker() {
      this.$emit('update:visible', false)
    }
  }
}
</script>

<style>
.mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 998;
}

.picker-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  z-index: 999;
  border-radius: 32rpx 32rpx 0 0;
}

.picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  border-bottom: 2rpx solid #eee;
}

.cancel-btn, .confirm-btn {
  color: #007aff;
  font-size: 28rpx;
}

.title {
  font-size: 32rpx;
  font-weight: 500;
}

.picker-view {
  width: 100%;
  height: 400rpx;
}

.picker-item {
  line-height: 68rpx;
  text-align: center;
  font-size: 28rpx;
}
</style>
    