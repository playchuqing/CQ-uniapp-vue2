<template>
  <view class="empty-box" :style="{ paddingTop: paddingTop }">
    <image :src="imgUrl" mode="widthFix"></image>
    <view class="txt">{{ title || $t('暂无记录') }}</view>
  </view>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: '',
    },
    // 新增：支持传入顶部内边距（默认值保持原200rpx）
    paddingTop: {
      type: String,
      default: '200rpx' // 默认使用原样式的200rpx，保持兼容性
    },
	imgUrl:{
		type: String,
		default: '/static/no-data.png' // 默认使用原样式的200rpx，保持兼容性
	}
  }
}
</script>

<style scoped lang="scss">
.empty-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  // 移除固定的padding-top，改为通过props动态控制
  image {
    width: 320rpx; /* 注意：原320px可能过大，建议改为rpx适配移动端 */
    height: 188rpx;
  }
  .txt {
	text-align: center;
    margin-top: 20rpx;
    font-size: 26rpx;
    color: #999;
  }
}
</style>