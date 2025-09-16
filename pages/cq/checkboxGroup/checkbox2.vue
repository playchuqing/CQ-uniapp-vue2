<template>
	<view class="container">
		<view class="list-container">
			<checkbox-group class="checkbox-group" @change="handleCheckboxChange">
				<label class="checkbox-item" v-for="(item, index) in checkboxManager.getData()" :key="item.id">
					<view class="ordersn" @click.stop="copyInfo(item.ordersn)">
						{{ item.ordersn }}
						<view class="iconfont5 icon5-iccopy"></view>
					</view>
					<checkbox :value="item.id.toString()" :checked="item.is_check" />
				</label>
			</checkbox-group>
		</view>
		<view class="footer-container">
			<view class="footer" :style="{height: footerHeight + 20 + 'px'}"></view>
			<view class="footer-fixed safe-area-inset-bottom" id="footer">
				<view class="all-check">
					<label class="check-label"
						:class="{'check-label-select': checkboxManager.getCheckedItems().length >= 1 && !allCheckStatus}" 
						@click="toggleAllCheck">
						<checkbox :checked="allCheckStatus" />
						<text>全选（{{ checkboxManager.getCheckedItems().length || 0 }}）</text>
					</label>
				</view>
				<view class="add-btn" @click="submit">添加勾选</view>
			</view>
		</view>
	</view>
</template>

<script>
import { CheckboxManager } from '@/utils/CheckboxManager';

export default {
	data() {
		return {
			originalData: [
				{ id: 1, ordersn: '10001', name: '红烧肉' },
				{ id: 2, ordersn: '10002', name: '厚切牛排' },
				{ id: 3, ordersn: '10003', name: '手抓饼' },
				{ id: 4, ordersn: '10004', name: '煎饼果子' },
				{ id: 5, ordersn: '10005', name: '香煎豆腐' }
			],
			checkboxManager: null,
			footerHeight: 0,
			// 1. 关键修复：确保默认选中值的类型与valueGetter返回值一致（都为字符串）
			defaultSelectedIds: ['2', '4'] // 这里用字符串形式的id，与item.id.toString()匹配
		};
	},
	computed: {
		allCheckStatus() {
			return this.checkboxManager?.isAllChecked() || false;
		}
	},
	created() {
		// 2. 初始化管理器时明确配置valueGetter
		this.checkboxManager = new CheckboxManager(
			this.originalData, 
			{ 
				defaultSelected: this.defaultSelectedIds,
				// 明确返回字符串类型的id，与defaultSelectedIds匹配
				valueGetter: (index, item) => item.id.toString(),
				checkProp: 'is_check' // 显式指定选中属性名（可选，确保一致性）
			}
		);

		// 验证默认选中是否生效（调试用）
		console.log('默认选中项:', this.checkboxManager.getCheckedItems());

		
	},
	onLoad() {
		this.$nextTick(() => {
				uni.createSelectorQuery().select('#footer').boundingClientRect(data => {
					this.footerHeight = data.height;
				}).exec();
		})
	},
	methods: {
		copyInfo(val) {
			uni.setClipboardData({
				data: val,
				success: () => {
					uni.showToast({ title: '复制成功', icon: 'none' });
				}
			});
		},

		handleCheckboxChange(e) {
			// e.detail.value是字符串数组（如["2","4"]），与配置一致
			this.checkboxManager.updateSelected(e.detail.value);
		},

		toggleAllCheck() {
			this.checkboxManager.toggleAll();
			uni.showToast({
				title: this.allCheckStatus ? '已全部选择' : '取消全选',
				icon: this.allCheckStatus ? 'success' : 'error'
			});
		},

		submit() {
			const checkedItems = this.checkboxManager.getCheckedItems();
			const checkedIds = checkedItems.map(item => item.id);
			console.log('选中项:', checkedItems);
			console.log('选中的id数组:', checkedIds);
		}
	}
};
</script>

<style scoped>
/* 样式保持不变 */
.container { min-height: 100vh; }
.list-container { padding: 20rpx; }
.checkbox-group { display: flex; flex-direction: column; gap: 16rpx; }
.checkbox-item { 
	display: flex; justify-content: space-between; align-items: center;
	padding: 20rpx; background: #fff; border-radius: 8rpx;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
}
.ordersn { display: flex; align-items: center; gap: 10rpx; font-size: 28rpx; }
.iconfont5 { font-size: 24rpx; color: #999; }
.footer-container { position: relative; }
.footer { opacity: 0; }
.footer-fixed { 
	position: fixed; bottom: 0; left: 0; right: 0;
	display: flex; justify-content: space-between; align-items: center;
	padding: 20rpx 30rpx; background: #fff; border-top: 1rpx solid #eee;
}
.all-check .check-label { display: flex; align-items: center; gap: 10rpx; }
.check-label-select { color: #6a538c; }
.add-btn { 
	padding: 15rpx 40rpx; background: #6a538c; color: #fff;
	border-radius: 30rpx; font-size: 28rpx;
}
</style>
