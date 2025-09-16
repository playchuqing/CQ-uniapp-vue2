<template>
	<view class="_w-max _pad-x-15 _pad-top-15 safe-area-bottom">
		<!-- 列表项循环 -->
		<view 
			v-for="(item, index) in list" 
			:key="index" 
			class="_w-max _border-radius-10 _white-bg _pad-y-15 _pad-left-15 _pad-right-10 _flex-row-mid _mar-bot-10"
			@click="goShopDetail"
		>
			<image 
				class="_w-45 _h-45 _border-capsule" 
				:src="item.shop_thumb" 
				mode="aspectFill"
			></image>
			<view class="_mar-left-10 _w-220">
				<view class="_font-14">{{ item.shop_name }}</view>
				<view class="_mar-top-5 _flex-row-mid _font-12 _grey-99">
					<image 
						class="_flex-no-shrink" 
						style="width: 28rpx;height: 28rpx;" 
						src="/pages/merch/static/images/dizhi.png" 
						mode=""
					></image>
					<text class="_line-1">{{ item.address }} {{ item.detail }}</text>
				</view>
			</view>
			<view class="iconfont icon-jiantou _grey-99" style="margin-left: auto;font-size: 22rpx;"></view>
		</view>

		<!-- 加载状态/无更多数据提示 -->
		<view 
			v-if="loading && list.length > 0" 
			class="_w-max _h-50 _text-center _flex-row-center-mid"
		>
			加载中...
		</view>
		<view 
			v-if="!hasMore && list.length > 0" 
			class="_w-max _h-50 _text-center _flex-row-center-mid _grey-99"
		>
			没有更多数据了
		</view>

		<!-- 空列表提示 -->
		<emptyTips v-if="list.length < 1 && !loading"></emptyTips>
	</view>
</template>

<script>
	import fetchData from '@/utils/fetchData';
	import emptyTips from "@/components/empty.vue"
	export default {
		components:{
			emptyTips
		},
		data() {
			return {
				list: [], // 列表数据
				form: {
					page: 1, // 当前页码
					limit: 20 // 每页条数
				},
				loading: false, // 是否正在加载
				totalCount: 0, // 总数据量
				hasMore: true ,// 是否还有更多数据
				coupon_id:0,//优惠券id
			}
		},
		onLoad(opts) {
			// 页面加载时获取第一页数据
			this.getList();
		},
		onReachBottom() {
			// 滚动到底部时加载更多（如果有更多数据且不在加载中）
			if (this.hasMore && !this.loading) {
				this.form.page += 1; // 页码+1
				this.getList(); // 加载下一页
			}
		},
		methods: {
			getList() {
				// 避免重复请求
				if (this.loading) return;
				
				this.loading = true; // 开始加载
				
				// 调用工具函数获取分页数据，使用.then().catch()处理
				fetchData({
					page: this.form.page,
					limit: this.form.limit,
					// 自定义列表项模板（与data中定义的结构对应）
					itemTemplate: (id) => ({
						shop_name: `发荣食品（湖北）有限公司 ${id}`, // 带ID区分不同项
						shop_thumb: `https://picsum.photos/50/50?random=${id}`, // 不同ID对应不同图片
						address: '湖北省武汉市汉阳区',
						detail: `人民大道${id}-1号` // 动态生成地址细节
					}),
					totalCount: 100, // 模拟总共有15条数据（可自定义）
					delay: 800 // 模拟网络延迟800ms
				})
				.then(result => {
					// 处理返回结果
					if (this.form.page === 1) {
						// 第一页直接覆盖数据
						this.list = result.list;
					} else {
						// 非第一页追加数据
						this.list = [...this.list, ...result.list];
					}
					
					// 更新总条数和是否有更多数据
					this.totalCount = result.totalCount;
					this.hasMore = this.list.length < this.totalCount;
					this.loading = false;
				})
				.catch(error => {
					// 错误处理（如页码错误提示）
					console.error('请求失败：', error.message);
					// 若页码错误，重置页码
					if (error.message.includes('页码必须是大于等于1的数字')) {
						this.form.page = 1;
					}
					this.loading = false;
				})
			},
			// 跳转门店详情
			goShopDetail() {
				uni.navigateTo({
					url: '/pages/merch/detail'
				})
			}
		}
	}
</script>

<style scoped lang="scss">

</style>
