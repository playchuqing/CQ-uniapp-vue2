<template>
	<view class="_w-max">
		<checkbox-group class="checkbox-group _w-max _pad-15 _white-bg" name="optsList">
			<label class="_mar-right-15" v-for="(opt,optIndex) in options" :key="opt.key">
				<checkbox :value="opt.key" /><text>{{opt.label}}</text>
			</label>
		</checkbox-group>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				options:[
					{
						key:'hsr',
						label: '红烧肉'
					},
					{
						key:'hqnp',
						label: '厚切牛排'
					},
					{
						key:'szb',
						label: '手抓饼'
					},
					{
						key:'jbgz',
						label: '煎饼果子'
					},
					{
						key:'xjdf',
						label: '香煎豆腐'
					}
				],
				all_check:false,
				selectedItems:[]
				
			}
		},
		onLoad() {
			
		},
		onShow() {
			
		},
		onReachBottom() {
			
		},
		methods: {
			// 处理全选
			handleAllSelect() {
				
			},
			// 取消全选
			// 反选
		}
	}
</script>

<style scoped lang="scss">
	
</style>