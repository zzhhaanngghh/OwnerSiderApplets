<template>
	<!-- 动态详情 -->
	<view class="u-content">
		<u-parse :content="content" :tagStyle="style"></u-parse>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content: `<p>露从今夜白，月是故乡明</p><img src="https://cdn.uviewui.com/uview/swiper/2.jpg" />`,
				style: {
					// 字符串的形式
					p: 'color: red;font-size:32rpx',
					span: 'font-size: 30rpx'
				}

			};
		}
	}
</script>

<style lang="scss" scoped>
	.u-content {
		padding: 24rpx;
	}
</style>
