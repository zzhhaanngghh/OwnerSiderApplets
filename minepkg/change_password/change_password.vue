<template>
	<!-- 修改密码 -->
	<view>
		<view class="change-pwd">
			<view class="base-input">
				<u-input class="input" shape="circle" v-model='oldPwd' password clearable placeholder="请输入原密码">
				</u-input>
			</view>
			<view class="base-input">
				<u-input class="input" shape="circle" v-model='newPwd' password clearable placeholder="请输入新密码">
				</u-input>
			</view>
			<view class="base-input">
				<u-input class="input" shape="circle" v-model='repeatPwd' password clearable placeholder="请输入新密码">
				</u-input>
			</view>
			<button type="default" class="btn" @click="changePwd()">确定</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				oldPwd: '',
				repeatPwd: '',
				newPwd: ''
			};
		},
		methods: {
			check() {
				if (uni.$u.trim(this.newPwd) !== uni.$u.trim(this.repeatPwd)) {
					uni.$showMsg('输入的两次密码不一致')
					return false
				} else {
					return true
				}
			},
			async changePwd() {
				if (!this.check()) return
				const info = {}
				info.headerUrl = uni.getStorageSync('avator')
				info.password = this.newPwd
				info.phone = uni.getStorageSync('phone')
				info.userId = uni.getStorageSync('userId')
				info.userName = uni.getStorageSync('userName')
				info.wxId = uni.getStorageSync('openId')
				info.roleId = uni.getStorageSync('roleId')
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/updateUserInfo', info)
				console.log(res)
				if (res.message == '成功') {
					uni.$showMsg('修改密码成功！', 'success')
					uni.navigateBack({
						delta: 1
					})
				} else {
					uni.$showMsg('修改密码失败！', 'error')
				}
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
