<template>
	<!-- 登记表单 -->
	<view>
		<view class="register-form-container">
			<view class="avatar">
				<u-upload @afterRead="afterRead" name="2" :maxCount="1" :previewFullImage="false">
					<u-avatar :src="avator" size="204" class="avatorimg" mode="widthFix"></u-avatar>
				</u-upload>
				<image src="/static/avator_icons/pix-small.png" class="slot-icon"></image>
			</view>
			<view class="form-item ">
				<view class="title">姓名:</view>
				<input class="form-input" name="userName" v-model="userName" placeholder="请输入真实姓名" />
			</view>
			<view class="form-item ">
				<view class="title">手机号码:</view>
				<button class="form-phone" open-type="getPhoneNumber"
					@getphonenumber="decryptPhoneNumber">{{phone_num}}</button>
			</view>
			<view class="form-item">
				<button class="form-btn" @click="formSubmit">{{btn_title}}</button>
			</view>
		</view>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		name: "register-form",
		props: {
			btn_title: {
				type: String,
				default: "完成"
			}
		},
		data() {
			return {
				userName: '',
				phone_num: '请授权手机号',
				avator: '/static/avator_icons/avator-default.png'
			};
		},
		methods: {
			// 新增图片
			async afterRead(event) {
				// console.log(event)
				const result = await this.uploadFilePromise(event.file.url)
				const temp = JSON.parse(result)
				console.log(temp.body.fileId)
				store.dispatch('user/setAVATOR', temp.body.fileId)
				this.avator = uni.$http.baseURL + '/file/download?fileId=' + temp.body.fileId
				// this.updateInfo(temp.body.fileId)
			},
			uploadFilePromise(url) {
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: uni.$http.baseURL + '/file/upload', // 仅为示例，非真实的接口地址
						filePath: url,
						name: 'file',
						formData: {
							'fileType': 1
						},
						success: (res) => {
							setTimeout(() => {
								resolve(res.data)
							}, 1000)
						}
					});
				})
			},
			formSubmit() {
				const formData = {}
				formData.userName = this.userName
				formData.headUrl = uni.getStorageSync('avator')
				formData.phone = this.phone_num
				formData.password = ''
				formData.wxId = uni.getStorageSync('openId')
				formData.roleId = this.btn_title === "完成" ? '1' : '2'
				if (this.userName == '') {
					uni.showToast({
						title: "姓名不能为空",
						icon: "error"
					})
					return false
				} else if (this.phone_num == '请授权手机号') {
					uni.showToast({
						title: "请授权手机号",
						icon: "error"
					})
					return false
				} else {
					this.pushData(formData)
				}


			},
			async pushData(form) {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/registerUser', form)
				if (res.status === 0) {
					uni.setStorageSync('userRegiser', JSON.stringify(res.body))
					if (this.btn_title === "下一页") {
						//TODO:调用注册会员接口
						this.$emit("nextpage")
					}
					if (this.btn_title === "完成") {
						//TODO:调用注册游客接口
						uni.switchTab({
							url: "/pages/home/home"
						})
					}
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			async decryptPhoneNumber(e) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getPhoneByCode', {
					code: e.detail.code
				})
				if (res.status === 0) {
					if (res.body) this.phone_num = res.body
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			}
		}
	}
</script>

<style lang="scss">
	.register-form-container {
		display: flex;
		flex-direction: column;
	}

	.avatar {
		margin-left: 273rpx;
		margin-right: 273rpx;
		margin-top: 150rpx;
		display: flex;
		justify-content: flex-end;
		align-items: flex-end;

		.avatorimg {
			width: 204rpx;
			height: 204rpx;
		}

		.slot-icon {
			height: 50rpx;
			width: 50rpx;
			margin-right: 7rpx;
			margin-bottom: 22rpx;
			position: absolute;
		}
	}

	.form-item {
		margin-top: 40rpx;
		padding-left: 95rpx;
		padding-right: 95rpx;
		color: #999999;

		.title {
			font-size: 28rpx;
			font-weight: bold;
			color: #333333;
			margin-bottom: 30rpx;
		}

		.form-phone,
		.form-input {
			padding-left: 60rpx;
			line-height: 88rpx;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
			border-color: transparent;
			font-size: 28rpx;
			color: #999999;
		}

		.form-input {
			background: #FFFFFF;
			height: 88rpx;
		}

		.form-btn {
			color: #FFFFFF;
			height: 88rpx;
			margin-top: 100rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}

		.form-phone {
			display: inline-flexbox;
			text-align: left;
		}
	}
</style>
