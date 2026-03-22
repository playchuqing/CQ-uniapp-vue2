export default {
	copy: function(val) {
		uni.setClipboardData({
			data: val,
			success: function() {
				uni.showToast({
					title: '复制成功',
					icon: 'none'
				});
			}
		});
	},
	/**
	 * 防抖
	 *
	 * @param { Function } fn 要执行的方法
	 * @param { Number } wait  防抖多少毫秒
	 *
	 * 在 vue 中使用（注意：不能使用箭头函数，否则this指向不对，并且不能再次封装如：
	 * move(){  // 错误调用方式
	 *   debounce(function () {
	 *   console.log(this.title);
	 * }, 1000)}）;
	 * 应该直接使用：// 正确调用方式
	 * move: debounce(function () {
	 *   console.log(this.title);
	 * }, 1000)
	 */
	debounce: function(fn, wait) {
		let timer = false;
		return function() {
			clearTimeout(timer);
			timer && clearTimeout(timer);
			timer = setTimeout(() => {
				timer = false;
				fn.apply(this, arguments); // 把参数传进去
			}, wait);
		};
	},
	/**
	 * 拨打电话
	 * @param {String} phoneNumber 要拨打的电话号码
	 * @param {Object} options 额外配置选项
	 * @param {Boolean} options.showModal 是否显示确认对话框
	 * @param {String} options.confirmText 确认按钮文字
	 * @param {String} options.cancelText 取消按钮文字
	 * @param {Function} options.success 成功回调
	 * @param {Function} options.fail 失败回调
	 * @param {Function} options.complete 完成回调
	 */
	makePhoneCall: function(phoneNumber, options = {}) {
		const {
			showModal = true,
				confirmText = '拨打电话',
				cancelText = '取消',
				success = () => {},
				fail = () => {},
				complete = () => {}
		} = options;

		// 验证电话号码格式
		// if (!phoneNumber || !/^1[3-9]\d{9}$/.test(phoneNumber)) {
		// 	uni.showToast({
		// 		title: '请输入正确的手机号码',
		// 		icon: 'none'
		// 	});
		// 	fail(new Error('Invalid phone number'));
		// 	complete();
		// 	return;
		// }

		const callPhone = () => {
			uni.makePhoneCall({
				phoneNumber,
				success: (res) => {
					uni.showToast({
						title: '正在拨打电话',
						icon: 'none'
					});
					success(res);
				},
				fail: (err) => {
					uni.showToast({
						title: '拨打电话失败',
						icon: 'none'
					});
					fail(err);
				},
				complete
			});
		};

		if (showModal) {
			uni.showModal({
				title: '拨打电话',
				content: `是否拨打 ${phoneNumber}`,
				confirmText,
				cancelText,
				success: (res) => {
					if (res.confirm) {
						callPhone();
					} else {
						fail(new Error('User canceled'));
						complete();
					}
				},
				fail,
				complete
			});
		} else {
			callPhone();
		}
	},
	// 1. 防抖工具函数（核心：过滤高频点击）
	    debounce(func, delay = 300) {
	      let timer = null;
	      return (...args) => {
	        clearTimeout(timer); // 每次点击都清除上一个定时器
	        timer = setTimeout(() => {
	          func.apply(this, args); // 只执行最后一次点击的回调
	        }, delay);
	      };
	    }
}