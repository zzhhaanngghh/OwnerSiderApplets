<template>
	<view class="container">
		<u-steps :current="current" dot activeColor="#ee0013" class="step">
			<u-steps-item title="基本信息"></u-steps-item>
			<u-steps-item title="房源信息"></u-steps-item>
			<u-steps-item title="进入审批"></u-steps-item>
		</u-steps>
		<view class="content">
			<view v-show="current === 0">
				<!-- <register-form @sumbit="submit" :btn_title="btn_title" @nextpage="nextPage"></register-form> -->
				<view class="register-form-container">
					<view class="avatar">
						<u-upload @afterRead="afterRead" :multiple="true" name="2" @delete="deletePic"
							:fileList="fileList" :maxCount="1" :previewFullImage="false" width="204" height="204">
							<image :src="defaultAvator" mode="widthFix"
								style="width: 204rpx;height: 204rpx; border-radius: 50%;"></image>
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
						<button class="form-btn" @click="formSubmit">下一页</button>
					</view>
				</view>
			</view>
			<view v-show="current === 1">
				<bind-house-form @click="()=>current=2"></bind-house-form>
			</view>
			<view v-show="current === 2">
				<button @click="intoHome" class="house-btn-sumbit intohome">完成</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				current: 0,
				userName: '',
				phone_num: uni.getStorageSync('phone'),
				defaultAvator: '/static/avator_icons/avator-default.png',
				avatorId: '',
				fileList: []
			};
		},
		methods: {
			deletePic(event) {
				this.fileList.splice(event.index, 1)
			},
			//返回图片地址
			getSrc(id) {
				if (typeof id == undefined || id == null || id == '') {
					return
				}
				let _src = uni.$http.baseURL + '/file/download?fileId=' + id
				return _src
			},
			// 新增图片
			async afterRead(event) {
				// 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
				console.log(event)
				let lists = [].concat(event.file)
				let fileListLen = this.fileList.length
				lists.map((item) => {
					this.fileList.push({
						...item,
						status: 'success',
						message: ''
					})
				})
				for (let i = 0; i < lists.length; i++) {
					const result = await this.uploadFilePromise(lists[i].url)
					const temp = JSON.parse(result)
					this.avatorId = temp.body.fileId
					let item = this.fileList[fileListLen]
					this.fileList.splice(fileListLen, 1, Object.assign(item, {
						status: 'success',
						message: '',
						urlId: temp.body.fileId
					}))
					fileListLen++
				}
				console.log(this.fileList)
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
							resolve(res.data)
						}
					});
				})
			},
			formSubmit() {
				const formData = {}
				formData.userName = this.userName
				formData.headerUrl = this.avatorId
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
					this.autoLogin(res.body)
				} else {
					uni.$showMsg(res.message)
				}
			},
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
									console.log(res.body)
									if (res.data.body) {
										_this.phone_num = res.data.body
									}
								},
								fail(res) {
									uni.$showMsg(res.data.message)
								}
							})
						} else {
							console.log('获取失败！' + res.errMsg)
						}
					}
				})
				// const {
				// 	data: res
				// } = await uni.$http.get(uni.$http.baseURL + '/user/getPhoneByCode2', {
				// 	code: e.detail.code
				// })
				// if (res.status === 0) {
				// 	if (res.body) this.phone_num = res.body
				// } else {
				// 	uni.$showMsg(res.message)
				// }
			},
			async autoLogin(resObject) {
				let logininfo = resObject
				let _push_form = {}
				_push_form.phone = logininfo.phone
				_push_form.wxId = logininfo.wxId
				_push_form.password = ''
				_push_form.userType = '1'
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/login', _push_form)
				if (res.status === 0) {
					uni.setStorageSync('authCode', res.body.authCode)
					this.current = 1
				} else {
					uni.$showMsg('自动登录失败！')
				}
			},
			intoHome() {
				uni.switchTab({
					url: "/pages/home/home"
				})
			}
		},
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		background-color: #f5f5f5;
		height: 100%;

		.step {
			margin-top: 10rpx;
			background-color: #f5f5f5;

			.u-steps-item {

				font-weight: 500;
				font-size: 24rpx;
			}
		}

		.content {
			background: #F5F5F5;

		}
	}

	.house-btn-sumbit {
		margin: 80rpx 95rpx 93rpx 95rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
	}

	.intohome {
		margin-top: 860rpx;
		color: #FFFFFF;
	}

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

		// /deep/ .u-upload__wrap__preview__image {
		// 	border-radius: 50%;
		// }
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
