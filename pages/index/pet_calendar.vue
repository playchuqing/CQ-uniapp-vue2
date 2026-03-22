<template>
	<view class="_flex-col-center-mid">
		<button @click="openCalendar()">打开日历</button>
		<calendar :IsShow="calendar_dialog" :clearBtn="true" :disabledDates="disabledDates" ref="dialogComponent" @Markclose="Markclose" @close="closeCalendar" @change="calendarChange" :startDate="obj.startDate" :endDate="obj.endDate" :SelectDate="obj.SelectDate"></calendar>
		<scroll-view scroll-y="true" :scroll-into-view="'item_'+scroll_view_id">
			<view class="item" id="item_1">1</view>
			<view class="item" id="item_2">2</view>
			<view class="item" id="item_3">3</view>
			<view class="item" id="item_4">4</view>
			<view class="item" id="item_5">5</view>
		</scroll-view>
		<button @click="scroll_view_id = 1">button1</button>
		<button @click="scroll_view_id = 2">button2</button>
		<button @click="scroll_view_id = 3">button3</button>
		<button @click="scroll_view_id = 4">button4</button>
		<button @click="scroll_view_id = 5">button5</button>
	</view>
</template>

<script>
	import calendar from "@/components/calendar/index.vue";
	export default {
		components: {
			calendar
		},
		data() {
			return {
				scroll_view_id:"2",
				calendar_dialog: false,
				obj:{
					startDate:'2025-11',
					endDate:'2026-12',
					SelectDate:[]
				},
				disabledDates: ["2025-01-01","2025-01-28","2025-01-29","2025-01-30","2025-01-31","2025-02-01","2025-02-02","2025-02-03","2025-02-04","2025-04-04","2025-04-05","2025-04-06","2025-05-01","2025-05-02","2025-05-03","2025-05-04","2025-05-05","2025-05-31","2025-06-01","2025-06-02","2025-10-01","2025-10-02","2025-10-03","2025-10-04","2025-10-05","2025-10-06","2025-10-07","2025-10-08"]
			}
		},
		onLoad() {
			
		},
		onShow() {

		},
		mounted() {
			this.scroll_view_id = 3;
		},
		onReachBottom() {

		},
		methods: {
			openCalendar() {
				console.log('open')
				this.calendar_dialog = true;
			},
			Markclose(val) {
				this.calendar_dialog = val;
			},
			closeCalendar() {
				this.calendar_dialog = false;
			},
			calendarChange(e) {
				console.log(e);
			}
		}
	}
</script>

<style scoped lang="scss">
	scroll-view {
		width: 100%;
		height: 400rpx;
		border: 1px solid #000;
		padding: 30rpx;
	}
	.item {
		width: 100%;
		background-color: red;
		height: 280px;
		margin-bottom: 30rpx;
	}
	.item:nth-child(2) {
		background-color: #4dbfae;
	}
	.item:nth-child(3) {
		background-color: #8b24bf;
	}
	.item:nth-child(4) {
		background-color: #bfbf0c;
	}
	.item:nth-child(5) {
		background-color: #a9bfa8;
	}
</style>