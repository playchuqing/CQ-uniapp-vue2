<template>
	<view class="">
		<input type="text" placeholder="请输入搜索内容" v-model="keyword" @input="handleInput" @confirm="handleSearch" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				keyword: '',
				searchTimer: null,
				debounceTime: 500 // 防抖时间（毫秒）
			}
		},
		onLoad() {

		},
		onShow() {

		},
		onReachBottom() {

		},
		methods: {
			// 处理输入事件（防抖）
			handleInput(e) {
				this.keyword = e.detail.value;

				// 清除之前的定时器
				if (this.searchTimer) {
					clearTimeout(this.searchTimer);
				}

				// 设置新的定时器
				if (this.keyword.trim()) {
					this.searchTimer = setTimeout(() => {
						this.doSearch(this.keyword);
						this.searchTimer = null;
					}, this.debounceTime);
				} else {
					this.searchResults = [];
				}
			},
			// 执行搜索
			doSearch(keyword) {
				console.log('执行搜索:', keyword);
			},
		}
	}
</script>

<style lang="scss">
	
</style>