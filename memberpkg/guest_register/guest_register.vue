<template>
	<view class="register-form-container">
		<view class="avatar">
			<u-upload @afterRead="afterRead" name="2" :maxCount="1" :previewFullImage="false">
				<u-avatar :src="avatorSrc" size="204" class="avatorimg" mode="widthFix"></u-avatar>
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
			<button class="form-btn" @click="formSubmit">完成</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				userName: '',
				phone_num: uni.getStorageSync('phone'),
				avator: '',
				avatorSrc: '',
				
			}
		},
		watch: {
			avatorSrc: {
				immediate: true,
				handler(newVal) {
					this.avatorSrc = newVal
				}
			}
		},
		methods: {
			//返回图片地址
			getSrc(ids) {
				if (typeof ids == undefined || ids == null || ids == '') {
					return
				}
				let idArray = ids.split(',')
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			// 新增图片
			afterRead(event) {
				// console.log(event)
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: uni.$http.baseURL + '/file/upload', // 仅为示例，非真实的接口地址
						filePath: event.file.url,
						name: 'file',
						formData: {
							'fileType': 1
						},
						success: (res) => {
							console.log(res)
							if (res.statusCode == 200) {
								let {
									data
								} = res

								let _data = JSON.parse(data)
								console.log(_data)
								if (_data.status == 0) {
									uni.setStorageSync('avator', _data.body.fileId)
									this.avator = _data.body.fileId
									this.avatorSrc = this.getSrc(this.avator)
									
								} else {
									uni.$showMsg(_data.message)
								}
							} else {

							}
							// resolve(res.data)
						}
					});
				})
			},
			formSubmit() {
				const formData = {}
				formData.userName = this.userName
				formData.headerUrl = uni.getStorageSync('avator')
				formData.phone = this.phone_num
				formData.password = ''
				formData.wxId = uni.getStorageSync('openId')
				formData.roleId = '1'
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
					uni.switchTab({
						url: "/pages/home/home"
					})
				} else {
					uni.$showMsg(res.message)
				}
			},
			async decryptPhoneNumber(e) {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getPhoneByCode2', {
					code: e.detail.code
				})
				if (res.status === 0) {
					if (res.body) this.phone_num = res.body
				} else {
					uni.$showMsg(res.message)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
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
