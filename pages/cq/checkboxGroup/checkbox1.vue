<template>
	<view class="container">
		<view class="checkbox-container">
			<checkbox-group class="checkbox-group" @change="handleCheckboxChange">
				<label class="checkbox-item" v-for="(item,index) in data" :key="index">
					<checkbox :value="index" :checked="item.is_check" /><text>{{item.name}}</text>
				</label>
			</checkbox-group>
		</view>
		<view class="action">
			<!-- 合并全选/取消全选按钮 -->
			<button class="btn" @click="toggleAllCheck()">
				{{ all_check ? '取消全选' : '全选' }}
			</button>
			<button class="btn" @click="inverseCheck()" :disabled="check_order.length<1">反选</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				data:[
					{ name: '红烧肉', is_check: false },
					{ name: '厚切牛排', is_check: false },
					{ name: '手抓饼', is_check: false },
					{ name: '煎饼果子', is_check: false },
					{ name: '香煎豆腐', is_check: false }
				],
				all_check: false,
				check_order: []
			}
		},
		methods: {
			// 处理复选框变化
			handleCheckboxChange(e) {
				const selectedIndices = e.detail.value;
				this.updateCheckStates(selectedIndices);
				this.updateCheckOrder();
				this.updateAllCheckStatus();
				this.updateNavigationTitle();
			},
			
			// 更新选中状态
			updateCheckStates(selectedIndices) {
				this.data.forEach((item, index) => {
					item.is_check = selectedIndices.includes(String(index));
				});
			},
			
			// 更新选中列表
			updateCheckOrder() {
				this.check_order = this.data
					.filter(item => item.is_check)
					.map(item => ({ name: item }));
			},
			
			// 更新全选状态
			updateAllCheckStatus() {
				const checkedCount = this.data.filter(item => item.is_check).length;
				this.all_check = checkedCount === this.data.length;
			},
			
			// 更新导航栏标题
			updateNavigationTitle() {
				const checkedItems = this.data.filter(item => item.is_check);
				
				if (checkedItems.length === this.data.length) {
					uni.setNavigationBarTitle({ title: '全都要' });
					uni.showToast({ title: '小孩子才做选择' });
				} else if (checkedItems.length === 0) {
					uni.setNavigationBarTitle({ title: '请选择食物' });
				} else {
					const title = checkedItems.map(item => item.name).join('、');
					uni.setNavigationBarTitle({ title });
				}
			},
			
			// 显示提示信息
			showToast(message, icon = 'none') {
				uni.showToast({ title: message, icon });
			},
			
			// 合并全选/取消全选功能
			toggleAllCheck() {
				this.all_check = !this.all_check;
				this.setAllCheckStates(this.all_check);
				this.updateCheckOrder();
				this.updateNavigationTitle();
				this.showToast(this.all_check ? '小孩子才做选择' : '已取消全选');
			},
			
			// 设置所有选项的选中状态
			setAllCheckStates(isChecked) {
				this.data.forEach(item => {
					item.is_check = isChecked;
				});
			},
			
			// 反选功能
			inverseCheck() {
				this.toggleEachCheckState();
				this.updateCheckOrder();
				this.updateAllCheckStatus();
				this.updateNavigationTitle();
				this.showToast('已反选');
			},
			
			// 切换每个选项的选中状态（反选）
			toggleEachCheckState() {
				this.data.forEach(item => {
					item.is_check = !item.is_check;
				});
			}
		}
	}
</script>



<style scoped>
	.container {
		width: 100%;
		padding: 30rpx;
	}
	.checkbox-container {
		width: 100%;
	}
	.checkbox-group {
		width: 100%;
		display: flex;
		flex-direction: column;
	}
	.checkbox-item {
		border-bottom: 2rpx solid #d0c1ee;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16rpx 0rpx;
	}
	.checkbox-item:last-child {
		border-bottom: none;
	}
	.action {
		width: 100%;
		left: 0;
		right: 0;
		padding: 0rpx 30rpx;
		display: flex;
		column-gap: 60rpx;
		justify-content: center;
		align-items: center;
		position: fixed;
		bottom: calc(30rpx + env(safe-area-inset-bottom));
		bottom: calc(30rpx + constant(safe-area-inset-bottom));
	}
	.action .btn {
		flex: 1;
		padding: 0rpx 0rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.action .btn:nth-child(1) {
		background-color: #d0c1ee;
		color: #ffffff;
	}
	.action .btn:nth-child(2) {
		background-color: #6a538c;
		color: #fff;
	}
	button[disabled] {
		background-color: #999 !important;
	}
</style>
