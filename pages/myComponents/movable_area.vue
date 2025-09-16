<template>
	<view class="container">
		<cqMovableArea :enableAdsorb="true"
		:horizontalAdsorbMargin="30" 
		:verticalAdsorbMargin="60"></cqMovableArea>
		
	</view>
</template>

<script>
	import CqMovableArea from '@/components/CqMovableArea/CqMovableArea.vue';
	export default {
		components: {
			cqMovableArea:CqMovableArea
		},
		data() {
			return {
				
			}
		},
		onLoad() {
			
		},
		onUnload() {
			
		},
		methods: {
	
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		width: 100vw;
		height: 100vh;
		position: relative;
		overflow: hidden;

	}
</style>