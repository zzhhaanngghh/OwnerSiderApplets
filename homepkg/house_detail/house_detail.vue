<template>
	<!-- 芯房详情 -->
	<view class="flex-box">
		<!-- 轮播图 -->
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
			<swiper-item>
				<image src="https://s3.bmp.ovh/imgs/2022/03/527c7b7a09a18757.png" class="swiper-img"></image>
			</swiper-item>
			<swiper-item v-for="(src,index) in extra.pixs">
				<image :src="src" class="swiper-img"></image>
			</swiper-item>
		</swiper>
		<!-- 房屋简介 -->
		<view class="house-info-box">
			<view class="top-title">
				<text class="onsale">{{building.estateStatus}}</text>
				<text class="slogan">{{extra.tags}}</text>
			</view>
			<view class="house-name">{{building.floorName}}</view>
			<view class="house-price">约{{extra.priceMin}}-{{extra.priceMax}}万元/套</view>
		</view>
		<view class="info-box-ow">
			<!-- 主力户型 -->
			<advanced-lable content="主力户型"></advanced-lable>
			<view class="main-type" v-for="(house,index) in houseTypeList" :key="index">
				<view class="main-type-item">
					<image :src="house.img" class="img"></image>
					<view class="main-type-info">
						<text class="top">{{house.houseTypeName}}</text>
						<text class="content">建面约 {{house.constructionArea}} m²·{{house.estatesTags}}</text>
						<text class="price">{{house.price}}w/m²</text>
					</view>
				</view>
			</view>

			<!-- 基本信息 -->
			<advanced-lable content="基本信息"></advanced-lable>
			<view class="base-info">
				<view class="base-info-item">
					<view class="label">开盘时间</view>
					<view class="content">{{building.openingQuotation}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">物业类型</view>
					<view class="content">{{building.propertyType}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">预售证</view>
					<view class="content">{{building.preSaleCertificate}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">建筑类别</view>
					<view class="content">{{building.buildingCategory}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">装修情况</view>
					<view class="content">{{building.renovationCondition}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">项目地址</view>
					<view class="content">{{building.address}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">售楼地址</view>
					<view class="content">{{building.salesAddress}}</view>
				</view>
			</view>

			<!-- 销售信息 -->
			<advanced-lable content="销售信息"></advanced-lable>
			<view class="base-info">
				<view class="base-info-item">
					<view class="label">占地面积</view>
					<view class="content">{{building.constructionArea}}m²</view>
				</view>
				<view class="base-info-item">
					<view class="label">建筑面积</view>
					<view class="content">{{building.floorSpace}}m²</view>
				</view>
				<view class="base-info-item">
					<view class="label">产权</view>
					<view class="content">{{building.propertyType}}{{building.property}}年</view>
				</view>
				<view class="base-info-item">
					<view class="label">户数</view>
					<view class="content">{{building.houseHoldsNum}}户</view>
				</view>
				<view class="base-info-item">
					<view class="label">容积数</view>
					<view class="content">{{building.volume}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">绿化率</view>
					<view class="content">{{building.greeningRate}}%</view>
				</view>
				<view class="base-info-item">
					<view class="label">开发商</view>
					<view class="content">{{building.developerName}}</view>
				</view>
			</view>
			<!-- 建筑规划 -->
			<advanced-lable content="建筑规划"></advanced-lable>
			<view class="base-info">
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/global.png" class="icon"></image>
						<text class="label">周边商业</text>
					</view>
					<view class="content">{{building.peripheralBusiness}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/car.png" class="icon"></image>
						<text class="label">周边交通</text>
					</view>
					<view class="content">{{building.trafficAround}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/hospital.png" class="icon"></image>
						<text class="label">周边医院</text>
					</view>
					<view class="content">{{building.surroundHospitals}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/global.png" class="icon"></image>
						<text class="label">周边学校</text>
					</view>
					<view class="content">{{building.schoolAround}}</view>
				</view>
			</view>
			<!-- 联系客服 -->
			<view class="help-info">
				<view class="customer-service" @click="getIntoService()">
					<image src="/static/house_detail_icons/service.png" class="icon"></image>
					<text class="title">客服</text>
				</view>
				<button class="btn" @click="callPhone()">电话咨询</button>
			</view>
		</view>
	</view>

</template>

<script>
	export default {
		data() {
			return {
				building: {},
				floorId: '',
				extra: {},
				houseTypeList: []
			};
		},
		onLoad(options) {
			this.floorId = options.businessId
			this.getHouseDetail()
			this.getExtra()
			this.getHhouseType()
		},
		methods: {
			//转换楼盘数据
			tranferData(item) {
				this.building.address = item.base.address
				this.building.buildingCategory = item.base.buildingCategory
				this.building.openingQuotation = item.base.openingQuotation
				this.building.preSaleCertificate = item.base.preSaleCertificate
				this.building.propertyType = item.base.propertyType
				this.building.renovationCondition = item.base.renovationCondition
				this.building.salesAddress = item.base.salesAddress
				// this.building.estateStatus = item.estateStatus //todo转换
				// 0-未开售 1-在销售中 2-已售罄 ,
				switch (item.estateStatus) {
					case 0:
						this.building.estateStatus = '未开售'
						break;
					case 1:
						this.building.estateStatus = '销售中'
						break;
					case 2:
						this.building.estateStatus = '已售罄'
						break;
				}
				this.building.floorName = item.floorName

				this.building.peripheralBusiness = item.planing.peripheralBusiness
				this.building.schoolAround = item.planing.schoolAround
				this.building.surroundHospitals = item.planing.surroundHospitals
				this.building.trafficAround = item.planing.trafficAround

				this.building.constructionArea = item.sellInfo.constructionArea
				this.building.floorSpace = item.sellInfo.floorSpace
				this.building.greeningRate = item.sellInfo.greeningRate
				this.building.developerName = item.sellInfo.developerName
				this.building.houseHoldsNum = item.sellInfo.houseHoldsNum
				this.building.property = item.sellInfo.property
				this.building.volume = item.sellInfo.volume
			},
			//转换额外信息
			tranferDataExtra(item) {
				let _extra = item.imgs.splice(',')
				if (_extra.length != 0) {
					let _src = []
					for (let i = 0; i < _extra.length; i++) {
						let _pix = uni.$http.baseURL + '/file/download?fileId=' + _extra[i].fileId
						_src.push(_pix)
					}
					this.extra.pixs = _src
				}
				this.extra.tags = item.tags.replaceAll(",", '*')
				this.extra.priceMax = item.priceMax
				this.extra.priceMin = item.priceMin

			},
			//获取地产详情
			async getHouseDetail() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/estateManage/getBusinessRealEstateInfo', {
					floorId: this.floorId
				})
				if (res.status === 0) {
					this.tranferData(res.body)
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			//获取对应户型
			async getHhouseType() {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/houseTypeInfo/getBusinessEstateHouseType', {
					businessEstateId: this.floorId
				})
				if (res.status === 0) {
					// "businessRealEstateId": "string",
					//      "constructionArea": 0,
					//      "estatesTags": "string",
					//      "houseTypeId": "string",
					//      "imgId": "string",
					//      "price": 0
					let _list = []
					if (res.body.length != 0) {
						for (let i = 0; i < res.body.length.length; i++) {
							let item = {}
							item.img = uni.$http.baseURL + '/file/download?fileId=' + res.body[i].imgId
							item.price = res.body[i].price
							item.estatesTags = res.body[i].estatesTags.replaceAll(',', '*')
							item.constructionArea = res.body[i].constructionArea
							item.houseTypeName = res.body[i].houseTypeName
							_list.push(item)
						}
					}
					this.houseTypeList = _list
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			//获取额外信息
			async getExtra() {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/estateManage/getBusinessRealEstateExtraInfo', {
					estateId: this.floorId
				})
				if (res.status === 0) {
					this.tranferDataExtra(res.body)
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
			//实现轮播图预览效果
			// 设置轮播图
			callPhone() {
				uni.showActionSheet({
					itemList: ['198-1234-5678', '呼叫'],
					success: function(res) {
						if (res.tapIndex === 1) {
							uni.makePhoneCall({
								phoneNumber: '198-1234-5678'
							});
							console.log(res);
						}

					},
					fail: function(res) {
						console.log(res.errMsg);
					}
				})
			},
			getIntoService() {
				uni.navigateTo({
					url: '/minepkg/customer_service/customer_service'
				})
			}
		}
	}
</script>

<style lang="scss">
	swiper {
		height: 750rpx;

		.swiper-img {
			width: 100%;
			height: 100%;
		}
	}

	.flex-box {
		// background: #FFFFFF;
		display: flex;
		flex-direction: column;

		.info-box-ow {
			padding: 26rpx 30rpx 0 30rpx;
		}
	}

	.house-info-box {
		background: #FFFFFF;
		display: flex;
		flex-direction: column;

		.top-title {
			display: flex;
			flex-direction: row;
			font-size: 24rpx;

			.onsale {
				margin-left: 30rpx;
				border-radius: 4rpx;
				background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
				color: #FFFFFF;
				width: 60rpx;
				text-align: center;
			}

			.slogan {
				margin-left: 20rpx;
				color: #333333;
			}
		}

		.house-name {
			margin-top: 25rpx;
			margin-left: 20rpx;
			font-weight: bold;
			color: #333333;
			font-size: 28rpx;
		}

		.house-price {
			font-weight: 500;
			font-size: 28rpx;
			color: #E62129;
			margin: 20rpx 0 20rpx 20rpx;
		}
	}

	.base-info {
		margin-top: 35rpx;
		background: #FFFFFF;
		margin: 20rpx 0 20rpx 0;
		border: 1rpx solid #EBEEF5;
		border-radius: 20rpx;

		.base-info-item {
			height: 80rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 1rpx solid #EBEEF5;
			font-size: 28rpx;
			font-weight: 500;

			.label {
				margin-left: 20rpx;
				color: #333333;
				width: 160rpx;

			}

			.content {
				margin-left: 60rpx;
				color: #999999;
			}
		}

		.base-info-item-plus {
			display: flex;
			flex-direction: column;
			padding: 30rpx 20rpx;
			border-bottom: 1rpx solid #EBEEF5;

			.top {
				display: flex;
				flex-direction: row;
				margin-bottom: 25rpx;

				.icon {
					width: 30rpx;
					height: 30rpx;
				}

				.label {
					margin-left: 15rpx;
					font-size: 24rpx;
				}
			}
		}
	}

	.help-info {
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-bottom: 16rpx;

		.customer-service {
			display: flex;
			flex-direction: column;
			margin-left: 35rpx;

			.icon {
				width: 35rpx;
				height: 35rpx;
			}

			.title {
				font-size: 22rpx;
			}
		}

		.btn {
			margin-right: 0;
			color: #FFFFFF;
			border-radius: 80rpx;
			width: 360rpx;
			background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		}
	}

	.main-type {
		background: #FFFFFF;
		margin: 20rpx 0 20rpx 0;
		border: 2rpx solid #EBEEF5;
		border-radius: 20rpx;

		.main-type-item {
			display: flex;
			flex-direction: row;
			padding: 20rpx;

			.img {
				width: 180rpx;
				height: 180rpx;
				border: 1rpx solid #EBEEF5;
				border-radius: 20rpx;
			}

			.main-type-info {
				margin-left: 30rpx;
				display: flex;
				flex-direction: column;

				.top {
					align-self: flex-start;
					color: #333333;
					font-size: 30rpx;
				}

				.content {
					margin-top: 22rpx;
					color: #999999;
					font-size: 24rpx;
				}

				.price {
					margin-top: 40rpx;
					color: #E62129;
				}
			}

		}
	}
</style>
