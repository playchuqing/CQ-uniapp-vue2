<template>
	<page-meta :page-style="pageOverflow"></page-meta>
	<view class="_w-max safe-area-bottom">
		<view class="nav-container">
			<view class="nav-li" :class="{'nav-li__active': navIndex === index}" v-for="(nav, index) in navs"
				:key="index" @click="switchNav(index)">
				<view class="name">{{ nav.name }}</view>
			</view>
		</view>
		<view class="_pad-x-15 _mar-top-15">
			<view class="_w-max _border-radius-10 _over-hid coupon-card _mar-bottom-15"
				v-for="(item,index) in coupon_list" :key="item.id" @click="couponDetail(item.id)">
				<view class="_w-max coupon-main _pos-rel">
					<view class="_w-mar _mar-top-10 _flex-row-mid">
						<view class="coupon-money">
							<image class="_w-50 _h-50 _border-radius-10" :src="'https://picsum.photos/50/50?random=1'"
								mode="aspectFill" v-if="item.type_name == '商品券'"></image>
							<text class="_font-11" v-else>
								¥
								<text class="_font-22 _b">{{ item.amount }}</text>
							</text>
						</view>
						<view class="_flex-1 _mar-left-5">
							<view class="_font-16">
								{{ item.title }}
							</view>
							<view class="_font-11 _grey-99 _mar-top-5">
								有效期至：{{ formatDate(item.expire_time) }}
							</view>
							<view class="_font-11 _grey-99 _mar-top-5" v-if="navIndex === 1">
								生效时间：{{ formatDate(item.start_time) }}
							</view>
						</view>
						<view class="iconfont-yly icon-erweima" style="font-size: 80rpx;"></view>
					</view>
					<view class="_pos-abs _left _top _font-11 _h-20 _flex-row-center-mid _pad-x-10"
						:style="{background:'#FBC774', borderRadius: '10rpx 0 10rpx 0'}">
						{{ item.type_name }}
					</view>
				</view>
				<view class="_w-max coupon-use-rules" @click="showMoreText(index)">
					<view class="_w-max _flex-row">
						<text class="rules-text"
							style="overflow: hidden;text-overflow: ellipsis;white-space: nowrap;flex: 1;width: 0;">
							使用规则：{{ item.rule_text }}
						</text>
					</view>
					<view class="_flex-row-mid" style="column-gap: 20rpx;">
						<button class="btn-style1" @click.stop="showTransferPopup(item)">
							转赠
						</button>
						<button class="btn-style2" :class="{'btn-disabled':navIndex === 1}" :disabled="navIndex === 1"
							@click.stop="couponDetail(item.id)">
							去使用
						</button>
					</view>
				</view>
			</view>

			<!-- 加载状态 -->
			<view class="loading-state" v-if="loading">

				<view class="loading-wrapper">
					<view class="loading-spinner">
						<view class="spinner-dot" v-for="(_, index) in 3" :key="index"
							:style="{ animationDelay: index * 0.2 + 's' }"></view>
					</view>
					<text class="loading-text">加载更多优惠券</text>
				</view>
			</view>

			<!-- 没有更多数据 -->
			<view class="no-more" v-if="!loading && page >= pageCount && coupon_list.length > 0">
				<text>没有更多数据了</text>
			</view>

			<!-- 空状态 -->
			<view class="empty-state" v-if="coupon_list.length === 0 && !loading">
				<text>暂无数据</text>
			</view>
		</view>
		<view class="_w-max">
			<view class="_w-max" :style="{height:componentHeight+30+'px'}"></view>
			<view class="_w-max _pos-fixed _bottom _left safe-area-bottom _white-bg _z-index-8" id="qrcode-add-footer"
				ref="qrcode-add-footer">
				<view class="_pad-top-15 _pad-x-15 _pad-bottom-10">
					<view class="_w-max _border-capsule theme-color _flex-row-center-mid _font-15 theme-border"
						style="height: 88rpx;" @click="useList">
						使用记录
					</view>
				</view>
			</view>
		</view>
		<TransferPopup :show="isTransferPopupShow" :transferInfo="transferInfo" @transferConfirm="transferConfirm"
			@transferSubmit="transferSubmit" @cancel="cancelTransfer" />
	</view>
</template>

<script>
	import TransferPopup from './components/TransferPopup.vue';
	import fetchData from '@/utils/fetchData'; // 导入之前的模拟请求方法

	// 优惠券类型映射
	const COUPON_TYPE_MAP = {
		1: {
			name: '代金券',
			type: 1
		},
		2: {
			name: '折扣券',
			type: 2
		},
		3: {
			name: '商品券',
			type: 3
		}
	};

	export default {
		components: {
			TransferPopup
		},
		data() {
			return {
				componentHeight: 0,
				navIndex: 0,
				navs: [{
						name: '待使用',
					},
					{
						name: '待生效',
					}
				],
				coupon_list: [],
				transferInfo: {},
				isTransferPopupShow: false, // 弹窗状态

				// 分页相关数据
				page: 1,
				limit: 10,
				totalCount: 0,
				pageCount: 0,
				loading: false,
				transferPhone: '',
				transferItem: null,
			}
		},
		onLoad() {
			setTimeout(() => {
				this.$nextTick(() => {
					this.getComponentHeight();
				});
			});
		},
		onShow() {
			this.resetAndLoadData();
		},
		computed: {
			pageOverflow: function() {
				if (this.isTransferPopupShow) {
					return 'overflow:hidden'
				} else {
					return 'overflow:visible'
				}
			}
		},
		onReachBottom() {
			this.loadMore();
		},
		methods: {
			getComponentHeight: function() {
				const query = uni.createSelectorQuery().in(this);
				query.select('#qrcode-add-footer').boundingClientRect(rect => {
					if (rect) {
						this.componentHeight = rect.height;
						this.$emit('heightChanged', rect.height);
					}
				}).exec();
			},

			// 导航切换方法
			switchNav(index) {
				if (this.navIndex === index) return;

				this.navIndex = index;
				console.log(`切换到 ${this.navs[index].name}，索引：${index}`);

				// 切换导航时重置数据并重新加载
				this.resetAndLoadData();
			},

			// 重置并加载数据
			resetAndLoadData() {
				this.page = 1;
				this.coupon_list = [];
				this.loadData();
			},

			// 获取优惠券列表
			getCouponList() {
				this.loadData();
			},

			// 加载数据
			loadData() {
				this.loading = true;

				// 自定义优惠券数据模板
				const itemTemplate = (id) => {
					// 根据导航索引生成不同类型的优惠券
					const isActive = this.navIndex === 0;

					// 随机生成优惠券类型
					const type = Math.floor(Math.random() * 3) + 1;
					const typeInfo = COUPON_TYPE_MAP[type];

					// 生成随机金额
					const amount = (Math.floor(Math.random() * 100) + 1).toFixed(2);

					// 生成随机标题
					const titles = [
						'配送优惠券', '满减优惠券', '限时折扣券', '新用户专享券',
						'会员优惠券', '节日优惠券', '生日优惠券', '周年庆优惠券'
					];
					const title = titles[Math.floor(Math.random() * titles.length)];

					// 生成随机规则
					const rules = [
						'满30可用，不可叠加其他优惠券',
						'满50可用，全场通用',
						'满100可用，指定商品使用',
						'无门槛使用，有效期7天',
						'满200减50，限时活动'
					];
					const ruleText = rules[Math.floor(Math.random() * rules.length)];

					// 生成时间
					const now = new Date();
					const startDate = new Date(now.getTime() + (isActive ? -7 : 1) * 86400000);
					const expireDate = new Date(now.getTime() + 30 * 86400000);

					return {
						id,
						title: `${amount}元${title}`,
						amount,
						type,
						type_name: typeInfo.name,
						rule_text: ruleText,
						start_time: startDate.toISOString(),
						expire_time: expireDate.toISOString(),
						status: isActive ? 1 : 0 // 1-待使用，0-待生效
					};
				};

				fetchData({
						page: this.page,
						limit: this.limit,
						itemTemplate: itemTemplate,
						totalCount: 100, // 设置总数据量
						delay: 800 ,// 模拟请求延迟
				}).then((res) => {
					this.coupon_list = this.page === 1 ? res.list : [...this.coupon_list, ...res.list];
					this.totalCount = res.totalCount;
					this.pageCount = res.pageCount;
					
					// 请求成功后设置加载状态为false
					this.loading = false;
				}).catch((err) => {
					uni.showToast({
						title: err.message || '加载失败',
						icon: 'none'
					});
					// 请求失败后同样设置加载状态为false
					this.loading = false;
				});
			},

			// 加载更多
			loadMore() {
				if (this.loading || this.page >= this.pageCount) return;

				this.page++;
				this.loadData();
			},

			// 下拉刷新
			onPullDownRefresh() {
				this.resetAndLoadData();
				uni.stopPullDownRefresh();
			},

			// 格式化日期
			formatDate(dateString) {
				if (!dateString) return '';

				const date = new Date(dateString);
				const year = date.getFullYear();
				const month = String(date.getMonth() + 1).padStart(2, '0');
				const day = String(date.getDate()).padStart(2, '0');
				const hours = String(date.getHours()).padStart(2, '0');
				const minutes = String(date.getMinutes()).padStart(2, '0');

				return `${year}-${month}-${day} ${hours}:${minutes}`;
			},


			// 显示转增弹窗
			showTransferPopup(item) {
				// 先重置表单
				this.transferPhone = '';
				this.transferInfo = {};
				this.transferItem = item;

				// 显示弹窗
				this.isTransferPopupShow = true;
			},

			/**确认转赠对象
			 * @param {string} phone 转赠手机号
			 */
			transferConfirm(phone) {
				this.transferPhone = phone;

				/**
				 * 获取转赠人信息
				 */
				setTimeout(() => {
					if (phone) {
						this.transferInfo = {
							uid: 1,
							username: 'Alice'
						}
					} else {
						uni.showToast({
							title: '请输入转赠对象手机号',
							icon: 'none'
						})
					}
				}, 300);
			},

			/**确认转赠
			 * @param {object} res 转赠信息
			 */
			transferSubmit(res) {
				const {
					name,
					phone
				} = res;

				/**
				 * 转赠逻辑
				 */
				setTimeout(() => {
					uni.showToast({
						title: '转增成功',
						icon: 'none'
					});

					// 转赠成功后，从当前列表中移除该优惠券
					if (this.transferItem) {
						this.coupon_list = this.coupon_list.filter(item => item.id !== this.transferItem.id);
						this.transferItem = null;
					}

					this.transferPhone = '';
					this.transferInfo = {};
					this.isTransferPopupShow = false;
				}, 300);
			},

			/**
			 * 取消转赠
			 */
			cancelTransfer() {
				this.isTransferPopupShow = false;
			},

			// 优惠券详情
			couponDetail(id) {
				uni.navigateTo({
					url: '/pages/merch/my_coupon_detail?id=' + id
				});
			},

			// 显示更多文本（规则）
			showMoreText(index) {
				// 这里可以实现展开/收起规则文本的功能
				console.log('显示更多文本:', index);
			},

			// 使用记录
			useList() {
				uni.navigateTo({
					url: '/pages/merch/my_coupon_use'
				});
			}
		}
	}
</script>

<style scoped lang="scss">
	.nav-container {
		width: 100%;
		background: #fff;
		display: flex;
		align-items: center;
		position: sticky;
		position: -webkit-sticky;
		top: 0;
		z-index: 10;

		.nav-li {
			flex: 1;
			padding: 30rpx 0;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			color: #999;
			position: relative;

			&__active {
				color: #333;

				&::after {
					content: '';
					width: 40rpx;
					height: 8rpx;
					border-radius: 200rpx;
					position: absolute;
					bottom: 0;
					background: var(--theme-color);
				}
			}
		}
	}

	.coupon-card {
		box-shadow: 0px 2px 10px 0px rgba(240, 243, 244, 0.52);
	}

	.coupon-main {
		background-color: #fff;
		-webkit-mask-image: radial-gradient(circle at right 14rpx bottom 2rpx, transparent 14rpx, red 15rpx);
		-webkit-mask-position: 14rpx;
		min-height: 40rpx;
		padding: 30rpx;
	}

	.coupon-use-rules {
		background-color: #fff;
		-webkit-mask-image: radial-gradient(circle at 14rpx 2rpx, transparent 14rpx, red 15rpx);
		-webkit-mask-position: -14rpx;
		border-top: 2rpx dashed #D3D3D3;
		padding: 30rpx;
		font-size: 22rpx;
		color: #999;
		display: flex;
		align-items: center;
		column-gap: 140rpx;
		justify-content: space-between;
	}

	.coupon-money {
		color: #F13938;
		flex: 0 0 25%;
	}

	.btn-style1 {
		border-radius: 200rpx;
		width: 116rpx;
		height: 52rpx;
		border: 2rpx solid var(--theme-color);
		font-size: 24rpx;
		color: var(--theme-color);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.btn-style2 {
		border-radius: 200rpx;
		width: 116rpx;
		height: 52rpx;
		border: 2rpx solid var(--theme-color);
		background: var(--theme-color-bg);
		font-size: 24rpx;
		color: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.btn-disabled {
		background: #D9D9D9 !important;
		color: #fff !important;
		border-color: #D9D9D9 !important;
	}

	.loading-state {
		padding: 30rpx 0;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.loading-wrapper {
		display: flex;
		align-items: center;
		padding: 20rpx 40rpx;
		background-color: rgba(255, 255, 255, 0.8);
		border-radius: 12rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.08);
	}

	.loading-spinner {
		width: 40rpx;
		height: 40rpx;
		position: relative;
		margin-right: 20rpx;
	}

	.spinner-dot {
		position: absolute;
		width: 12rpx;
		height: 12rpx;
		border-radius: 50%;
		background-color: #409EFF;
		transform: scale(0.6);
		animation: spin 1.2s infinite ease-in-out;
	}

	.spinner-dot:nth-child(1) {
		top: 0;
		left: 0;
	}

	.spinner-dot:nth-child(2) {
		top: 0;
		right: 0;
	}

	.spinner-dot:nth-child(3) {
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
	}

	@keyframes spin {

		0%,
		100% {
			transform: scale(0.6);
			opacity: 0.6;
		}

		50% {
			transform: scale(1);
			opacity: 1;
		}
	}

	.loading-text {
		font-size: 28rpx;
		color: #666;
	}

	/* 备选方案：骨架屏加载效果 */
	.skeleton-loading {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 30rpx 0;
	}

	.skeleton-item {
		width: 80%;
		height: 120rpx;
		margin-bottom: 20rpx;
		border-radius: 8rpx;
		background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
		background-size: 200% 100%;
		animation: skeleton-loading 1.5s infinite;
	}

	@keyframes skeleton-loading {
		0% {
			background-position: 200% 0;
		}

		100% {
			background-position: -200% 0;
		}
	}

	/* 空状态优化 */
	.empty-state {
		padding: 80rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.empty-state image {
		width: 160rpx;
		height: 160rpx;
		margin-bottom: 20rpx;
	}

	.empty-state text {
		font-size: 28rpx;
		color: #999;
	}
</style>