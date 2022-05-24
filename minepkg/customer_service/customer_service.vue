<template>
	<view class="container">
		<picker @change="bindPickerChange" mode="selector" :range="columns" :value="index" range-key="title">
			<view class="form-item">
				<view>{{getValue()}}</view>
			</view>
		</picker>
		<view class="form-card" v-for="(user,index) in userList">
			<view class="form-cell">
				<text class="title">驻场人员名称：</text>
				<text class="value">{{user.userName}}</text>
			</view>
			<view class="form-cell">
				<text class="title">驻场人员手机号：</text>
				<button class="btn value" style="color:darkgreen;"
					@click="callPhone(user.phone)">{{user.phone}}</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad(e) {this.fetchProjectList()},
		data() {
			return {
				notSelected: true,
				columns: [{
					title: '一个',
					partId: 'dasds'
				}, {
					title: '二个',
					partId: 'dasds'
				}],
				estateId: "",
				estateType: 2,
				project: '',
				index: 0,
				userName: "测试",
				phone: "13333333330",
				userList: []
				
			};
		},
		methods: {
			getValue() {
				let select = this.notSelected ? '请先选择项目！' : this.columns[this.index].title
				return select
			},
			bindPickerChange: function(e) {
				this.notSelected = false
				this.index = e.detail.value
				console.log(e.detail)
				this.fetchResident()
			},
			//获取项目列表
			async fetchProjectList() {
				let form = {
					estateType: 2,
					roleId: "2",
					userId: uni.getStorageSync('userId')
				}
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', form)
				let temp = []
				if (data.status === 0) {
					for (let i = 0; i < data.body.length; i++) {
						let item = data.body[i]
						let _data = {}
						_data.title = item.businessRealEstateVO.floorName
						_data.estateId = item.businessRealEstateVO.floorId
						temp.push(_data)
					}
					this.columns = temp
				}
			},
			//获取项目列表
			async fetchResident() {
				let form = {
					estateType: 2,
					estateId: this.columns[this.index].estateId
				}
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/getResidentInfoList', form)
				let temp = []
				if (data.status === 0) {
					this.phone = data.body.phone
					this.userName = data.body.userName
				}
			},
			callPhone(p) {
				let _phone = p.slice(0, 3) + '-' + p.slice(3, 7) + '-' + p.slice(7, p.length)
				uni.showActionSheet({
					itemList: [_phone, '呼叫'],
					success: function(res) {
						if (res.tapIndex === 1) {
							uni.makePhoneCall({
								phoneNumber: _phone
							});
							console.log(res);
						}

					},
					fail: function(res) {
						console.log(res.errMsg);
					}
				})
			},
		}

	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 50rpx 30rpx 30rpx 30rpx;

		.form-item {
			display: flex;
			flex-direction: row;
			justify-content: center;
			align-items: center;
			text-align: center;
			margin-bottom: 88rpx;
			width: 500rpx;
			height: 88rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;
		}

		.form-card {
			display: flex;
			flex-direction: column;
			// align-items: center;
			width: 560rpx;
			height: 500rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
			border-radius: 44rpx;

			.form-cell {
				height: 176rpx;
				margin-top: 30rpx;
				margin-left: 30rpx;
				display: flex;
				flex-direction: column;
				font-size: 32rpx;
				color: #666666;

				.title {
					line-height: 88rpx;
				}

				.value {
					line-height: 88rpx;
					text-align: center;
				}
			}
		}
	}
</style>
