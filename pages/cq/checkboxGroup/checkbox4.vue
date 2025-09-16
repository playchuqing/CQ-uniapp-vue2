<template>
	<view class="checkbox-page">
		<!-- 复选框列表：添加判断，确保manager已初始化 -->
		<view class="checkbox-container" v-if="checkboxManager">
			<checkbox-group class="checkbox-group" @change="handleCheckboxChange">
				<label class="checkbox-item" v-for="(item, index) in checkboxManager.getData()" :key="index">
					<checkbox 
						:value="item.value" 
						:checked="item.is_check" 
					/>
					<text class="checkbox-label">{{ item.value }}</text>
				</label>
			</checkbox-group>
		</view>

		<!-- 操作按钮区：同样添加判断 -->
		<view class="action-btn-group" v-if="checkboxManager">
			<button class="action-btn" @click="toggleAllCheck">
				{{ checkboxManager.isAllChecked() ? '取消全选' : '全选' }}
			</button>
			<button 
				class="action-btn action-btn--inverse" 
				@click="handleInverseCheck"
				:disabled="checkboxManager.getCheckedItems().length === 0"
			>
				反选
			</button>
		</view>

		<!-- 选中结果展示：添加判断 -->
		<view class="selected-result" v-if="checkboxManager && checkboxManager.getCheckedItems().length > 0">
			<text class="result-label">已选中：</text>
			<text class="result-content">
				{{ checkboxManager.getCheckedItems().map(item => item.value).join('、') }}
			</text>
		</view>
	</view>
</template>

<script>
	import { CheckboxManager } from '@/utils/CheckboxManager';
	
	export default {
		data() {
			return {
				list: ['选项一', '选项二', '选项三', '选项四', '选项五', '选项六'],
				defaultSelected: ['选项一', '选项五'],
				// 方案1：初始化为null（需配合v-if判断）
				checkboxManager: null
				
				// 方案2：初始化一个空实例（避免v-if判断，推荐）
				// checkboxManager: new CheckboxManager([], {})
			}
		},
		// 优先在created中初始化（比onLoad更早执行）
		created() {
			this.initCheckboxManager();
		},
		onLoad() {
			
		},
		methods: {
			// 单独提取初始化方法，确保逻辑清晰
			initCheckboxManager() {
				this.checkboxManager = new CheckboxManager(this.list, {
					defaultSelected: this.defaultSelected,
					valueGetter: (index, item) => item.value
				});
			},
			
			handleCheckboxChange(e) {
				// 额外添加安全判断，避免意外报错
				if (this.checkboxManager) {
					this.checkboxManager.updateSelected(e.detail.value);
				}
			},
			
			toggleAllCheck() {
				if (this.checkboxManager) {
					this.checkboxManager.toggleAll();
				}
			},
			
			handleInverseCheck() {
				if (this.checkboxManager) {
					this.checkboxManager.inverse();
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	/* 样式保持不变 */
	.checkbox-page {
		padding: 30rpx;
		box-sizing: border-box;
	}
	.checkbox-container { margin-bottom: 80rpx; }
	.checkbox-group { display: flex; flex-direction: column; gap: 24rpx; }
	.checkbox-item { 
		display: flex; align-items: center; gap: 16rpx;
		padding: 16rpx; background: #f5f5f5; border-radius: 12rpx;
	}
	.action-btn-group { 
		display: flex; gap: 30rpx;
		position: fixed; bottom: 30rpx; left: 30rpx; right: 30rpx;
	}
	.action-btn { 
		flex: 1; padding: 20rpx 0;
		background: #6a538c; color: #fff; border: none; border-radius: 12rpx;
	}
	.action-btn--inverse { background: #d0c1ee; }
	.action-btn[disabled] { background: #999 !important; opacity: 0.7; }
	.selected-result { 
		margin-top: 24rpx; padding: 16rpx;
		background: #f0f7ff; border-radius: 12rpx;
	}
</style>
