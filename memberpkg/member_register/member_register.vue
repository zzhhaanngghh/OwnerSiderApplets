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
			</view>
			<view v-show="current === 1">
				<bind-house-form @click="submitHousingInformation"></bind-house-form>
			</view>
			<view v-show="current === 2">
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
			submitHousingInformation() {
				this.current = 2
			},
			async nextPage() {
				let logininfo = JSON.parse(uni.getStorageSync('userRegiser'))
				let _push_form = {}
				_push_form.phone = logininfo.phone
				_push_form.wxId = logininfo.wxId
				_push_form.password = ''
				_push_form.userType = '1'
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/login', _push_form)
				if (res.status === 0) {
					uni.setStorageSync('authCode', res.body.authCode)
					this.current = 1
				} else {
					uni.$showMsg('自动登录失败！')
				}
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
