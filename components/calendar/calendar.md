# 日历组件

## 简介
这是一个 Vue 日历组件，用于选择服务日期。用户可以在指定的日期范围内选择日期，组件提供了重置和确认选择的功能，同时支持禁用特定日期。

## 使用方法

### 引入组件
在需要使用日历组件的地方引入该组件：

```vue
<template>
  <div>
    <dialog
      :IsShow="isShow"
      :title="calendarTitle"
      :startDate="startDate"
      :endDate="endDate"
      :SelectDate="selectedDates"
      :required="isRequired"
      :clearBtn="showClearBtn"
      :disabledDates="disabledDates"
      @Markclose="handleMarkClose"
      @close="handleClose"
    />
  </div>
</template>

<script>
import dialog from './index.vue';

export default {
  components: {
    dialog
  },
  data() {
    return {
      isShow: true,
      calendarTitle: '选择服务日期',
      startDate: '2025-01',
      endDate: '2025-12',
      selectedDates: [],
      isRequired: false,
      showClearBtn: true,
      disabledDates: ['2025-02-10', '2025-02-15']
    };
  },
  methods: {
    handleMarkClose(value) {
      console.log('Markclose event:', value);
    },
    handleClose(value) {
      console.log('Close event:', value);
    }
  }
};
</script>
```

## 属性说明
|属性名			|类型	|默认值	|说明									|
|:-:			|:-:	|:-:	|:-:									|
|IsShow			|Boolean|FALSE	|控制日历组件的显示与隐藏。				|
|title			|String	|''		|日历组件的标题。						|
|startDate		|String	|必填	|起始日期，格式为 YYYY-MM。				|
|endDate		|String	|必填	|结束日期，格式为 YYYY-MM。				|
|SelectDate		|Array	|[]		|已选择的日期数组。						|
|required		|Boolean|FALSE	|是否必选。								|
|clearBtn		|Boolean|FALSE	|是否显示重置按钮。						|
|disabledDates	|Array	|[]		|不能选择的日期数组，格式为 YYYY-MM-DD。|

## 事件说明

|事件名		|说明							|参数	|
|:-:		|:-:							|:-:	|
|Markclose	|点击遮罩层关闭时触发。			|FALSE	|
|close		|点击关闭按钮关闭日历时触发。	|FALSE	|