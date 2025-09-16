<template>
	<!-- 搜索框外层容器：支持直接传递样式数组 -->
	<view class="_w-max _pad-x-15 _pad-y-15" :style="[containerStyle]">
		<!-- 搜索框主体：支持直接传递样式数组 -->
		<view class="_w-max _border-capsule _h-40 _flex-row-mid _pad-x-20" :style="[inputContainerStyle]">
			<!-- 搜索图标：支持直接传递样式数组 -->
			<view :class="iconClass || 'iconfont-bank iconbank-sousuoxiao'" :style="[iconStyle]"></view>

			<!-- 输入框：双向绑定父组件值，支持直接传递样式数组 -->
			<input class="_flex-1 _h-max _pad-left-5 _font-12" type="text" v-model="currentValue"
				:placeholder="placeholder || '请输入合同编号/客户编号/名称搜索'" :placeholder-class="placeholderClass || '_grey-99'"
				:style="[inputStyle]" @input="handleInput" @confirm="handleSearch" />

			<!-- 搜索按钮：支持直接传递样式数组 -->
			<view class="_font-14 _pad-left-10 _cursor-pointer" :class="{ 'search-btn-disabled': !currentValue.trim() }"
				:style="[btnStyle]" @click="handleSearch">
				<text v-if="!iconSearchBtn">{{ btnText || '搜索' }}</text>
				<text v-else class="iconfont icon-sousuo"></text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'SearchInput',
		props: {
			// 输入值：支持父组件v-model双向绑定
			value: {
				type: String,
				default: ''
			},
			iconSearchBtn:{
				type: Boolean,
				default:true
			},
			// 占位符文本
			placeholder: {
				type: String,
				default: ''
			},
			// 占位符样式类
			placeholderClass: {
				type: String,
				default: ''
			},
			// 图标类名
			iconClass: {
				type: String,
				default: ''
			},
			// 搜索按钮文本
			btnText: {
				type: String,
				default: ''
			},
			// 外层容器样式（支持数组形式）
			containerStyle: {
				type: [Object],
				default: () => ({
					backgroundColor: '#ffffff'
				})
			},
			// 输入框容器样式（支持数组形式）
			inputContainerStyle: {
				type: [Object],
				default: () => ({
					backgroundColor: '#f5f5f5'
				})
			},
			// 图标样式（支持数组形式）
			iconStyle: {
				type: [Object],
				default: () => ({
					color: '#999999',
					fontSize: '16px'
				})
			},
			// 输入框样式（支持数组形式）
			inputStyle: {
				type: [Object],
				default: () => ({
					color: '#333333'
				})
			},
			// 按钮样式（支持数组形式）
			btnStyle: {
				type: [Object],
				default: () => ({
					color: '#3D8B51'
				})
			}
		},
		data() {
			return {
				currentValue: this.value
			}
		},
		mounted() {
			console.log(this.containerStyle)
		},
		watch: {
			value(newVal) {
				this.currentValue = newVal;
			},
			currentValue(newVal) {
				this.$emit('input', newVal);
			}
		},
		methods: {
			handleInput(e) {
				this.currentValue = e.detail.value;
			},
			handleSearch() {
				const searchValue = this.currentValue.trim();
				this.$emit('search', searchValue);
			}
		}
	}
</script>

<style scoped lang="scss">
	// 搜索按钮禁用状态
	.search-btn-disabled {
		color: #cccccc !important;
		cursor: not-allowed;
	}
</style>