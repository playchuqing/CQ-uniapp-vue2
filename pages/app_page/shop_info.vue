<template>
	<page-meta :page-style="pageOverflow"></page-meta>
	<view class="_w-max">
		<HeaderBar
			ref="header-bar"
			class="header-bar"
			BarTitle="门店详情"
			:Config="{
				indexBgHid: true,
				backgroundColor: showNavBg?'#fff':'transparent',
				color: showNavBg?'#333':'#fff',
				bgUrl: 'https://img.shetu66.com/2023/04/25/1682405980883837.png'
			}"
			homePath="/pages/cq_index/home"
			:scrollTop="scrollTop"
			:showbgImg="!showNavBg"
		/>
		<view class="_w-max" :style="{minHeight:headerHeight+'px'}">
			<image class="_w-max _h-max" src="https://img.shetu66.com/2023/04/25/1682405980883837.png" mode="widthFix"></image>
		</view>
		<!-- 商家信息 -->
		<view class="_w-max _pos-rel _pad-x-15" id="merch-info" style="margin-top: -40rpx;">
			<view class="_w-max _white-bg _border-radius-10">
				<view class="_w-max _pad-x-15 _pad-top-15 _flex-row-mid" style="padding-bottom: 24rpx;">
					<view class="_font-11 _border-radius-5 _white _w-45 _h-20 _flex-row-center-mid" style="background: #1BD473;">
						营业中
					</view>
					<view class="_mar-left-5 _font-18 _b" style="color: #333;">
						滨江市集(江北沃尔玛店)
					</view>
				</view>
				<view class="_w-max _border-top-eee" style="padding: 24rpx 4rpx 4rpx;">
					<view class="_flex-row-mid _pad-x-15">
						<view class="_grey-99 _font-12">
							<view class="_flex-row-mid">
								<view class="iconfont icon-shijian _mar-right-5" style="color: #c9c9c9;font-size: 26rpx;"></view>
								<view>
									08:00-18:00
								</view>
								<view class="divider"></view>
								<view>
									距你456.2km
								</view>
							</view>
							<view class="_flex-row-mid _mar-top-10">
								<view class="iconfont icon-weizhi _mar-right-5" style="color: #c9c9c9;font-size: 26rpx;"></view>
								<view>
									湖北省武汉市汉阳区大道169-168号
								</view>
							</view>
						</view>
						<view class="_w-35 _h-35 _border-capsule _white _flex-row-center-mid" 
							style="background-color: #F13938;margin-left: auto;"
							@click="callPhone()"
						>
							<view class="iconfont icon-dianhua"></view>
						</view>
					</view>
					<view class="_w-max _border-radius-10 _pad-x-10 _pad-y-5 _flex-row-mid _mar-top-15" style="background: #fff1f1;color: var(--theme-color);">
						<view class="iconfont icon-laba" style="font-size: 26rpx;"></view>
						<view class="_font-12 _mar-left-5 _line-1">
							这里是公告内容这里是公告内容这里是公告内容这里是公告内容这里是公告内容这里是公告内容这里是公告内容这里是公告内容这里是公告内容
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 企业介绍 -->
		<template v-if="page_type == 1">
			<view class="_w-max _mar-top-15 _white-bg">
				<view class="_pad-y-15 _text-center _font-17 _b">
					企业介绍
				</view>
				<view class="_w-max _pad-x-15" v-html="company_intro"></view>
			</view>
			<view class="_w-max">
				<view class="_w-max" :style="{height:componentHeight+30+'px'}"></view>
				<view class="_w-max _pos-fixed _bottom _left safe-area-bottom _white-bg _z-index-8" id="qrcode-add-footer"
					ref="qrcode-add-footer">
					<view class="_pad-top-15 _pad-x-15 _pad-bottom-10">
						<view class="_w-max _border-capsule theme-color-bg _white _flex-row-center-mid _font-15" style="height: 88rpx;" @click="handlePay">
							我要付款
						</view>
					</view>
				</view>
			</view>
		</template>
		<!-- 商品 -->
		<template v-if="page_type == 2">
			<view class="_w-max _pad-top-20 pos-sticky _pad-left-15" style="z-index: 80;" id="sticky-nav" :style="{Top:headerHeight+'px',background:showNavBg?'#fff':''}">
				<scroll-view scroll-x="true" class="_flex-row _w-max">
					<view class="tab-li" :class="{'tab-li__active':currentGoodsNav === 1}" @click="changeGoodsTab(1)">
						商品
					</view>
					<view class="tab-li" :class="{'tab-li__active':currentGoodsNav === 2}" @click="changeGoodsTab(2)">
						消费大礼包
					</view>
				</scroll-view>
			</view>
			<!-- 商品模版 -->
			<template v-if="currentGoodsNav === 1">
				<view class="_w-max _flex-row" style="align-items: flex-start;" :style="{height:`calc(100vh - ${headerHeight}px - 40px - 20px - ${buyCartHeight}px)`}">
					<!-- 左侧内容-商品分类栏 -->
					<scroll-view :scroll-y="showNavBg" class="side-nav pos-sticky _h-max" :style="{Top:headerHeight+40+20+'px'}">
						<view class="side-nav-item" v-for="(item,index) in goods_cate" :class="{'side-nav-item__active':currentCateIndex == index}" @click="changeGoodsCate(index)">
							{{item.name}}
						</view>
					</scroll-view>
					<!-- 右侧内容 -->
					<view class="list-container">
						<!-- 二级分类 -->
						<view class="list-header pos-sticky childer-cate" :style="{Top:headerHeight+40+20+'px'}">
							<view class="cate-label">
								<view class="cate-label-item cate-label-item__all" :class="{'cate-label-item__active':currentChilderCateIndex === -1}">
									全部
								</view>
								<view 
									class="cate-label-item _flex-1" 
									:class="{'cate-label-item__active':currentChilderCateIndex === childerIndex}" 
									v-if="childerIndex<2" v-for="(childer,childerIndex) in goods_cate[currentCateIndex].childer" 
									:key="childerIndex"
									@click="changeGoodsChilderCate(currentCateIndex,childerIndex)">
									{{childer.name}}
								</view>
								<view class="_pad-x-10" style="margin-left: auto;" @click="openMoreChilderCate()">
									<view class="iconfont icon-jiantou" style="transform: rotate(90deg);color: #BEBEBE;font-size: 26rpx;"></view>
								</view>
							</view>
						</view>
						<!-- 商品列表 -->
						<scroll-view class="list-main" :scroll-y="showNavBg" :style="{height:`calc(100% - ${stckyListHeader}px)`}">
							<view class="_pad-x-15 _w-max _pad-bottom-20" v-for="(goods,goodIndex) in goods_list" :key="goodIndex">
								<view class="_w-max _flex-row" style="align-items: stretch;">
									<view class="_w-80 _h-80">
										<image class="_w-max _h-max _border-radius-10" :src="goods.thumb" mode="aspectFill"></image>
									</view>
									<view class="_flex-col _flex-1 _mar-left-10" style="padding: 6rpx 0;">
										<view class="_font-15 _b">
											{{goods.name}}
										</view>
										<view class="_flex-row-mid" style="margin-top: auto;">
											<view class="_font-12" style="color: #FF2B2B;">
												<text class="unit">
													¥
												</text>
												<text class="_font-15">{{goods.price}}</text>
											</view>
											<view class="_flex-row-mid" style="margin-left: auto;column-gap: 16rpx;">
												<view @click="goodItemBuyNum(-1,goods.selectCount,goodIndex)" v-show="!goods.selectCount<1">减</view>
												<view class="buy-num _font-15" v-show="!goods.selectCount<1">
													<text>{{goods.selectCount}}</text>
												</view>
												<view @click="goodItemBuyNum(1,goods.selectCount,goodIndex)">加</view>
											</view>
										</view>
									</view>
								</view>
							</view>
						</scroll-view>
					</view>
				</view>
				<!-- 底部购物车信息和提交下单按钮 -->
				<view class="_w-max pos-sticky _white-bg safe-area-bottom _pad-top-15 _pad-x-15 _flex-row-bet-mid" id="buy-cart-container"  style="bottom:0;z-index: 200;">
					<view class="_flex-row-mid">
						<view class="buy-cart _pos-rel">
							<image class="_w-45 _h-45" src="/pages/merch/static/images/buy-cart.png" mode=""></image>
							<view class="buy-cart-num">
								<text>2</text>
							</view>
						</view>
						<view class="_mar-left-10">
							<view class="_font-12" style="color: #FF2B2B;">
								<text class="unit">
									¥
								</text>
								<text class="_font-15">1886.00</text>
							</view>
							<view class="_grey-99 _font-11">优惠信息请至结算页面查看</view>
						</view>
					</view>
					<view class="_w-120 _h-45 _border-capsule theme-color-bg _white _font-15 _flex-row-center-mid" @click="submitOrder()">
						提交下单
					</view>
				</view>
				<!-- 展开更多筛选 -->
				<view class="mask" style="z-index: 299;" v-if="showMoreChilerCate" @click="showMoreChilerCate = false"></view>
				<view class="more-filter-popup _pos-fixed _w-max _left _right" v-if="showMoreChilerCate" :style="{Top:headerHeight+'px',transform:showMoreChilerCate?'translateY(0%)':''}">
					<view class="filter-container _pad-top-15">
						<view class="cate-label _flex-wrap _pad-x-15 _pad-top-15">
							<view class="cate-label-item cate-label-item__all" :class="{'cate-label-item__active':currentChilderCateIndex === -1}">
								全部
							</view>
							<view 
								class="cate-label-item" 
								:class="{'cate-label-item__active':currentChilderCateIndex === childerIndex}" 
								 v-for="(childer,childerIndex) in goods_cate[currentCateIndex].childer" 
								:key="childerIndex"
								@click="changeGoodsChilderCate(currentCateIndex,childerIndex)">
								{{childer.name}}
							</view>
						</view>
					</view>
					<view class="filter-btns">
						<view class="btn btn__close" @click="closeFilter()">
							关闭
						</view>
					</view>
				</view>
			</template>
		</template>
		<template v-if="currentGoodsNav === 2">
			<view class="_w-max _pad-15">
				<view class="_w-max _border-radius-10 _white-bg _pad-15 _flex-row-mid">
					<image class="_w-50 _h-50" src="/pages/merch/static/images/big-pack.png" mode=""></image>
					<view class="_mar-left-10">
						<view class="_font-16">
							滨江返现大礼包
						</view>
						<view class="_flex-row-mid">
							<view class="theme-color-bg _border-radius-5 _white _font-11" style="padding: 8rpx 20rpx;">
								2张
							</view>
							<view class="_mar-left-5 _font-11 _grey-99">
								优惠券
							</view>
						</view>
					</view>
				</view>
			</view>
		</template>
	</view>
</template>

<script>
	import HeaderBar from '@/components/HeaderBar/index.vue';
	export default {
		components:{
			HeaderBar
		},
		data() {
			return {
				// dom数据
				stickyNavTop:0,
				headerHeight:0,
				stckyListHeader:0,
				componentHeight: 0,
				showMoreChilerCate:false,
				showNavBg:false,
				buyCartHeight:0,//底部购物车高度
				currentGoodsNav:1,//1-商品、2-消费大礼包
				
				page_type:1, // 1企业介绍模版 - 2商品模版
				company_intro:`
					<p style="color:#666;font-size:14px;line-height:2;">
						熙美诚品，品牌创立于2015年，以时尚潮品集合店的商
						业模式，向全球消费者传递快乐和惊喜，致力将品牌打
						造成为全球快时尚百货业的领军品牌，截止目前，熙美
						诚品全球门店突破1400家，与美国、加拿大、英国、印
						度、新加坡、澳大利亚等93个国家及地区达成战略合作
						关系。
					</p>
					<img style="width:100%;margin-top:15px;" src="http://xiaochuqing.com/static/pic1.jpg" />
					<img style="width:100%;margin-top:15px;" src="http://xiaochuqing.com/static/pic2.jpg" />
				`,
				goods_cate: [
				    {
				        id: 1,
				        name: '生鲜',
				        childer: [
				            { id: 11, cid: 1, name: '海鲜' },
				            { id: 12, cid: 1, name: '果蔬' },
				            { id: 13, cid: 1, name: '肉类' },
							{ id: 14, cid: 1, name: '海鲜2' },
							{ id: 15, cid: 1, name: '果蔬2' },
							{ id: 16, cid: 1, name: '肉类2' }
				        ]
				    },
				    {
				        id: 2,
				        name: '粮油副食',
				        childer: [
				            { id: 21, cid: 2, name: '米面杂粮' },
				            { id: 22, cid: 2, name: '食用油' },
				            { id: 23, cid: 2, name: '调味品' }
				        ]
				    },
				    {
				        id: 3,
				        name: '酒水饮料',
				        childer: [
				            { id: 31, cid: 3, name: '白酒' },
				            { id: 32, cid: 3, name: '啤酒' },
				            { id: 33, cid: 3, name: '果汁饮品' }
				        ]
				    },
				    {
				        id: 4,
				        name: '日用品',
				        childer: [
				            { id: 41, cid: 4, name: '清洁用品' },
				            { id: 42, cid: 4, name: '个人护理' },
				            { id: 43, cid: 4, name: '家居百货' }
				        ]
				    },
				    {
				        id: 5,
				        name: '零食糖果',
				        childer: [
				            { id: 51, cid: 5, name: '坚果炒货' },
				            { id: 52, cid: 5, name: '饼干糕点' },
				            { id: 53, cid: 5, name: '巧克力糖果' }
				        ]
				    }
				],
				goods_list:[
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					},
					{
						thumb:'https://img.shetu66.com/2023/04/25/1682405980883837.png',
						name:'三文鱼',
						price:188.00,
						selectCount:0
					}
				],
				currentCateIndex:0,//当前选中的一级分类下标
				currentChilderCateIndex:-1,//当前选中二级分类下标 （-1：全部分类）
				buyNum:2,
				buyCart:[]
			}
		},
		onLoad(option) {
			const { id,type = 1 } = option;
			setTimeout(() => {
				this.$nextTick(() => {
					if(this.$refs['header-bar']) {
						this.recHeight = this.$refs['header-bar'].recHeight;
						this.headerHeight = this.$refs['header-bar'].headerHeight;
					}
					this.getComponentHeight();
					this.getStickyNavTop();
					this.getChilderCateHeight();
					this.getBuyCartHeight();
				});
			});
			this.page_type = type;
		},
		computed:{
			pageOverflow:function() {
				if(this.showMoreChilerCate) {
					return 'overflow:hidden'
				}else {
					return 'overflow:visible'
				}
			}
		},
		onShow() {
			
		},
		onPageScroll(e) {
			let maxTop = this.page_type == 1?this.headerHeight:this.stickyNavTop;
			if(e.scrollTop >= maxTop) {
				this.showNavBg = true;
			}else {
				this.showNavBg = false;
			}
		},
		onReachBottom() {
			
		},
		methods: {
			getComponentHeight:function() {
				const query = uni.createSelectorQuery().in(this);
				query.select('#qrcode-add-footer').boundingClientRect(rect => {
					if (rect) {
						this.componentHeight = rect.height;
						this.$emit('heightChanged', rect.height);
					}
				}).exec();
			},
			// 获取商品nav距离页面顶部距离
			getStickyNavTop:function() {
				setTimeout(() => {
					uni.createSelectorQuery().select('#sticky-nav').boundingClientRect(rect => {
						if (rect) {
							console.log(rect)
					      this.stickyNavTop = rect.top - this.headerHeight;
					    }
					}).exec();
				},500);
			},
			// 获取商品二级分类高度
			getChilderCateHeight:function() {
				const query = uni.createSelectorQuery().in(this);
				query.select('.childer-cate').boundingClientRect(rect => {
					if (rect) {
						this.stckyListHeader = rect.height;
					}
				}).exec();
			},
			// 获取底部购物车元素高度
			getBuyCartHeight:function() {
				uni.createSelectorQuery().select('#buy-cart-container').boundingClientRect(rect => {
					if (rect) {
						console.log(rect)
				      this.buyCartHeight = rect.height;
				    }
				}).exec();
			},
			openMoreChilderCate:function() {
				let that = this;
				uni.pageScrollTo({
					scrollTop:this.stickyNavTop,
					success:() => {
						this.showMoreChilerCate = true;
					},
				})
			},
			/** 选择商品Tab
			 * @param {number|String} val当前选中tab值
			 */
			changeGoodsTab(val) {
				if(val === this.currentGoodsNav) return;
				this.currentGoodsNav = val;
				this.handleChangeTabFun();//切换时需要处理的逻辑
			},
			// 处理切换tab逻辑
			handleChangeTabFun() {},
			/**	选择商品一级分类
			 * @param {number} index 一级分类下标
			 */
			changeGoodsCate(index) {
				if(index === this.currentCateIndex) return;
				this.currentChilderCateIndex = -1;//二级分类恢复默认全部分类
				this.currentCateIndex = index;
				
				// 重新获取商品列表
				this.getGoddsList();
			},
			closeFilter() {
				this.showMoreChilerCate = false;
			},
			/**选择商品二级分类
			 * @param {number} cateIndex 一级分类下标
			 * @param {number} childerIndex 二级分类下标
			 */
			changeGoodsChilderCate(cateIndex,childerIndex) {
				if(childerIndex === this.currentChilderCateIndex) return;
				this.currentChilderCateIndex = childerIndex;
				if(this.showMoreChilerCate) {
					this.showMoreChilerCate = false;
				}
				// 重新获取商品列表
				this.getGoddsList();
			},
			/**拨打电话
			 * @param {String} phoneNumber
			 */
			callPhone(phoneNumber) {
				uni.makePhoneCall({
					phoneNumber: phoneNumber
				})
			},
			/**商品增减
			 * @param {number} val - 操作值(1加，-1减少)
			 * @param {number} currentCount 当前数量
			 * @returns {number} - 返回操作后的数量
			 */
			goodItemBuyNum(val,currentCount,goodIndex) {
				if(isNaN(val)) {
					throw new Error('必须是数值');
				}
				if (val < 0 && (isNaN(currentCount) || currentCount <= 0)) {
					throw new Error('当前商品数量必须为非负数值');
				}
				this.goods_list[goodIndex].selectCount = currentCount+val;
			},
			// 获取商品列表
			getGoddsList() {
				
			},
			// 处理我要付款
			handlePay() {
				
			},
			//提交下单
			submitOrder() {
				
			}
		}
	}
</script>

<style scoped lang="scss">
	.header-bar /deep/ .nav-bar-header .index-bg {
		display: none;
	}
	.divider {
		width: 0;
		height: 34rpx;
		border-left: 2rpx solid #eee;
		margin: 0 12rpx;
	}
	.pos-sticky {
		position: sticky;
		position: -webkit-sticky;
		z-index: 10;
	}
	.tab-li {
		font-size: 30rpx;
		color: #666;
		display: inline-flex;
		justify-content: center;
		height: 40px;
		margin-right: 70rpx;
	}
	.tab-li__active {
		color: #333;
		font-size: 34rpx;
		font-weight: bold;
		position: relative;
		&::after  {
			content: '';
			width: 40rpx;
			height: 8rpx;
			border-radius: 200rpx;
			background: var(--theme-color-bg);
			left: 50%;
			transform: translateX(-50%);
			position: absolute;
			bottom: 0;
		}
	}
	.side-nav {
		flex: 0 0 24%;
		.side-nav-item {
			width: 100%;
			font-size: 28rpx;
			color: #666;
			height: 100rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;
			&__active {
				background: #fff;
				&::before {
					content: '';
					display: block;
					position: absolute;
					left: 0;
					top: 0;
					bottom: 0;
					width: 4rpx;
					background-color: var(--theme-color-bg);
					height: 100%;
				}
			}
		}
	}
	.list-container {
		flex: 1;
		background-color: #fff;
		height: 100%;
		display: flex;
		flex-direction: column;
	}
	.list-header {
		width: 100%;
		background-color: #fff;
		padding: 26rpx 22rpx 40rpx 30rpx;
	}
	.cate-label {
		display: flex;
		align-items: center;
		gap: 20rpx;
		.cate-label-item {
			height: 50rpx;
			border-radius: 200rpx;
			background-color: #f5f5f5;
			color: #999;
			flex-shrink: 0;
			font-size: 26rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			padding: 0 20rpx;
			&__all {
				
			}
			&__active {
				background: #FFF1F1;
				color: #F13938;
			}
		}
	}
	.list-main {
		width: 100%;
		flex: 1;
	}
	.buy-cart-num {
		position: absolute;
		border-radius: 50%;
		right: 0;
		top: 0;
		width: 40rpx;
		height: 40rpx;
		border: 2rpx solid #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 24rpx;
		background-color: #F13938;
		color: #fff;
	}
	
	.more-filter-popup {
		z-index: 300;
		transform: translateY(-150%);
		transition: all 0.5s;
		background-color: #fff;
		.filter-container {
			width: 100%;
			max-height: 500rpx;
		}
		.filter-btns {
			width: 100%;
			padding: 30rpx;
			display: flex;
			column-gap: 30rpx;
			.btn {
				flex: 1;
				height: 80rpx;
				font-size: 28rpx;
				border-radius: 200rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				&__close {
					border: 2rpx solid var(--theme-color);
					color: var(--theme-color);
				}
				&__confirm {
					background: var(--theme-color-bg);
					color: #fff;
				}
			}
		}
	}
</style>