<template>
	<!-- 修改密码 -->
	<view>
		<view class="change-pwd">
			<view class="base-input">
				<u-input class="input" shape="circle" password clearable placeholder="请输入原密码"></u-input>
			</view>
			<view class="base-input">
				<u-input class="input" shape="circle" password clearable placeholder="请输入新密码"></u-input>
			</view>
			<view class="base-input">
				<u-input class="input" shape="circle" password clearable placeholder="请输入新密码"></u-input>
			</view>
			<button type="default" class="btn" @click="changePwd()">确定</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {};
		},
		methods: {
			changePwd() {
				uni.showToast({
					icon: 'success',
					title: '修改成功',
					success() {
						uni.navigateTo({
							url: '/homepkg/login_form/login_form'
						})
					}
				})

			}
		}
	}
</script>

<style lang="scss">
	.change-pwd {
		display: flex;
		flex-direction: column;
		padding: 65rpx 95rpx 0 95rpx;

		.base-input {
			margin-bottom: 40rpx;

			.input {
				background: #FFFFFF;
				box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
				border-radius: 44rpx;
				font-size: 28rpx;
			}
		}

		.btn {
			margin-top: 80rpx;
			width: 560rpx;
			height: 88rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}
	}
</style>
