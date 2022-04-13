<template>
	<view>
		<view class="fab" @click="createHouse()">
			<image src="/static/plus-circle-fill.png" class="pix"></image>
		</view>
		<view v-if="houseList.length">
			<view class="hosue-list" v-for="(house,index) in houseList" :key="index">
				<view class="house-card" @click="goToProject()">
					<view class="house-top">
						<image src="/static/house_info_icons/building.png" class="left-icon"></image>
						<text class="house-name">{{house.realEstateVO.estateName}}</text>
						<text class="house-status">待审核</text>
					</view>
					<view class="house-buttom">
						<text class="project-name"> {{house.realEstateVO.projectName}}</text>
						<text
							class="house-type">{{house.realEstateVO.building}}栋·{{house.realEstateVO.unit}}单元·{{house.realEstateVO.num}}·{{house.realEstateVO.estateType}}</text>
						<text class="house-address">{{house.realEstateVO.address}}</text>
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
				// estateId (string, optional): 房产id 或者 楼板id ,
				// estateType (integer, optional): 1-房产信息 2-楼盘信息 ,
				// roleId (string, optional): 用户角色 2-户主 3-开发商 4-驻场人员 ,
				// userId (string, optional): 驻场人员id

				let fecthParams = {}
				fecthParams.userId = uni.getStorageSync('userId')
				fecthParams.roleId = '2'
				fecthParams.estateType = 1
				console.log(JSON.stringify(fecthParams))
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', fecthParams)
				this.houseList = data.body
			},
			goTo(URL) {
				uni.navigateTo({
					url: URL
				})
			},
			goToProject() {
				console.log('click')
				this.showUToast = true
				uni.$u.sleep(800).then(() => {
					this.showUToast = false
				})

				// this.goTo('/memberpkg/house_particulars/house_particulars')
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
			}

			.house-status {
				text-align: center;
				margin-top: 36rpx;
				margin-left: 360rpx;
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
		right: 10rpx;
		bottom: 70rpx;

		.pix {
			width: 100rpx;
			height: 100rpx;
		}
	}
</style>
