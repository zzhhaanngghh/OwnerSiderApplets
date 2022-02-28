<template>
	<view>
		<!-- 新增绑定房源 -->
		<bind-house-form @click="goto()"></bind-house-form>
		<!-- <button @click="sumbitData()" class="house-btn-sumbit">提交</button> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		},
		methods: {
			sumbitData() {
				uni.$showMsg("提交成功","success")
			},
			goto() {
				uni.switchTab({
					url: '/pages/mine/mine'
				})
			}

		}
	}
</script>

<style lang="scss" scoped>
	.house-btn-sumbit {
		margin: 80rpx 95rpx 93rpx 95rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
	}
</style>
