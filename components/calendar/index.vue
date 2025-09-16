<template>
    <view class="dialog-container" :class="animation" :style="'--dialog-duration:'+ duration +'s' ">
        <view class="dialog-mark" @click="close"></view>
        <view class="dialog-main">
            <view class="dialog-main__header">
                <view class="dialog-box-header _flex-row-bet-mid">
                    <view class="title _flex-row-mid">
                        <view>选择服务日期</view>
                    </view>
                    <view class="close" @click="closeCalendar">
                        <text class="iconfont icon-guanbi"></text>
                    </view>
                </view>
                <view class="dialog-box-main">
                    <view class="weekdays">
                        <view class="weekday">一</view>
                        <view class="weekday">二</view>
                        <view class="weekday">三</view>
                        <view class="weekday">四</view>
                        <view class="weekday">五</view>
                        <view class="weekday">六</view>
                        <view class="weekday">七</view>
                    </view>
                    <scroll-view class="calendar-srcoll-view" scroll-y="true">
                        <view class="month-container" v-for="(month, index) in calendarData" :key="index">
                            <view class="month-header">
                                {{ month.year }}年{{ month.month }}月
                            </view>
                            <view class="days">
                                <view v-for="(week,weekIndex) in month.days" :data-index="weekIndex" :key="weekIndex"
                                      class="week" v-if="!isLastRowShow(weekIndex,month.days)">
                                    <view class="day" 
										:class="{
											'before-day':isBeforeDay(month,day),
											'select-date':isSelectDate(month,day)
										}"
                                        :style="day?'':'opacity:0;user-select: none;pointer-events: none;'"
                                        v-for="(day,dayIndex) in week" :key="dayIndex"
                                        :data-value="day?`${month.year}-${month.month}-${day}`:''" 
										@click="getDate($event)">
                                        <text v-if="checkDate(`${month.year}-${month.month}-${day}`,day) === 'today'">
                                            今
                                        </text>
                                        <text v-else>
											{{formatDay(day)}}
                                        </text>
                                    </view>
                                </view>
                            </view>
                        </view>
                    </scroll-view>
                </view>
                <view class="dialog-footer">
                    <button class="clear-btn" v-if="clearBtn" @click="clearDate()">重置</button>
                    <view class="confirm-btn" @click="changeCalendarDate">确认选择</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
export default {
    name: "dialog",
    props: {
        IsShow: {
            type: Boolean,
            default: false
        },
        title: {
            type: String,
            default: ''
        },
        startDate: {
            type: String,
            required: true
        },
        endDate: {
            type: String,
            required: true
        },
        SelectDate: {
            type: Array,
            default() {
                return []
            }
        },
		//是否必选
        required: {
            type: Boolean,
            default: false
        },
		//显示重置按钮
        clearBtn: {
            type: Boolean,
            default: false
        },
		// 新增属性，用于指定不能选择的日期
        disabledDates: {
            type: Array,
            default() {
                return []
            }
        }
    },
    data() {
        return {
            animation: '',
            duration: 0.5,
            dialog: false,

            // 存储日历数据的数组，每个元素代表一个月的日历信息
            calendarData: [],
            start_date: '', //开始日期
            end_date: '', // 结束日期
            // 存储选择日期
            select_date: [],
            day_count: 0, //天数
        }
    },
    mounted() {
        this.animation = '';
        if (this.startDate === '' && this.endDate === '') {
            console.error('请传入startDate和endDate 格式为YYYY-mm');
        } else if (this.startDate === '') {
            console.error('请传入startDate 格式为YYYY-mm');
        } else if (this.endDate === '') {
            console.error('请传入endDate 格式为YYYY-mm');
        }
    },
    computed: {
        checkDate() {
            return function (value, day) {
                // 将日期字符串中的 - 替换为 /
                const inputDateStr = value.replace(/-/g, '/');
                const inputDate = new Date(inputDateStr);
                const today = new Date();
                // 不考虑时间部分，只比较日期部分
                const inputDateWithoutTime = new Date(inputDate.getFullYear(), inputDate.getMonth(), inputDate.getDate());
                const todayWithoutTime = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                if (isNaN(inputDate.getTime())) {
                    return false;
                }
                if (inputDateWithoutTime.getTime() === todayWithoutTime.getTime()) {
                    return 'today';
                } else if (inputDateWithoutTime < todayWithoutTime) {
                    return false;
                } else {
                    return true;
                }
            }
        },
		// 格式化day
		formatDay() {
			/**
			 * @param {number|string} day 天
			 */
			return function(day) {
				return day<=9?'0'+day:day;
			}
		},
		// 是否是不可选日期
		isBeforeDay() {
			return (month,day) => {
				return this.checkDate(`${month.year}-${month.month}-${day}`, day) === false || this.isDateDisabled(`${month.year}-${month.month}-${day}`);
			}
		},
		// 是否是选中日期
		isSelectDate() {
			return (month,day) => {
				return this.select_date.includes(`${month.year}-${month.month}-${day}`);
			}
		},
    },
    methods: {
		/**
		* 判断给定日期是否被禁用
		* @param {string} date - 要判断的日期字符串，格式为 'YYYY-MM-DD'
		* @return {boolean} 如果日期被禁用返回 true，否则返回 false
		*/
        isDateDisabled(date) {
        	const formattedDate = this.formatDateStr(date);
        	const formattedDisabledDates = this.disabledDates.map(d => this.formatDateStr(d));
        	return formattedDisabledDates.includes(formattedDate);
        },
		/**
		* 格式化日期字符串，确保月份和日期为两位数字
		* @param {string} dateStr - 要格式化的日期字符串，格式为 'YYYY-MM-DD'
		* @return {string} 格式化后的日期字符串，格式为 'YYYY-MM-DD'
		*/
        formatDateStr(dateStr) {
        	const parts = dateStr.split('-');
        	const year = parts[0];
        	let month = parts[1];
        	let day = parts[2];
        	if (month.length === 1) {
        		month = '0' + month;
        	}
        	if (day.length === 1) {
        		day = '0' + day;
        	}
        	return `${year}-${month}-${day}`;
        },
		// 触发 Markclose 事件，传递 false 参数
        close() {
            this.$emit('Markclose', false);
        },
		// // 日历相关方法开始
        closeCalendar() {
            this.$emit('close', false);
        },
        // 日历相关方法开始
        /**判断给定的年份是否是闰年
         * @param {number} year - 要判断的年份
         *  @return {boolean} 如果是闰年返回 true，否则返回 false
         */
        isLeapYear(year) {
            return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        },
        /**获取指定月份的最后一天的日期
         * @param {number} year - 年份
         * @param {number} month - 月份（0 表示一月，11 表示十二月）
         * @return {number} 该月的最后一天的日期
         */
        getLastDayOfMonth(year, month) {
            if (month === 1) {
                return this.isLeapYear(year) ? 29 : 28;
            } else if (month === 3 || month === 5 || month === 8 || month === 10) {
                return 30;
            } else {
                return 31;
            }
        },
        /**计算一个月的第一天是星期几和该月的天数
         * @param {number} year - 年份
         * @param {number} month - 月份（0 表示一月，11 表示十二月）
         * @return {{ firstDayOfWeek: number, daysInMonth: number }} 返回一个包含该月第一天是星期几和该月天数的对象
         */
        getMonthInfo(year, month) {
            // 创建该月第一天的日期对象
            const firstDay = new Date(year, month, 1);
            // 获取该月最后一天的日期对象
            const lastDay = new Date(year, month, this.getLastDayOfMonth(year, month));
            // 获取该月的天数
            const daysInMonth = lastDay.getDate();
            // 获取该月第一天是星期几（0 表示星期日，6 表示星期六）
            let firstDayOfWeek = firstDay.getDay();
            // 将星期日（0）调整为 6，其他减 1，使 1 表示星期一
            if (firstDayOfWeek === 0) {
                firstDayOfWeek = 6;
            } else {
                firstDayOfWeek--;
            }
            return {
                firstDayOfWeek,
                daysInMonth
            };
        },
        /**生成一个月的日历数据
         * @param {number} year - 年份
         * @param {number} month - 月份（0 表示一月，11 表示十二月）
         * @return {{ year: number, month: number, days: Array<Array<number|null>> }} 返回一个包含年、月和该月每天数据的对象
         */
        generateMonthData(year, month) {
            // 获取该月的信息
            const {
                firstDayOfWeek,
                daysInMonth
            } = this.getMonthInfo(year, month);
            // 存储该月每周数据的数组
            const weeks = [];
            // 初始化一个长度为 7 的数组，用于存储一周的数据，初始值为 null
            let currentWeek = Array(7).fill(null);
            // 记录当前日期的计数器
            let dayCounter = 1;
            // 生成该月的每周数据
            for (let i = 0; i < 6; i++) {
                for (let j = 0; j < 7; j++) {
                    if (i === 0 && j < firstDayOfWeek) {
                        // 如果是第一周且在该月第一天之前，填充为 null
                        currentWeek[j] = null;
                    } else if (dayCounter <= daysInMonth) {
                        // 填充日期
                        currentWeek[j] = dayCounter;
                        dayCounter++;
                    } else {
                        // 超出该月天数的部分填充为 null
                        currentWeek[j] = null;
                    }
                }
                // 将本周数据添加到 weeks 数组中
                weeks.push(currentWeek);
                // 重置 currentWeek 数组
                currentWeek = Array(7).fill(null);
            }
            return {
                year,
                // 月份加 1 是因为在 Date 对象中，月份是从 0 开始的
                month: month + 1,
                days: weeks
            };
        },
        /**生成指定日期范围的日历数据
         * @param {string} startDateStr - 起始日期字符串，格式为 'YYYY-MM'
         * @param {string} endDateStr - 结束日期字符串，格式为 'YYYY-MM'
         */
        generateCalendar(startDateStr, endDateStr) {
            // 提取起始日期的年份和月份
            const startYear = parseInt(startDateStr.split('-')[0]);
            const startMonth = parseInt(startDateStr.split('-')[1]) - 1;
            // 提取结束日期的年份和月份
            const endYear = parseInt(endDateStr.split('-')[0]);
            const endMonth = parseInt(endDateStr.split('-')[1]) - 1;
            // 检查日期范围是否合法，如果不合法则输出错误信息并返回
            if (startYear > endYear || (startYear === endYear && startMonth > endMonth)) {
                console.error("检查日期范围是否合法 如：结束日期不能小于开始日期");
                return;
            }
            // 存储生成的日历数据的数组
            const calendarData = [];
            // 当前处理的年份和月份
            let currentYear = startYear;
            let currentMonth = startMonth;
            // 限制最大日期
            let counter = 0;
            // 循环生成日历数据
            while ((currentYear < endYear || (currentYear === endYear && currentMonth <= endMonth)) && counter < 6) {
                // 生成当前月份的日历数据
                const monthData = this.generateMonthData(currentYear, currentMonth);
                calendarData.push(monthData);
                if (currentMonth === 11) {
                    currentYear++;
                    currentMonth = 0;
                } else {
                    currentMonth++;
                }
                counter++;
            }
            // 将生成的日历数据存储在组件的数据中
            this.calendarData = calendarData;
        },
		// 日历相关方法结束
		/**
		* 处理日期选择事件
		* @param {Event} e - 事件对象
		*/
        getDate(e) {
            const date = e.target.dataset.value;
            if (!this.checkDate(date) || this.isDateDisabled(date)) {
                return;
            }
            if (this.select_date.includes(date)) {
                this.select_date = this.removeDateValue(date);
            } else {
                this.select_date.push(date);
            }
        },
        /**
		 * 从选择的日期数组中移除指定日期
         * @param {string} value - 要移除的日期字符串，格式为 'YYYY-MM-DD'
         * @return {Array} 移除指定日期后的新数组
         */
        removeDateValue(value) {
            const arr = this.select_date;
            return arr.filter(item => item !== value);
        },
        // 确认选择的日期
        changeCalendarDate() {
            if (this.select_date.length === 0 && this.required) {
                uni.showToast({
                    title: '请选择日期',
                    icon: 'none'
                })
                return;
            }
            const relust = this.sortAndFindMinMaxDate(this.select_date);
            this.$emit('change', relust);
        },
        /**
         * 时对日期数组进行排序并找出开始日期和结束日期
         * @param {Array} dateArray - 日期数组，元素为 'YYYY-MM-DD' 格式的字符串
         * @return {{start_date:string , end_date: string ,dateArray: Array, day_count:number}} 开始时间、结束时间、排序好的时间数组、选择天数 = 数组长度
         */
        sortAndFindMinMaxDate(dateArray = []) {
            if (dateArray.length === 0) {
                this.clearDate();
            } else {
                // 使用 reduce 函数找到最小和最大日期对象
                let {
                    minDateObj,
                    maxDateObj
                } = dateArray.reduce((acc, dateStr) => {
                    // 将日期字符串中的 - 替换为 /
                    let dateObj = new Date(dateStr.replace(/-/g, '/'));
                    if (dateObj < acc.minDateObj) {
                        acc.minDateObj = dateObj;
                    }
                    if (dateObj > acc.maxDateObj) {
                        acc.maxDateObj = dateObj;
                    }
                    return acc;
                }, {
                    minDateObj: new Date(dateArray[0].replace(/-/g, '/')),
                    maxDateObj: new Date(dateArray[0].replace(/-/g, '/'))
                });
                // 将最小和最大日期对象转换为字符串
                this.start_date = this.formatDate(minDateObj);
                this.end_date = this.formatDate(maxDateObj);
                // 对原日期字符串数组进行排序
                this.select_date = dateArray.map(dateStr => new Date(dateStr.replace(/-/g, '/'))).sort((a, b) => a - b).map(dateObj => this.formatDate(dateObj));
            }
			// 返回包含开始日期、结束日期、排序好的日期数组和选择天数的对象
            return {
                start_date: this.start_date,
                end_date: this.end_date,
                dateArray: this.select_date,
                day_count: this.select_date.length
            }
        },
        /**
		 * 日期格式化
		 * @param {Date} date - 要格式化的日期对象
		 * @returns {string} 格式化后的日期字符串，格式为 'YYYY-MM-DD'
		 */
        formatDate(date) {
            const year = date.getFullYear();
            const month = (date.getMonth() + 1).toString();
            const day = date.getDate().toString();
            return `${year}-${month}-${day}`;
        },
		// 清空日期选择信息
        clearDate() {
            this.start_date = '';
            this.end_date = '';
            this.select_date = [];
            this.day_count = 0;
        },
		/**
		 * @param {number|String} weekIndex 每周Index
		 * @param {Array} monthDays 整月日期数组
		 */
		isLastRowShow(weekIndex,monthDays) {
			return weekIndex == 5 && monthDays[5][0] === null;
		}
    },
    watch: {
        IsShow: {
            handler(newVal, oldVal) {
                let s = this.duration * 1000;
                let that = this;
                that.select_date = [];
                if (!newVal) {
                    that.animation = 'dialog__end';
                    setTimeout(() => {
                        that.dialog = false;
                        that.start_date = '';
                        that.end_date = '';
                        // that.calendarData = [];
                        that.day_count = 0;
                    }, s);
                } else {
                    that.animation = 'dialog__start';
                    that.dialog = true;
                    that.select_date = JSON.parse(JSON.stringify(that.SelectDate));
                    if (that.calendarData.length === 0) {
                        setTimeout(() => {
                            that.generateCalendar(that.startDate, that.endDate);
                        }, s);
                    }
                }
            }
        }
    }
}
</script>

<style scoped lang="scss">
	.dialog-container {
		width: 100%;
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		z-index: 9999;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.dialog-container .dialog-mark {
		position: absolute;
		bottom: -10vh;
		// left: 0;
		// right: 0;
		opacity: 0;
		width: 200rpx;
		height: 200rpx;
		background-color: rgba(0, 0, 0, 0.4);
		transform: scale(0);
		transform-origin: center bottom;
		border-radius: 200rpx 200rpx 0 0;
	}

	.dialog-container .dialog-main {
		position: absolute;
		bottom: -110vh;
		left: 0;
		right: 0;
		width: 100%;
		background-color: #FFFFFF;
		border-radius: 40rpx 40rpx 0 0;
		min-height: 400rpx;
		padding: 0rpx 0rpx;

		.dialog-main__header {
			width: 100%;

			.header {
				width: 100%;
				padding: 30rpx 0;
				display: flex;
				justify-content: space-between;
				align-items: center;

				.dialog-main__header-title {
					font-size: 32rpx;
					font-weight: bold;
				}
			}
		}
	}

	.dialog__start {
		pointer-events: all;
		.dialog-mark {
			animation-name: fade_start;
			animation-duration: var(--dialog-duration);
			animation-timing-function: ease-out;
			animation-fill-mode: forwards;
		}

		.dialog-main {
			animation-name: toTop_start;
			animation-duration: var(--dialog-duration);
			animation-fill-mode: forwards;
			animation-delay: calc(var(--dialog-duration) / 2);
			animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
		}
	}

	.dialog__end {
		.dialog-mark {
			background-color: rgba(0, 0, 0, .4);
			animation-name: fade_end;
			animation-duration: var(--dialog-duration);
			animation-timing-function: ease-out;
			animation-fill-mode: forwards;
		}

		.dialog-main {
			bottom: 0;
			animation-name: toTop_end;
			animation-duration: var(--dialog-duration);
			animation-fill-mode: forwards;
			animation-timing-function: ease;
		}
	}

	@keyframes fade_start {
		from {
			transform: scale(0);
			opacity: 0;
			transform-origin: center bottom;
			// background-color: rgba(0, 0, 0, 0);
		}

		to {
			transform-origin: center bottom;
			transform: scale(20);
			opacity: 1;
			// background-color: rgba(0, 0, 0, .4);
		}
	}
	@keyframes toTop_start {
		0% {
			bottom: -110vh;
		}

		25% {
			bottom: 20vh;
		}
		50% {
			bottom: 0;
		}
		75% {
			bottom: 3vh;
		}
		100% {
			bottom: 0;
		}
	}

	@keyframes fade_end {
		from {
			transform-origin: center bottom;
			transform: scale(20);
			opacity: 1;
		}

		to {
			transform: scale(0);
			transform-origin: center bottom;
		}
	}

	@keyframes toTop_end {
		from {
			bottom: 0;
		}

		to {
			bottom: -100vh;
		}
	}
	
	.dialog-box-header {
		padding: 0rpx 30rpx;
		margin-top: 40rpx;
		color: #333;
		font-size: 36rpx;
		font-weight: bold;
		.title {
			.clear-btn {
				margin-left: 20rpx;
				border-radius: 8rpx;
				background-color: #F1A5A5;
				color: #FFFFFF;
				padding: 4rpx 10rpx;
				font-size: 28rpx;
			}
		}
		.close {
			.icon-guanbi {
				color: #BCBCBC;
				font-size: 36rpx;
			}
		}
	}
	
	.dialog-box-main {
		margin-top: 32rpx;
		padding: 0 30rpx;
	
		.weekdays {
			width: 100%;
			display: grid;
			grid-template-columns: repeat(7, 1fr);
			background-color: #f5f5f5;
			border: 8rpx;
			color: #333;
			font-size: 26rpx;
			padding: 10rpx 0;
	
			.weekday {
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	
		.calendar-srcoll-view {
			width: 100%;
			height: 50vh;
			padding-top: 30rpx;
			padding-bottom: 80rpx;
	
			.month-container {
				margin-bottom: 60rpx;
	
				.month-header {
					color: #333;
					font-size: 28rpx;
					margin-bottom: 30rpx;
					font-weight: bold;
				}
	
				.days {
					width: 100%;
					display: flex;
					flex-direction: column;
					row-gap: 30rpx;
	
					.week {
						width: 100%;
						height: 80rpx;
						display: grid;
						grid-template-columns: repeat(7, 1fr);
	
						.day {
							width: 100%;
							height: 100%;
							color: #333;
							font-size: 36rpx;
							font-weight: bold;
							display: flex;
							align-items: center;
							justify-content: center;
	
							text {
								pointer-events: none;
								position: relative;
								z-index: 1;
							}
						}
	
						.before-day {
							color: #999;
						}
	
						.select-date {
							color: #fff;
	
							&:before {
								content: '';
								width: 80rpx;
								height: 80rpx;
								border-radius: 50%;
								background-color: #7EAFF8;
								position: absolute;
							}
						}
	
						.todays {}
					}
				}
			}
		}
	}
	
	.dialog-footer {
		width: 100%;
		border-top: 2rpx solid #dddddd;
		padding: 30rpx 30rpx 0;
		padding-bottom: 20rpx;
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
		background-color: #fff;
		display: flex;
		align-items: center;
		column-gap: 30rpx;
		
		.clear-btn {
			width: 240rpx;
			font-size: 30rpx;
			border-radius: 200rpx;
			border: 2rpx solid #bbb;
			color: #9B9B9B;
			height: 88rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		
		.confirm-btn {
			flex: 1;
			border-radius: 200rpx;
			background-color: #F1A5A5;
			color: #5C342C;
			font-size: 30rpx;
			height: 88rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
</style>