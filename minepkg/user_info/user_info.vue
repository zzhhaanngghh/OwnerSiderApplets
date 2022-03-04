<template>
	<view class="container">


		<!-- 用户详情 -->
		<!-- <view class="container">
		<view class="user-info">
			<view class="form-item">
				<text class="lable">头像</text>
				<u-upload @afterRead="afterRead" @delete="deletePic" name="1" :maxCount="1" :previewFullImage="false"
					class="uploadAvator">
					<u-avatar :src="avator" class="avator"></u-avatar>
				</u-upload>
			</view>
			<view class="form-item" @click="goto('')">
				<text class="lable">昵称</text>
				<text class="content">这是昵称</text>
			</view>
			<view class="form-item">
				<text class="lable">用户ID</text>
				<text class="content">1124</text>
			</view>
			<view class="form-item">
				<text class="lable">手机号</text>
				<text class="content">{{phone}}</text>
			</view>
			<view class="form-item">
				<text class="lable"></text>
				<text class="content">未绑定</text>
			</view>
		</view>
		
	</view>
 -->
		<view class="card">
			<u-cell-group>
				<u-cell title="头像" :rightIconStyle="iconStyle" size="large">
					<block slot="right-icon">
						<u-upload @afterRead="afterRead" name="1" :maxCount="1" :previewFullImage="false"
							class="uploadAvator">
							<!-- <image :src="avator" mode="widthFix" ></image> -->
							<!-- https://cdn.uviewui.com/uview/album/noExist.jpg -->
							<u-avatar :src="avator" class="avator"></u-avatar>
						</u-upload>
					</block>
				</u-cell>
				<u-cell title="昵称" value="这是昵称" size="large" @click="goto('/minepkg/change_username/change_username')">
				</u-cell>
				<u-cell title="用户ID" value="1124" size="large"></u-cell>
				<u-cell title="手机号" value="phone" size="large"></u-cell>
				<u-cell title="会员" value="ismember" size="large"></u-cell>
			</u-cell-group>
		</view>
		<button class="btn" @click="exit()">退出登录</button>
	</view>
</template>

<script>
	import store from '@/store/store.js'
	export default {
		onLoad() {
			this.init()
		},
		data() {
			return {
				userName: '',
				phone: '',
				isMember: '',
				userId: '',
				avator: uni.getStorageSync('avator'),
			};
		},
		methods: {
			// 新增图片
			async afterRead(event) {
				const result = await this.uploadFilePromise(event.file.url)
				const temp = JSON.parse(result)
				const avatorSrc = uni.$http.baseURL + '/file/download?fileId=' + temp.body.fileId
				store.dispatch('user/setAVATOR', avatorSrc)
				this.avator = avatorSrc
				this.updateInfo(avatorSrc)
			},
			uploadFilePromise(url) {
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: 'http://note.zjut.club/file/upload', // 仅为示例，非真实的接口地址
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
			async updateInfo(url) {
				const info = {}
				info.headUrl = url
				info.phone = uni.getStorageSync('phone')
				info.userId = uni.getStorageSync('userId')
				info.userName = uni.getStorageSync('userName')
				info.wxId = uni.getStorageSync('openId')
				const {
					data: res
				} = uni.$http.post(uni.$http.baseURL + '/user/updateUserInfo', info)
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
			},
			exit() {
				uni.showModal({
					content: '是否确认退出登录？',
					cancelColor: '#E62129',
					success() {
						uni.switchTab({
							url: '/pages/mine/mine'
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		padding: 20rpx 30rpx 110rpx 30rpx;
		background-color: #efefef;
	}
	.card{
		border: 1rpx solid #EFEFEF;
		border-radius: 20rpx;
		background-color: #FFFFFF;
	}
	.btn {
		margin-top: 480rpx;
		width: 650rpx;
		height: 88rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
	}
</style>
