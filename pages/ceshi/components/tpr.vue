<template>
	<view @touchmove.stop class="_flex-row-center-mid _w-max _h-max _pos-fixed _top _left" style="background-color: rgba(0,0,0,0.3);z-index: 666;" v-if="open_modal">
		<view class="time-picker-modal">
			<view class="acea-row">
				<view class="time-type ptb-10" :class="type==0?'active':''" @click="chooseType(0)">
					<view class="fs-12 mb-3">取车时间</view>
					<view class="fs-12">{{take_date||'---'}} {{take_time||'---'}}</view>
				</view>
				<view class="time-type ptb-10" :class="type==1?'active':''" @click="chooseType(1)">
					<view class="fs-12 mb-3">还车时间</view>
					<view class="fs-12">{{return_date||'---'}} {{return_time||'---'}}</view>
				</view>
			</view>
			<!-- 取车时间 -->
			<block v-if="type == 0">
				<picker-view class="time-picker" indicator-class="time-picker-item" @change='pickStart' :immediate-change="true" :value="startTimeData" @pickstart="pickstart" @pickend="pickend">
					<picker-view-column>
						<view v-for="(item,index) in dateList" :key="index" class="time-picker-item">{{item.str_date}} {{item.week}}</view>
					</picker-view-column>
					<picker-view-column>
						<view v-for="(item,index) in timeList" :key="index" class="time-picker-item">{{item.time}}</view>
					</picker-view-column>
				</picker-view>
			</block>
			<!-- 还车时间 -->
			<block v-if="type == 1">
				<picker-view class="time-picker" indicator-class="time-picker-item" @change='pickEnd' :immediate-change="true" :value="endTimeData" @pickstart="pickstart" @pickend="pickend">
					<picker-view-column>
						<view v-for="(item,index) in dateList" :key="index" class="time-picker-item">{{item.str_date}} {{item.week}}</view>
					</picker-view-column>
					<picker-view-column>
						<view v-for="(item,index) in timeList" :key="index" class="time-picker-item">{{item.time}}</view>
					</picker-view-column>
				</picker-view>
			</block>
			<view class="modal-btn-box acea-row">
				<button class="modal-btn" :plain="true" hover-class="none"  @click="cancel">取消</button>
				<button class="modal-btn c-red" :plain="true" hover-class="none" @click="confirm" :disabled="loading">确定</button>
			</view>
		</view>
	</view>
</template>

<script>
	// 移除接口导入
	// import { getTimePicker, disposeDate } from '@/api/car';
	export default{
		data(){
			// 生成近7天的日期数据（可根据需要调整）
			const generateDateList = () => {
				const dateList = [];
				const weekText = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
				// 生成今天开始的7天数据
				for(let i = 0; i < 7; i++){
					const date = new Date();
					date.setDate(date.getDate() + i);
					
					const year = date.getFullYear();
					const month = date.getMonth() + 1;
					const day = date.getDate();
					const week = weekText[date.getDay()];
					const str_date = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
					// 时间戳（秒）
					const timestamp = Math.floor(date.setHours(0, 0, 0, 0) / 1000);
					
					dateList.push({
						str_date,
						week,
						timestamp
					});
				}
				return dateList;
			};
			
			// 生成时间列表（整点，可根据需要调整）
			const generateTimeList = () => {
				const timeList = [];
				// 生成08:00到20:00的整点时间
				for(let i = 8; i <= 20; i++){
					const time = `${i.toString().padStart(2, '0')}:00`;
					// 时间戳（秒，对应小时的秒数）
					const timestamp = i * 3600;
					
					timeList.push({
						time,
						timestamp
					});
				}
				return timeList;
			};
			
			// 静态日期和时间列表
			const dateList = generateDateList();
			const timeList = generateTimeList();
			
			// 默认选中今天10:00作为取车时间，明天10:00作为还车时间
			const defaultTakeDate = dateList[0].str_date;
			const defaultTakeTime = timeList[2].time; // 10:00
			const defaultReturnDate = dateList[1].str_date;
			const defaultReturnTime = timeList[2].time; // 10:00
			
			return{
				open_modal: false, // 显示时间弹窗
				dateList: dateList, // 静态日期列表
				timeList: timeList, // 静态时间列表
				take_date: defaultTakeDate, // 默认取车日期
				take_time: defaultTakeTime, // 默认取车时间
				return_date: defaultReturnDate, // 默认还车日期
				return_time: defaultReturnTime, // 默认还车时间
				type: 0, // 时间选择类型 0取车 1还车
				startTimeData: [], // 取车时间
				endTimeData: [], // 还车时间
				loading: false,
				timer: null,
				count:1
			}
		},
		mounted() {
			// 初始化选中值
			this.calTimes();
			// this.timer = setInterval(() => {
			//       this.count = (this.count || 0) + 1; // 响应式数据更新，触发虚拟 DOM 对比
			//       console.log('计时器执行', this.count);
			// 	  console.log('计时器执行');
			//     }, 3000);
		},
		methods:{
			// 计算时间
			calTimes() {
				let that = this;
				let take_date_index = that.dateList.findIndex(function(obj){
					return obj.str_date === that.take_date;
				});
				let take_time_index = that.timeList.findIndex(function(obj){
					return obj.time === that.take_time;
				});
				let return_date_index = that.dateList.findIndex(function(obj){
					return obj.str_date === that.return_date;
				});
				let return_time_index = that.timeList.findIndex(function(obj){
					return obj.time === that.return_time;
				});
				that.$set(that,'startTimeData',[take_date_index,take_time_index]);
				that.$set(that,'endTimeData',[return_date_index,return_time_index]);
			},
			// 滚动开始时
			pickstart(e){
				console.log(e,'pickstart')
				this.loading = true;
				if(this.type === 0) {
					this.$emit('close',false);
				}
			},
			// 滚动结束时
			pickend(e){
				console.log(e,'pickend')
				this.loading = false;
				if(this.type === 0) {
					this.$emit('close',true);
				}
			},
			// 移除接口请求方法，改为直接使用静态数据
			// getDay() 方法已删除
			
			// 切换取还车时间
			chooseType(e) {
			    this.type = e;
			},
			// 选择取车时间
			pickStart(e) {
				console.log(e,'pickStart')
				
			    let val = e.detail.value;
			    this.startTimeData = val;
				this.take_date = this.dateList[this.startTimeData[0]].str_date;
				this.take_time = this.timeList[this.startTimeData[1]].time;
			    this.endTimeData = [val[0]+1, val[1]];
				// 边界检查：防止还车日期超出列表范围
				if(this.endTimeData[0] >= this.dateList.length){
					this.endTimeData[0] = this.dateList.length - 1;
				}
				this.return_date = this.dateList[this.endTimeData[0]].str_date;
				this.return_time = this.timeList[this.endTimeData[1]].time;
			},
			//选择还车时间
			pickEnd(e) {
				console.log(e,'pickEnd')
				
			    let val = e.detail.value;
			    let start_time = this.startTimeData;
			    if (val[0] < start_time[0]) {
			        this.endTimeData= [start_time[0] + 1, start_time[1]];
					// 边界检查
					if(this.endTimeData[0] >= this.dateList.length){
						this.endTimeData[0] = this.dateList.length - 1;
					}
					return uni.showToast({title:'还车时间不能在取车时间之前',icon:"none"});
			    }
			    if (val[0] == start_time[0]) {
					if (val[1] <= start_time[1]) {
						this.endTimeData= [start_time[0] + 1, start_time[1]];
						// 边界检查
						if(this.endTimeData[0] >= this.dateList.length){
							this.endTimeData[0] = this.dateList.length - 1;
						}
						return uni.showToast({title:'还车时间不能在取车时间之前',icon:"none"});
					}
			    }
			   this.endTimeData = val;
			   // 更新还车时间显示
			   this.return_date = this.dateList[this.endTimeData[0]].str_date;
			   this.return_time = this.timeList[this.endTimeData[1]].time;
			},
			// 关闭取还车时间
			cancel(){
				this.open_modal = false;
			},
			// 确认
			confirm() {
				if(this.loading) return uni.showToast({ title:'太快啦~',icon:'none' });
				let start_date = this.dateList[this.startTimeData[0]].timestamp + this.timeList[this.startTimeData[1]].timestamp;
				let end_date = this.dateList[this.endTimeData[0]].timestamp + this.timeList[this.endTimeData[1]].timestamp;
				let timestamp = new Date().getTime()/1000;
				if(start_date < timestamp) return uni.showToast({title:'取车时间已过，请重新选择',icon:'none'});
				let param = {
					start_date: start_date,
					end_date: end_date,
				}
				this.$emit('getTime',param);
				// 确认后关闭弹窗
				this.open_modal = false;
			},
			// 新增：打开弹窗的方法（供父组件调用）
			openModal() {
				this.open_modal = true;
				// 重新计算选中值，确保数据同步
				this.calTimes();
			}
		},
	}
</script>

<style scoped lang="scss">
.acea-row{display:flex;flex-wrap:wrap;}
.ptb-10{padding-top: 20rpx;padding-bottom: 20rpx;}
.fs-12{font-size: 24rpx;}
.mb-3{margin-bottom: 6rpx;}
.display-none{display: none;}
.w-max{width: 100%;}
/* 时间选择弹窗 */
.time-picker-modal{
  width: 600rpx;
  background: #fff;
  overflow: hidden;
  border-radius: 20rpx;
}
.time-picker-modal .time-type{
  width: 50%;
  background: #F2F2F2;
  text-align: center;
  color: #666;
}
.time-picker-modal .time-type.active{
  background: var(--theme-color-bg);
  color: #fff;
}
.time-picker-modal .modal-btn-box{
	border-top: 1px solid #ECECEC;
	/deep/ wx-button {
		border-radius: 0px;
		box-shadow: none;
	}
}
.time-picker-modal .modal-btn{
	border-radius: 0;
	border: none;
	font-size: 30rpx;
  line-height: 86rpx;
  flex: 1;
  text-align: center;
  border-right: 1px solid #ECECEC;
}
.time-picker-modal .modal-btn:last-child{
  border: none;
}
.time-picker-modal .time-picker{
  width: 100%;
  height: 400rpx;
  padding: 0 30rpx;
  box-sizing: border-box;
}
.time-picker-item{
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
}
.nav_type {
}
</style>