<template>
	<!-- 修改密码 -->
	<view>
		<view class="change-pwd">
			<view class="base-input">
				<input class="input" v-model='oldPwd' :type="passwordType" clearable placeholder="请输入原密码" />
				<image v-show="showPwd" src="/static/hidden-eye.png" @click.stop="showKey" class="eye"></image>
				<image v-show="!showPwd" src="/static/show-eye.png" @click.stop="showKey" class="eye"></image>
			</view>
			<view class="base-input">
				<input class="input" v-model='newPwd' :type="passwordType" clearable placeholder="请输入新密码" />
				<image v-show="showPwd" src="/static/hidden-eye.png" @click.stop="showKey" class="eye"></image>
				<image v-show="!showPwd" src="/static/show-eye.png" @click.stop="showKey" class="eye"></image>
			</view>
			<view class="base-input">
				<input class="input" v-model='repeatPwd' :type="passwordType" clearable placeholder="请输入新密码" />
				<image v-show="showPwd" src="/static/hidden-eye.png" @click.stop="showKey" class="eye"></image>
				<image v-show="!showPwd" src="/static/show-eye.png" @click.stop="showKey" class="eye"></image>
			</view>
			<button type="default" class="btn" @click="changePwd()">确定</button>
		</view>
		<VisualModal :show="showModal" title="修改成功" content="请重新登录" icon="/static/other_icons/success.png">
		</VisualModal>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showModal: false,
				oldPwd: '',
				repeatPwd: '',
				newPwd: '',
				passwordType: 'password',
				showPwd: true,
			};
		},
		methods: {
			showKey() {
				this.showPwd = !this.showPwd
				this.passwordType = this.showPwd ? 'password' : 'text'
			},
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
					this.showModal = true
					uni.$u.sleep(800).then(() => {
						this.showModal = false
						uni.navigateBack({
							delta: 1
						})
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
			display: inline-flexbox;
			position: relative;
			width: 560rpx;
			height: 88rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
			line-height: 88rpx;

			.eye {
				z-index: 999;
				position: absolute;
				width: 41rpx;
				height: 28rpx;
				top: 30rpx;
				right: 40rpx;
			}

			.input {
				padding-left: 60rpx;
				margin-bottom: 40rpx;
				height: 88rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
				border-radius: 44rpx;
				font-size: 28rpx;
			}
		}

		.btn {
			color: #FFFFFF;
			margin-top: 80rpx;
			width: 560rpx;
			height: 88rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}
	}
</style>
