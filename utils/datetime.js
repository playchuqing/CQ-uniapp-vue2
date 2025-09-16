class calendar {
	opt() {
		var objDate = new Date();
		let year = objDate.getFullYear(),
			month = objDate.getMonth() + 1,
			day = objDate.getDate(),
			// 星期几
			nweek = objDate.getDay(),
			hours = objDate.getHours(),
			minutes = objDate.getMinutes(),
			seconds = objDate.getSeconds();
		if (nweek == 0) {
			nweek = 7;
		}
		return {
			'Year': year,
			'month': month,
			'day': day,
			'nweek': nweek,
			'hours': hours,
			'minutes': minutes,
			'seconds': seconds
		}
	}
	// 获取前后10年
	years() {
		let years = [];
		let minYear = this.opt().Year - 10;
		let maxYear = this.opt().Year + 10;
		for (let i = minYear; i <= maxYear; i++) {
			years.push(i);
		}
		return years;
	};
	/**
	 * 当前年份Index
	 * return Number
	 */
	nyear() {
		let that = this;
		let nyearI = 0;
		that.years().forEach((item, index) => {
			if (item == that.opt().Year) {
				nyearI = index;
			}
		})
		return nyearI;
	};
	months() {
		let months = [];
		let minMonth = 1;
		let maxMonth = 12;
		for (let i = minMonth; i <= maxMonth; i++) {
			months.push(i);
		}
		return months;
	};
	nmonth() {
		let that = this;
		let nmonthI = 0;
		that.months().forEach((item, index) => {
			if (item == that.opt().month) {
				nmonthI = index;
			}
		})
		return nmonthI;
	}
	days(Year, Month) {
		let selectMonth = Month || this.opt().month,
			selectYear = Year || this.opt().Year;
		// 一年中12个月每个月的天数
		let monthDaysConfig = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
		// 闰年2月有29天
		if (selectMonth == 2 && selectYear % 4 == 0) {
			monthDaysConfig[1] = 29;
		}
		let minDay = 1;
		let maxDay = monthDaysConfig[selectMonth - 1];
		let days = [];
		for (let i = minDay; i <= maxDay; i++) {
			days.push(i);
		}
		return days;
	};
	nday() {
		let that = this;
		let ndayI = 0;
		that.days().forEach((item, index) => {
			if (item == that.opt().day) {
				ndayI = index;
			}
		});
		return ndayI;
	};
	hours() {
		let hours = [];
		let minHour = 0;
		let maxHour = 23;
		for (let i = minHour; i <= maxHour; i++) {
			if (i <= 9) {
				i = `0${i}`
			}
			hours.push(i);
		}
		return hours;
	};
	nhours() {
		let that = this;
		let nhoursI = 0;
		that.hours().forEach((item, index) => {
			if (item == that.opt().hours) {
				nhoursI = index;
			}
		})
		return nhoursI;
	};
	minutes() {
		let mins = [];
		let minMin = 0;
		let maxMin = 59;
		for (let i = minMin; i <= maxMin; i++) {
			if (i <= 9) {
				i = `0${i}`
			}
			mins.push(i);
		}
		return mins;
	};
	nminutes() {
		let that = this;
		let nminutesI = 0;
		that.minutes().forEach((item, index) => {
			if (item == that.opt().minutes) {
				nminutesI = index
			}
		});
		return nminutesI;
	};
	seconds() {
		let seconds = [];
		let minSecond = 0;
		let maxSecond = 59;

		for (let i = minSecond; i <= maxSecond; i++) {
			seconds.push(i);
		}

		return seconds;
	}
}
export default calendar.prototype