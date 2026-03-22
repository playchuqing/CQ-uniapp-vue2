<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
			// 获取当前日期
			const currentDate = new Date().toISOString().split('T')[0];
			// 从本地存储获取上一次展示开屏广告日期
			const lastViewDate = uni.getStorageSync('lastSplashViewDate');
			if(lastViewDate !== currentDate) {
				console.log('获取开屏公告信息-打开开屏广告');
				// 打开开屏公告后处理
				// 更新上次展示日期为当前日期
				uni.setStorageSync('lastSplashViewDate', currentDate);
			}else {
				console.log('不处理')
			}
			uni.loadFontFace({
			 family: 'iconfont', // 字体名称
			 global:true,
			 source: 'url("https://mxx-onsite.uxphp.net/front/iconfont.ttf")', // 字体文件的 URL
			 success(res) {
			   console.log(res.status); // 加载成功的回调
			 },
			 fail(res) {
			   console.log(res.status); // 加载失败的回调
			 },
			 complete(res) {
			   console.log(res.status); // 加载完成的回调
			 }
			});
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	@import 'static/iconfont/iconfont.css';
	@import 'static/css/base.css';
	@import 'static/css/guildford.css';
	@import 'static/css/style.scss';
	@import 'static/css/mySass/app.wxss';
	/* @import 'static/iconfont2/iconfont.css'; */
	@import 'static/iconfont_cq/iconfont.css';
	/*每个页面公共css */
	page {
		background: #f5f5f5;
	}
	view,
	button,
	image,
	input{
		box-sizing: border-box;
	}
</style>
