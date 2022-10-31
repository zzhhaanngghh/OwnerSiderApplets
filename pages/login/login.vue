<template>
	<view class="container">
		<image src="/static/login_form_icons/logo.png" class="logo"></image>
		<view class="login-selected" v-show="isShowForm">
			<button type="default" class="mini-logo" @click="guestInto()">
				<image src="../../static/login_icons/guest.png"></image>
				<text style="color:#C2000A ;">游客进入</text>
			</button>
			<button type="default" class="mini-logo"
				style="background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);" @click="memberInto()">
				<image src="../../static/login_icons/member.png"></image>
				<text>会员进入</text>
			</button>
		</view>
		<u-action-sheet :closeOnClickOverlay="false" :show="isShow" @close="isShow = false" title="隐私权限声明" :round="10"
			class="statement">
			<u-parse :content="statementData"></u-parse>
			<view class="btns">
				<!-- <u-button class="btn" text="不同意并退出" @click="close()">退出程序</u-button> -->
				<navigator class="btn-exit" open-type="exit" target="miniProgram">不同意并退出</navigator>
				<button class="btn" open-type="getPhoneNumber" @getphonenumber="decryptPhoneNumber"
					@click="()=>isShow = false">同意并继续</button>
			</view>
		</u-action-sheet>

	</view>
</template>

<script>
	import store from '@/store/store.js'
	import _constant from "@/common/constant.js"
	export default {
		data() {
			return {
				isShowForm: false,
				isShow: false,
				statementData: "",
				checkout: false,
				phone: null
			};
		},
		onLoad() {
			this.isShow = true
			this.setStatementData();
			this.getCode();
		},
		methods: {
			async decryptPhoneNumber(e) {
				let sendData = {}
				if (e.detail.errMsg == 'getPhoneNumber:ok') {
					sendData.iv = e.detail.iv
					sendData.encryptedData = e.detail.encryptedData
				}
				let _this = this
				wx.login({
					success(res) {
						if (res.code) {
							//发起网络请求
							sendData.code = res.code
							let _url = uni.$http.baseURL + '/user/getPhoneByCode4'
							wx.request({
								url: _url,
								data: sendData,
								success(res) {
									console.log(res.data.body)
									uni.setStorageSync('phone', res.data.body)
									_this.isShowForm = true
								},
								fail(res) {
									uni.$showMsg(res.data.message)
								}
							})
						} else {
							console.log('登录失败！' + res.errMsg)
						}
					}
				})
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
			//初始化声明协议
			async setStatementData() {
				let id = await _constant.privacyTreatyId
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/userAgreement', {
					agreeId: id
				})
				if (res.status === 0) {
					this.statementData = res.body.text
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			goto(url) {
				uni.navigateTo({
					url: url
				})
			},
			async tranferOpenId(code) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getOpenId2', {
					code: code
				})
				store.dispatch('user/setOpenID', res.body)
				const {
					data: res2
				} = await uni.$http.get(uni.$http.baseURL + '/user/isExist', {
					wxId: res.body,
					phone: uni.getStorageSync('phone')
				})
				if (res2.status === 0) {
					// this.goto('/homepkg/login_form/login_form')
					let roleList = res2.body.roleIdList
					if (res2.body.exist && (roleList.includes('1') || roleList.includes('2'))) {
						if (this.checkout) {
							this.goto('/homepkg/login_form/login_form')
						} else {
							this.tryAutoLogin()
						}
					} else {
						if (this.checkout) {
							this.goto('/memberpkg/member_register/member_register')
						} else {
							this.goto('/memberpkg/guest_register/guest_register')
						}
					}
				} else {
					uni.showToast({
						title: res2.message,
						icon: "error"
					})
				}
			},
			//游客自动登录
			async tryAutoLogin() {
				let _push_form = {}
				console.log(uni.getStorageSync('phone'))
				_push_form.phone = uni.getStorageSync('phone')
				_push_form.password = ''
				_push_form.userType = '1'
				_push_form.wxId = uni.getStorageSync('openId')
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/user/login', _push_form)
				if (data.status === 0) {
					if (data.body.authCode == null) {
						uni.$showMsg('获取authcode为null，登录失败！')
						return false
					}
					uni.setStorageSync('authCode', data.body.authCode)
					uni.switchTab({
						url: "/pages/home/home"
					})
				} else {
					uni.$showMsg(data.message)
				}
			},
			guestInto() {
				this.getCode();
				this.checkout = false
				const code = store.getters['user/code']
				this.tranferOpenId(code)
			},
			memberInto() {
				this.getCode();
				this.checkout = true
				const code = store.getters['user/code']
				this.tranferOpenId(code)

			}
		}
	}
</script>

<style lang="scss">
	.container {
		display: flex;
		flex-direction: column;

		.logo {
			height: 211rpx;
			width: 175rpx;
			margin-top: 174rpx;
			margin-left: 287rpx;
		}

		.login-selected {
			margin-top: 120rpx;
			margin-left: 95rpx;
			margin-right: 95rpx;
		}

		.mini-logo {
			display: flex;
			width: 100%;
			margin-bottom: 40rpx;
			align-items: center;
			flex-direction: inherit;
			justify-content: center;
			line-height: 88rpx;
			border-radius: 44rpx;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);

			image {
				height: 27rpx;
				width: 27rpx;
				margin-right: 17rpx;
			}

			text {
				font-weight: bold;
				font-family: PingFang SC;
				font-size: 30rpx;
				color: #FFFFFF;
			}
		}
	}

	.statement {
		.btns {
			display: flex;
			flex-direction: row;
			// justify-content: space-around;
			padding: 80rpx 45rpx 60rpx 45rpx;

			.btn,
			.btn-exit {
				width: 300rpx;
				height: 80rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 2rpx 10rpx 0rpx rgba(0, 0, 0, 0.18);
				border-radius: 10rpx;
			}

			.btn-exit {
				line-height: 80rpx;
				color: #24C53E;
			}

			.btn {
				background: #24C53E;
				color: #FFFFFF;
			}
		}
	}
</style>
