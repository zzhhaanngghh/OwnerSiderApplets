<template>
	<view class="container">
		<view class="card">
			<u-cell-group>
				<u-cell title="头像" :rightIconStyle="iconStyle" size="large">
					<block slot="right-icon">
						<u-upload @afterRead="afterRead" name="1" :maxCount="1" :previewFullImage="false"
							class="uploadAvator">
							<u-avatar :src="avatorSrc" class="avator" size="80"></u-avatar>
						</u-upload>
					</block>
				</u-cell>
				<u-cell title="昵称" :value="userName" size="large"
					@click="goto('/minepkg/change_username/change_username')">
				</u-cell>
				<u-cell title="用户ID" size="large">
					<block class="userId" slot="value">{{userId}}</block>
				</u-cell>
				<u-cell title="手机号" :value="phone" size="large"></u-cell>
				<u-cell title="会员" :value="isMember" size="large"></u-cell>
			</u-cell-group>
		</view>
		<button class="btn" @click="() => showModal = true">退出登录</button>
		<u-modal width="600rpx" content="是否确认退出登录？" :show="showModal" showCancelButton closeOnClickOverlay
			@confirm="confirm" @cancel="() => showModal = false" @close="() => showModal = false"></u-modal>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		onLoad() {
			this.init()
		},
		onShow() {
			this.avator = uni.getStorageSync('avator')
			this.userName = uni.getStorageSync('userName')
		},
		data() {
			return {
				showModal: false,
				userName: uni.getStorageSync('userName'),
				phone: uni.getStorageSync('phone'),
				isMember: uni.getStorageSync('roleId') == 1 ? '未绑定' : '已绑定',
				userId: uni.getStorageSync('userId'),
				avator: uni.getStorageSync('avator'),
				avatorSrc: '',
			};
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
			async confirm() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/user/loginOut')
				if (data.status === 0) {
					uni.setStorageSync('roleId', 0)
					uni.removeStorageSync('phone')
					uni.removeStorageSync('authCode')
					uni.switchTab({
						url: '/pages/mine/mine'
					})
				} else {
					uni.$showMsg(data.message)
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
									this.updateInfo(this.avator)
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
			async updateInfo(url) {
				const info = {}
				info.headerUrl = url
				info.password = uni.getStorageSync('password')
				info.phone = uni.getStorageSync('phone')
				info.userId = uni.getStorageSync('userId')
				info.userName = uni.getStorageSync('userName')
				info.wxId = uni.getStorageSync('openId')
				info.roleId = uni.getStorageSync('roleId')
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/user/updateUserInfo', info)
			},
			init() {
				//初始化个人信息
				this.phone = uni.getStorageSync('phone')
				this.avator = uni.getStorageSync('avator')
				this.userId = uni.getStorageSync('userId')
			},
			goto(url) {
				uni.navigateTo({
					url: url
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20rpx 30rpx 110rpx 30rpx;
		background-color: #efefef;

		/deep/ .u-modal__content {
			text-align: center;
		}
	}

	.card {
		border: 1rpx solid #EFEFEF;
		border-radius: 20rpx;
		background-color: #FFFFFF;
	}

	.btn {
		margin-top: 480rpx;
		width: 650rpx;
		line-height: 88rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
		color: #FFFFFF !important;
	}

	.userId {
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
</style>
