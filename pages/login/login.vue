<template>
	<view class="container">
		<image src="/static/login_icons/logo.png" class="logo"></image>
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
		<u-action-sheet :closeOnClickOverlay="false" :show="isShow" @close="isShow = false" title="隐私权限声明" :round="10" class="statement">
			<u-parse :content="statementData"></u-parse>
			<view class="btns">
				<!-- <u-button class="btn" text="不同意并退出" @click="close()">退出程序</u-button> -->
				<navigator class="btn-exit" open-type="exit" target="miniProgram">不同意并退出</navigator>
				<button class="btn" @click="agree()">同意并继续</button>
			</view>
		</u-action-sheet>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		data() {
			return {
				isShowForm: false,
				isShow: false,
				statementData: "",
				checkout: false,
			};
		},
		onLoad() {
			this.setStatementData();
			this.getCode();
		},
		onReady() {
			console.log("userName:" + uni.getStorageSync("userName"))
			// if (uni.getStorageSync("userName")) {
			// 	this.isShow = false
			// 	this.agree()
			// } else {
			// 	this.isShow = true
			// }
			this.isShow = true
		},
		methods: {
			getUserInfo() {
				uni.getUserProfile({
					desc: "获取用户信息",
					complete: (res) => {
						if (res.errMsg === "getUserProfile:fail auth deny") return uni.showToast({
							title: "授权失败!",
							duration: 1500,
							icon: "error"
						})
						this.isShowForm = true
						store.dispatch('user/setUserName', res.userInfo.nickName)
						console.log(res.userInfo)
					}
				})
			},
			agree() {
				this.close()
				this.getUserInfo()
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
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/userAgreement', {
					agreeId: 'dnyavfunwtbhhegovkxyxoudbxexnpwhvgovphhvziazblvptgcyuqsetxggoukr'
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
				} = await uni.$http.get(uni.$http.baseURL + '/user/getOpenId', {
					code: code
				})
				store.dispatch('user/setOpenID', res.body)
				const {
					data: res2
				} = await uni.$http.get(uni.$http.baseURL + '/user/isExist', {
					wxId: res.body
				})
				if (res2.status === 0) {
					if (res2.body.exist) {
						this.goto('/homepkg/login_form/login_form')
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
			guestInto() {
				this.getCode();
				this.checkout = false
				const code = store.getters['user/code']
				// console.log('设置的code：' + code)
				this.tranferOpenId(code)
			},
			memberInto() {
				this.getCode();
				this.checkout = true
				const code = store.getters['user/code']
				this.tranferOpenId(code)

			},
			close() {
				this.isShow = false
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

			.btn,.btn-exit {
				width: 300rpx;
				height: 80rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 2rpx 10rpx 0rpx rgba(0, 0, 0, 0.18);
				border-radius: 10rpx;
			}
			.btn-exit{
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
