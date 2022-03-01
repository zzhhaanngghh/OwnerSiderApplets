<template>
	<view class="container">
		<u-steps :current="current" dot activeColor="#ee0013" class="step">
			<u-steps-item title="基本信息"></u-steps-item>
			<u-steps-item title="房源信息"></u-steps-item>
			<u-steps-item title="进入审批"></u-steps-item>
		</u-steps>
		<view class="content">
			<view v-show="current === 0">
				<register-form @sumbit="submit" :btn_title="btn_title" @nextpage="nextPage"></register-form>
				<!-- <button @click="submitForm"></button> -->
			</view>
			<view v-show="current === 1">
				<bind-house-form @click="submitHousingInformation"></bind-house-form>
			</view>
			<view v-show="current === 2">
				<!-- <u-toast ref="uToast"></u-toast> -->
				<button @click="intoHome" class="house-btn-sumbit intohome">完成</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		// components: {
		// 	uToast
		// },
		data() {
			return {
				current: 0,
				btn_title: "下一页"
			};
		},
		methods: {
			submitForm() {
				this.current = 1
			},
			submitHousingInformation() {
				this.current = 2
				uni.showToast({
					title: "提交成功,请耐心等待工作人员审核 审核结果将以手机短信通知",
					icon: "none",
					// image: '/static/other_icons/success.png'
				})
				// this.$refs.uToast.show({
				// 	message: '提交成功,请耐心等待工作人员审核 审核结果将以手机短信通知',

				// 	complete() {
				// 		// params.url && uni.navigateTo({
				// 		// 	url: params.url
				// 		// })
				// 	}
				// })
			},
			nextPage() {
				this.current += 1
			},
			intoHome() {
				uni.switchTab({
					url: "/pages/home/home"
				})
			}
		},
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		background-color: #f5f5f5;
		height: 100%;
		.step {
			margin-top: 10rpx;
			background-color: #f5f5f5;
			.u-steps-item {

				font-weight: 500;
				font-size: 24rpx;
			}
		}

		.content {
			background: #F5F5F5;

		}
	}

	.house-btn-sumbit {
		margin: 80rpx 95rpx 93rpx 95rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
	}

	.intohome {
		margin-top: 860rpx;
	}
</style>
