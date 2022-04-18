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
		data() {
			return {
				current: 0,
				btn_title: "下一页"
			};
		},
		methods: {
			async registerUser() {
				const {
					data
				} = await uni.$http.post(uni.$http.baseUrl + '/user/registerUser', form)
				if (data.message === '成功') {
					uni.$showMsg('注册成功', 'success')
				} else {
					// uni.$showMsg('注册失败', 'error')
					uni.showToast({
						title: "注册失败",
						icon: "error"
					})
				}
			},
			submitForm() {
				this.current = 1
			},
			submitHousingInformation() {
				this.current = 2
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
		color: #FFFFFF;
	}
</style>
