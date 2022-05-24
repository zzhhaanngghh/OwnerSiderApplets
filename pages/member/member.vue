<template>
	<view>
		<view class="fab" @click="createHouse()">
			<image src="/static/plus-circle-fill.png" class="pix"></image>
		</view>
		<view v-if="houseList.length">
			<view class="hosue-list" v-for="(house,index) in houseList" :key="index">
				<view class="house-card" @click="goToProject(house)">
					<view class="house-top">
						<image src="/static/house_info_icons/building.png" class="left-icon"></image>
						<text class="house-name">{{house.estateName}}</text>
						<text class="house-status">{{house._status}}</text>
					</view>
					<view class="house-buttom">
						<text class="project-name"> {{house.projectName}}</text>
						<text
							class="house-type">{{house.building}}栋·{{house.unit}}单元·{{house.num}}·{{house.estateType}}</text>
						<text class="house-address">{{house.address}}</text>
					</view>
				</view>
			</view>
		</view>
		<view class="empty" v-else>
			<u-empty mode="car" text="绑定房源信息，享会员进度跟踪服务" width="120rpx" height="103rpx"
				icon="/static/member_icons/default.png" textSize="24rpx" marginTop="378rpx">
			</u-empty>
		</view>
		<VisualModal :show="showUToast" icon="/static/checked.png" title="待审核" content="无查看权限"></VisualModal>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				pattern: {
					buttonColor: "#E62129"
				},
				houseList: [],
				showUToast: false
			};
		},
		onShow() {
			this.fecthData()
		},
		methods: {
			async fecthData() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/realEstate/realEstateList')
				if (res.status == 0) {
					let tempData = uni.$u.deepClone(res.body)
					for (let i = 0; i < tempData.length; i++) {
						let _status = "待审核"
						switch (tempData[i].reviewStatus) {
							case 2:
								_status = "已通过"
								break;
							case 3:
								_status = "未通过"
								break;
						}
						tempData[i]._status = _status
					}
					console.log(tempData)
					this.houseList = tempData
				} else {
					this.houseList = []
					uni.$showMsg(res.message)
				}

			},
			goTo(URL) {
				uni.navigateTo({
					url: URL
				})
			},
			goToProject(house) {
				if (house._status == "待审核") {
					this.showUToast = true
					uni.$u.sleep(800).then(() => {
						this.showUToast = false
					})
				} else if (house._status == "未通过") {
					this.goTo('/memberpkg/rebind_house/rebind_house?house=' + encodeURIComponent(JSON.stringify(
						house)))
				} else {
					this.goTo('/memberpkg/house_particulars/house_particulars?house=' + encodeURIComponent(JSON.stringify(
						house)))
				}

				//查看具体数据
			},
			createHouse() {
				this.goTo('/memberpkg/bind_house/bind_house')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.house-card {
		display: flex;
		flex-direction: column;
		border-radius: 20rpx;
		border: 1rpx solid #efefef;
		background: #FFFFFF;
		margin: 20rpx 30rpx 0 30rpx;

		.house-top {
			display: flex;
			flex-direction: row;
			align-items: center;

			.left-icon {
				margin-left: 20rpx;
				width: 34rpx;
				height: 31rpx;
			}

			.house-name {
				margin-left: 15rpx;
				font-size: 30rpx;
				color: #333333;
				font-weight: bold;
				width: 70%;
			}

			.house-status {
				text-align: center;
				margin-top: 36rpx;
				// margin-left: 360rpx;
				width: 120rpx;
				font-size: 24rpx;
				background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
				border-radius: 22rpx;
				color: #FFFFFF;
			}
		}

		.house-buttom {
			display: flex;
			flex-direction: column;
			margin-top: 29rpx;
			margin-left: 20rpx;
			color: #999999;
			font-size: 24rpx;

			.project-name {
				font-size: 28rpx;
				font-weight: 500;
				color: #333333;
			}

			.house-type {
				margin-top: 16rpx;

			}

			.house-address {
				margin-top: 16rpx;
				margin-bottom: 38rpx;
			}
		}
	}

	.fab {
		position: fixed;
		right: 30rpx;
		bottom: 70rpx;
		border-radius: 50%;
		background-color: #FFFFFF;

		.pix {
			width: 100rpx;
			height: 100rpx;
		}
	}
</style>
