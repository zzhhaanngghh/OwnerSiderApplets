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
		<!-- <uni-popup ref="popup" type="share" isMaskClick="false">
			<uni-popup-share title="隐私权限声明" :content="statementData" @changLoginShow="changeLoginShow()">
			</uni-popup-share>
		</uni-popup> -->
		<u-action-sheet :show="isShow" @close="isShow = false" title="隐私权限声明" :round="10" class="statement">
			<text style="margin: 10px 20px 30px 20px; color: #303133; font-size: 15px;">{{statementData}}</text>
			<view class="btns">
				<u-button class="btn" text="不同意并退出" @click="close()"></u-button>
				<u-button class="btn" type="success" text="同意并继续" @click="agree()"></u-button>
			</view>
		</u-action-sheet>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		data() {
			return {
				isShowForm:false,
				isShow: false,
				statementData: "本人个信息保护指引将通过《用户协议》与《隐私政策》帮助你了解我们如何收集、处理个人信息。你可随时在“设置-隐私”中关闭个性化推荐权限，仅使用App基本功能。本人个信息保护指引将通过《用户协议》与《隐私政策》帮助你了解我们如何收集、处理个人信息。你可随时在“设置-隐私”中关闭个性化推荐权限，仅使用App基本功能。",
				checkout: false,

			};
		},
		onLoad() {
			this.setStatementData();
			this.getCode();
		},
		onReady() {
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
						this.isShowForm=true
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
					agreeId: 1
				})
				// console.log(res.body)
				// this.statementData=res.body
			},
			goto(url) {
				// this.userIsExist()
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
				if (res2.body.exist) {
					// if (this.checkout) {
					this.goto('/pages/login_form/login_form')
					// } else {
					// 	uni.switchTab({
					// 		url:'/pages/home/home'
					// 	})
					// }
				} else {
					if (this.checkout) {
						this.goto('/pages/member_register/member_register')
					} else {
						this.goto('/pages/guest_register/guest_register')

					}
				}
				console.log(res2.body.exist)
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
			margin-top: 302rpx;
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
			}
		}
	}
.statement{
	padding-left: 45rpx;
	padding-right: 45rpx;
	.btns {
		display: flex;
		flex-direction: row;
		// justify-content: space-around;
	
		.btn {
			// color: #00da1c;
		}
	}
}
	
</style>
