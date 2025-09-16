# `popup` 支付组件使用说明

## 一、组件功能概述
`popup` 组件是一个用于显示支付弹窗的 Uniapp 组件，用户可以在弹窗中选择不同的支付方式，并确认支付。组件支持动态传入需支付价格和支付选项等信息。

## 二、组件引入
在需要使用该组件的页面或组件中，通过以下方式引入：

```vue
<template>
  <view>
    <!-- 引入组件 -->
    <popup 
      :IsShow="isPopupVisible" 
      :price="price" 
      :payOptions="payOptions" 
      @Markclose="handleClose" 
      @change="handlePayment"
    ></popup>
    <button @click="togglePopup">打开弹窗</button>
  </view>
</template>

<script>
import popup from '@/components/popup.vue'; 
export default {
  components: {
    popup
  },
  data() {
    return {
      isPopupVisible: false, 
      price: 100.00, 
      payOptions: [
        {
          value: 'weixin',
          label: '微信支付',
          icon: 'icon-weixinzhifu',
          color: '#3FC46A'
        },
        {
          value: 'alipay',
          label: '支付宝支付',
          icon: 'icon-alipay',
          color: '#009FE8'
        }
      ]
    };
  },
  methods: {
    togglePopup() {
      this.isPopupVisible =!this.isPopupVisible; 
    },
    handleClose() {
      this.isPopupVisible = false; 
    },
    handlePayment(paymentType) {
      console.log(`选择的支付方式: ${paymentType}`); 
    }
  }
};
</script>
```

