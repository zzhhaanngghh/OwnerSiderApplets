<template>
	<!-- 动态详情 -->
	<view class="u-content">
		<u-parse :content="content" ></u-parse>
	</view>
</template>

<script>
	export default {
		onLoad	(option) {
			const info = JSON.parse(decodeURIComponent(option.info))
			this.content=info.context
		},
		data() {
			return {
				content:'',

			};
		}
	}
</script>

<style lang="scss" scoped>
	.u-content {
		padding: 24rpx;
	}
</style>
