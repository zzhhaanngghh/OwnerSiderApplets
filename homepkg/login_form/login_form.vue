<template>
	<view class="container">
		<form @submit="formSubmit" @reset="formReset" class="register-form-container">
			<view class="avatar">
				<image src="/static/login_form_icons/logo.png" class="logo"></image>
			</view>
			<view class="form-item">
				<image src="/static/login_form_icons/phone.png" class="icon"></image>
				<input class="form-input" name="phone" type="number" placeholder="请输入手机号" />
			</view>
			<view class="form-item">
				<image src="/static/login_form_icons/pwd.png" class="icon"></image>
				<input class="form-input" name="password" password placeholder="请输入密码" />
			</view>
			<view class="form-item">
				<button class="form-btn" form-type="submit">登录</button>
			</view>
		</form>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	import graceChecker from "@/common/graceChecker.js"

	export default {
		data() {
			return {
				phone: '',
				password: '',
				formData: {},
			};
		},
		methods: {
			formSubmit(e) {
				let formData = e.detail.value
				const loginRule = [{
						name: "phone",
						checkType: "string",
						checkRule: "1,100",
						errorMsg: "手机号不能为空"
					},
					{
						name: "phone",
						checkType: "phoneno",
						errorMsg: "手机号格式不正确"
					},
					{
						name: "password",
						checkType: "string",
						checkRule: "1,100",
						errorMsg: "密码不能为空"
					},
				]
				let checkRes = graceChecker.check(formData, loginRule)
				if (checkRes) {
					// formData.userName = ''
					formData.userType = '2'
					if (!uni.getStorageSync('openId')) {
						this.getCode();
						formData.wxId = this.pathCode()
					} else {
						formData.wxId = uni.getStorageSync('openId')
					}
					console.log(formData)
					this.fecthData(formData)
				} else {
					uni.$showMsg(graceChecker.error)
				}
			},
			getCode() {
				uni.login({
					onlyAuthorize: true,
					success(e) {
						console.log('获取的code：' + e.code);
						store.dispatch('user/setCODE', e.code)
					}
				})
			},
			pathCode() {
				const code = store.getters['user/code']
				return this.getOpenId(code)
			},
			async getOpenId(code) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getOpenId2', {
					code: code
				})
				store.dispatch('user/setOpenID', res.body)
				return res.body
			},
			async getUserInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getUserInfo')
				if (res.message === '成功') {
					uni.setStorageSync('avator', res.body.headerUrl)
					uni.setStorageSync('phone', res.body.phone)
					uni.setStorageSync('userId', res.body.userId)
					uni.setStorageSync('userName', res.body.userName)
					uni.setStorageSync('roleId', res.body.roleId)
					uni.setStorageSync('password', res.body.password)
					console.log("获取用户信息成功")
				}
			},
			async fecthData(form) {
				// let form1 = {
				// 	"userName": "汤",
				// 	"userId": "rprzmclhmgxksoozxhhbawnsggntpbukvavmswuuygxfslvponpohipxlchygmbc",
				// 	"phone": "17261316469",
				// 	"headerUrl": "wqqoamngglgeqdecmpnsgugpmqlobssrhpcinitigtzgpxuphnhxslgogushegop",
				// 	"wxId": "o1YML5a0U7j_CTQPNoFnOoJxIeoM",
				// 	"password": "394817",
				// 	"userType": "2",
				// 	"attributes": null
				// }
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/login', form)
				console.log(res)
				if (res.status === 0) {
					uni.setStorageSync('authCode', res.body.authCode)
					this.getUserInfo()
					uni.switchTab({
						url: "/pages/home/home"
					})
				} else {
					return uni.$showMsg(res.message)
				}

			}
		}
	}
</script>

<style lang="scss" scoped>
	.avatar {
		margin-top: 69rpx;
		margin-left: 320rpx;
		margin-bottom: 70rpx;

		.logo {
			height: 120rpx;
			width: 110rpx;
		}
	}

	.form-item {
		display: flex;
		flex-direction: column;

		.icon {
			position: absolute;
			height: 30rpx;
			width: 22rpx;
			margin-top: 28rpx;
			margin-left: 30rpx;
		}

		margin-top: 40rpx;
		padding-left: 95rpx;
		padding-right: 95rpx;

		.form-input {
			padding-left: 60rpx;
			margin-bottom: 40rpx;
			height: 88rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}

		.form-btn {
			color: #FFFFFF;
			height: 88rpx;
			width: 100%;
			margin-top: 30rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}
	}
</style>
