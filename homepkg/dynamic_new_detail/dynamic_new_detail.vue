<template>
	<!-- 动态详情 -->
	<view class="u-content">
		<u-parse :content="content"></u-parse>
	</view>
</template>

<script>
	export default {
		onLoad(option) {

			this.infoId = option.infoId
		},
		onReady() {
			this.getInfo()
		},
		data() {
			return {
				content: '',
				infoId: ''
			};
		},
		methods: {
			async getInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/realTimeInfo/realTimeInfo', {
					infoId: this.infoId
				})
				this.content = res.body.context
			}
		}
	}
</script>

<style lang="scss" scoped>
	.u-content {
		padding: 24rpx;
	}
</style>
