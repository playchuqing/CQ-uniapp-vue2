<template>
	<view class="container">
		<view class="checkbox-container"  v-if="checkboxManager">
			<checkbox-group class="checkbox-group" @change="handleCheckboxChange">
				<label class="checkbox-item" v-for="(item,index) in checkboxManager.getData()" :key="index">
					<checkbox :value="item.name" :checked="item.is_check" />
					<text>{{item.name}}</text>
				</label>
			</checkbox-group>
		</view>
		<view class="action">
			<button class="btn" @click="toggleAllCheck">
				{{ checkboxManager.isAllChecked() ? '取消全选' : '全选' }}({{selectActive.length}})
			</button>
			<button class="btn" @click="inverseCheck" :disabled="selectActive.length<1">
				反选
			</button>
		</view>
	</view>
</template>

<script>
	import { CheckboxManager } from '@/utils/CheckboxManager';
	
	export default {
		data() {
			return {
				data:[
					{ name: '红烧肉'},
					{ name: '厚切牛排'},
					{ name: '手抓饼'},
					{ name: '煎饼果子' },
					{ name: '香煎豆腐' }
				],// 原数据
				defaultSelected:['红烧肉','煎饼果子'],
				checkboxManager:null, //管理器示例
				selectActive:[]
			}
		},
		created() {
			this.initCheckboxManger();
		},
		onLoad() {
	
		},
		methods: {
			initCheckboxManger() {
				this.checkboxManager = new CheckboxManager(this.data,{
					checkProp:'is_check',
					defaultSelected:['红烧肉','煎饼果子'],
					valueGetter:((i,item)=> item.name)
				});
				this.selectActive = this.checkboxManager.getCheckedItems().map(item => item.name)
			},
			handleCheckboxChange(e) {
				this.checkboxManager.updateSelected(e.detail.value);
				const checkedItems = this.checkboxManager.getCheckedItems();
				this.selectActive = checkedItems.map(item => item.name);
				console.log('选择选项：',this.selectActive)
			},
			// 全选/取消全选
			toggleAllCheck() {
				this.checkboxManager.toggleAll();
				this.selectActive = this.checkboxManager.getCheckedItems().map(item => item.name);
			},
			// 反选
			inverseCheck() {
				this.checkboxManager.inverse();
				this.selectActive = this.checkboxManager.getCheckedItems().map(item => item.name);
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
