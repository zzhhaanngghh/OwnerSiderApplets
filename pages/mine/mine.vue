<template>
	<view class="container">
		<!-- 我的 -->
		<u-navbar title="我的" leftIconSize='0' bgColor="transparent" titleStyle="color:'#000000'">
		</u-navbar>
		<view class="user-info">
			<u-avatar :src="avatorSrc" :size="'124rpx'" @click="goto('/minepkg/user_info/user_info')"></u-avatar>
			<!-- <image :src="avatorSrc" class="user-avator"></image> -->
			<view class="info-box">
				<text class="user-name">{{userInfo.userName}}</text>
				<text class="user-id">{{userInfo.userId}}</text>
			</view>
		</view>
		<view class="card">
			<u-cell size="large" :iconStyle="iconStyle" title="公建芯造" isLink icon="/static/mine_icons/building.png"
				@click="goto('/minepkg/public_building/public_building')">
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="房屋芯造" isLink icon="/static/mine_icons/house.png"
				@click="goto('/minepkg/house_building/house_building?type=0')">
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="客服中心" isLink icon="/static/mine_icons/service.png"
				@click="goto('/minepkg/mine_service/mine_service')">
			</u-cell>
			<!-- <u-cell size="large" :iconStyle="iconStyle" title="客服中心" isLink icon="/static/mine_icons/service.png"
				@click="goto('/minepkg/customer_service/customer_service')">
			</u-cell> -->
			<u-cell v-if="showPwd()" size="large" :iconStyle="iconStyle" title="修改密码" isLink
				icon="/static/mine_icons/pwd.png" @click="goto('/minepkg/change_password/change_password')">
			</u-cell>
		</view>
		<view class="follow-me" v-if="showFollowCard">
			<image src="/static/login_form_icons/logo.png" class="logo"></image>
			<view class="content">
				<text class="name">公众号名称：爱芯房</text>
				<text class="summary" @click="showDetails()">{{copyText}}</text>
			</view>
			<button type="default" class="follow" @click="followWechat">关注</button>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad() {
			this.checkLogin()
		},
		onReady() {
			//查询是否已经关注公众号
		},
		onShow() {
			this.checkLogin()
		},
		data() {
			return {
				copyText: '公众号简介：爱芯房是采用O2O发展模式，整个系统包含小业主小程序，客户小程序和工程管理人员app，体现为通过助力整个产品营造链的品质提升，在工程营造的全过程中，实时可以让业主和客户真正参与其中，达到助力营销和提升业主参与度和满意度的效果',
				showFollowCard: true,
				userInfo: {
					userName: '',
					userId: ''
				},
				avatorSrc: '',
				iconStyle: {
					width: '40rpx',
					height: '40rpx'
				}
			};
		},
		methods: {
			showDetails() {
				uni.showModal({
					title: '公众号简介',
					content: "爱芯房是采用O2O发展模式，整个系统包含小业主小程序，客户小程序和工程管理人员app，体现为通过助力整个产品营造链的品质提升，在工程营造的全过程中，实时可以让业主和客户真正参与其中，达到助力营销和提升业主参与度和满意度的效果",
					confirmColor: '#0bc183',
					confirmText: '知道了',
					showCancel: false
				})
			},
			showPwd() {
				let result = uni.getStorageSync('roleId') == 2
				return result
			},
			followWechat() {
				this.showFollowCard = false
				uni.navigateTo({
					url: "/minepkg/follow/follow"
				})
				//跳转到关注公众号
			},
			checkLogin() {
				if (uni.getStorageSync('roleId') == 1 || uni.getStorageSync('roleId') == 2) {
					this.getUserInfo()
				} else {
					this.userInfo.userName = '去登录'
					this.userInfo.userId = '-'
					this.avatorSrc = ''
				}
			},
			//获取用户信息并存着
			async getUserInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getUserInfo')
				if (res.status === 0) {
					uni.setStorageSync('avator', res.body.headerUrl)
					uni.setStorageSync('phone', res.body.phone)
					uni.setStorageSync('userId', res.body.userId)
					uni.setStorageSync('userName', res.body.userName)
					let ids = res.body.roleIds
					if (ids.includes('1')) {
						uni.setStorageSync('roleId', 1)
					} else if (ids.includes('2')) {
						uni.setStorageSync('roleId', 2)
					}
					uni.setStorageSync('password', res.body.password)
					this.avatorSrc = uni.$http.baseURL + '/file/download?fileId=' + res.body.headerUrl
					this.userInfo.userName = res.body.userName
					this.userInfo.userId = res.body.userId
					console.log("获取用户信息成功")
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			goto(url) {
				if (uni.getStorageSync('roleId') == 0) {
					uni.navigateTo({
						url: '/homepkg/login_form/login_form'
					})
					return
				}
				uni.navigateTo({
					url: url
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		position: relative;
		padding: 0;

		&::before {
			content: '';
			display: box;
			width: 100%;
			background-image: url('https://app.aixinfang.vip/file/download?fileId=gafegxwtnlszztsdshhgbbcixtiyazxxusbxmknuwcyicbydrpngmnqexkbpoyyf');
			height: 548rpx;
			position: absolute;
			border-radius: 0 0 50% 50%;
			z-index: -1;
		}
	}

	.user-info {
		display: flex;
		margin-top: 120rpx;
		margin-left: 28rpx;
		flex-direction: row;

		.info-box {
			display: flex;
			flex-direction: column;
			margin-top: 26rpx;
			margin-left: 21rpx;
			text-align: left;
			color: #FFFFFF;
			font-weight: 500;

			.user-name {
				font-size: 32rpx;
			}

			.user-id {
				font-size: 28rpx;
				width: 400rpx;
				overflow: hidden;
				/* #ifndef APP-NVUE */
				white-space: nowrap;
				text-overflow: ellipsis;
				/* #endif */
				/* #ifdef APP-NVUE */
				lines: 1;
				text-overflow: ellipsis;
				/* #endif */
			}
		}

	}

	.follow-me {
		height: 200rpx;
		background: #FFFFFF;
		margin: 20rpx 30rpx 0 30rpx;
		border-radius: 20rpx;
		border: 2rpx solid #efefef;
		display: flex;
		flex-direction: row;
		height: 200rpx;
		align-items: center;

		.logo {
			margin-left: 35rpx;
			width: 89rpx;
			height: 109rpx;
		}

		.content {
			display: flex;
			flex-direction: column;
			margin-left: 60rpx;
			color: #333333;

			.name {
				align-items: flex-start;
				font-size: 30rpx;
				font-weight: bold;
			}

			.summary {
				align-items: flex-end;
				font-size: 24rpx;
				font-weight: 500;
				width: 300rpx;
				overflow: hidden;
				/* #ifndef APP-NVUE */
				white-space: nowrap;
				text-overflow: ellipsis;
				/* #endif */
				/* #ifdef APP-NVUE */
				lines: 1;
				text-overflow: ellipsis;
				/* #endif */
			}

		}

		.follow {
			font-size: 24rpx;
			font-weight: 500;
			margin-right: 20rpx;
			width: 120rpx;
			color: #FFFFFF;
			background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
			border-radius: 22rpx;
		}
	}

	.card {
		z-index: 1;
		border: 5rpx solid #EFEFEF;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin-bottom: 40rpx;
		margin: 44rpx 30rpx 0 30rpx;
	}

	.container /deep/ .uni-navbar--border {
		border-bottom-style: none;
	}

	.container /deep/ .uni-nav-bar-text {

		font-size: 36rpx;
	}
</style>
