<template>
	<!-- 芯房详情 -->
	<view class="flex-box">
		<!-- 轮播图 -->
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
			<swiper-item v-for="(src,index) in pixs" :key="index">
				<image :src="getSrc(src)" class="swiper-img" @tap="previewImage(index)"></image>
			</swiper-item>
		</swiper>
		<!-- 房屋简介 -->
		<view class="house-info-box">
			<view class="top-title">
				<text class="onsale">{{estateStatus}}</text>
				<text class="slogan">{{tags}}</text>
			</view>
			<view class="house-name">{{floorName}}</view>
			<view class="house-price">约{{priceMin}}-{{priceMax}}万元/套</view>
		</view>
		<view class="info-box-ow">
			<!-- 主力户型 -->
			<advanced-lable content="主力户型"></advanced-lable>
			<view class="main-type" v-for="(house,index) in houseTypeList" :key="index">
				<view class="main-type-item">
					<image :src="getSrc(house.imgId)" class="img"></image>
					<view class="main-type-info">
						<text class="top">{{house.houseTypeNme}}</text>
						<text class="content">建面约{{house.constructionArea}}m²·{{house.estatesTags}}</text>
						<text class="price">{{house.price}}w/m²</text>
					</view>
				</view>
			</view>

			<!-- 基本信息 -->
			<advanced-lable content="基本信息"></advanced-lable>
			<view class="base-info">
				<view class="base-info-item">
					<view class="label">开盘时间</view>
					<view class="content">{{openingQuotation}}</view>
				</view>
				<!-- <view class="base-info-item">
					<view class="label">物业类型</view>
					<view class="content">{{propertyType}}</view>
				</view> -->
				<!-- <view class="base-info-item">
					<view class="label">预售证</view>
					<view class="content">{{preSaleCertificate}}</view>
				</view> -->
				<view class="base-info-item">
					<view class="label">建筑类别</view>
					<view class="content">{{buildingCategory}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">装修情况</view>
					<view class="content">{{renovationCondition}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">项目地址</view>
					<view class="content">{{address}}</view>
				</view>
				<view class="base-info-item">
					<view class="label">售楼地址</view>
					<view class="content">{{salesAddress}}</view>
				</view>
			</view>

			<!-- 销售信息 -->
			<advanced-lable content="销售信息"></advanced-lable>
			<view class="base-info">
				<view class="base-info-item">
					<view class="label">占地面积</view>
					<view class="content">{{constructionArea}}m²</view>
				</view>
				<view class="base-info-item">
					<view class="label">建筑面积</view>
					<view class="content">{{floorSpace}}m²</view>
				</view>
				<view class="base-info-item">
					<view class="label">产权</view>
					<view class="content">{{property}}年</view>
				</view>
				<view class="base-info-item">
					<view class="label">户数</view>
					<view class="content">{{houseHoldsNum}}户</view>
				</view>
				<!-- <view class="base-info-item">
					<view class="label">容积数</view>
					<view class="content">{{volume}}</view>
				</view> -->
				<view class="base-info-item">
					<view class="label">绿化率</view>
					<view class="content">{{greeningRate}}%</view>
				</view>
				<view class="base-info-item">
					<view class="label">开发商</view>
					<view class="content">{{propertyName}}</view>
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
					<view class="content">{{peripheralBusiness}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/car.png" class="icon"></image>
						<text class="label">周边交通</text>
					</view>
					<view class="content">{{trafficAround}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/hospital.png" class="icon"></image>
						<text class="label">周边医院</text>
					</view>
					<view class="content">{{surroundHospitals}}</view>
				</view>
				<view class="base-info-item-plus">
					<view class="top">
						<image src="/static/house_detail_icons/global.png" class="icon"></image>
						<text class="label">周边学校</text>
					</view>
					<view class="content">{{schoolAround}}</view>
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
				houseTypeList: [],
				address: "",
				buildingCategory: "",
				openingQuotation: "",
				preSaleCertificate: "",
				propertyType: "",
				renovationCondition: "",
				salesAddress: "",
				estateStatus: 0,
				floorId: "",
				floorName: "",
				peripheralBusiness: "",
				schoolAround: "",
				surroundHospitals: "",
				trafficAround: "",
				constructionArea: 0,
				developerId: "",
				developerName: "",
				floorSpace: 0,
				greeningRate: 0,
				houseHoldsNum: 0,
				property: "",
				volume: 0,
				priceMin: 0,
				priceMax: 0,
				tags: '',
				pixs: [],
				propertyName: '',
				connectPhone: ""
			};
		},
		onLoad(options) {
			this.floorId = options.id
			this.getHouseDetail()
			this.getExtra()
			this.getHhouseType()
		},
		methods: {
			//预览轮播图
			previewImage: function(index) {
				let pixSrcs = []
				for (let i = 0; i < this.pixs.length; i++) {
					let element = this.getSrc(this.pixs[i])
					pixSrcs.push(element)
				}
				//uniapp预览轮播图
				uni.previewImage({
					current: index, //预览图片的下标
					urls: pixSrcs //预览图片的地址，必须要数组形式，如果不是数组形式就转换成数组形式就可以
				})
			},
			//转换楼盘数据
			tranferData(ks) {
				let item = JSON.parse(ks)
				console.log("item")
				console.log(item)
				this.address = item.base.address
				this.buildingCategory = item.base.buildingCategory
				this.openingQuotation = item.base.openingQuotation
				this.preSaleCertificate = item.base.preSaleCertificate
				this.propertyType = item.base.propertyType
				this.renovationCondition = item.base.renovationCondition
				this.salesAddress = item.base.salesAddress
				// this.estateStatus = item.estateStatus //todo转换
				// 0-未开售 1-在销售中 2-已售罄 ,
				switch (item.estateStatus) {
					case 0:
						this.estateStatus = '未开售'
						break;
					case 1:
						this.estateStatus = '销售中'
						break;
					case 2:
						this.estateStatus = '已售罄'
						break;
				}
				this.floorName = item.floorName

				this.peripheralBusiness = item.planing.peripheralBusiness
				this.schoolAround = item.planing.schoolAround
				this.surroundHospitals = item.planing.surroundHospitals
				this.trafficAround = item.planing.trafficAround

				this.propertyName = item.propertyName
				this.constructionArea = item.sellInfo.constructionArea
				this.floorSpace = item.sellInfo.floorSpace
				this.greeningRate = item.sellInfo.greeningRate
				this.developerName = item.sellInfo.developerName
				this.houseHoldsNum = item.sellInfo.houseHoldsNum
				this.property = item.sellInfo.property
				this.volume = item.sellInfo.volume
			},
			getSrc(id) {
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			//转换额外信息
			// tranferDataExtra(it) {
			// 	let item = JSON.parse(it)


			// },
			//获取地产详情
			async getHouseDetail() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/estateManage/getBusinessRealEstateInfo', {
					floorId: this.floorId
				})
				let _d = JSON.stringify(res.body)
				if (res.status === 0) {
					this.tranferData(_d)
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
				} = await uni.$http.get(uni.$http.baseURL + '/houseTypeInfo/getBusinessEstateHouseType', {
					businessEstateId: this.floorId
				})
				if (res.status === 0) {
					let _list = JSON.parse(JSON.stringify(res.body))

					if (_list.length != 0) {
						for (let i = 0; i < _list.length.length; i++) {
							_list[i].price = _list[i].price
							_list[i].estatesTags = _list[i].estatesTags.replaceAll(',', '·')
						}
					}
					console.log(_list)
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
				} = await uni.$http.get(uni.$http.baseURL + '/estateManage/getBusinessRealEstateExtraInfo', {
					estateId: this.floorId
				})
				if (res.status === 0) {
					let _t = res.body
					let _extra = _t.imgs.split(',')
					if (_extra.length != 0) {
						this.pixs = _extra
					}
					console.log(this.pixs)
					let _tags = []
					for (let i = 0; i < _t.tagList.length; i++) {
						_tags.push(_t.tagList[i].value)
					}
					let _string = _tags.toString()
					this.tags = _string.replaceAll(",", '·')
					this.priceMax = _t.priceMax
					this.priceMin = _t.priceMin
					this.connectPhone = _t.attributes.phone
				} else {
					uni.$showMsg(res.message)
				}
			},
			//实现轮播图预览效果
			// 设置轮播图
			callPhone() {
				uni.showActionSheet({
					itemList: [this.connectPhone, '呼叫'],
					success: function(res) {
						if (res.tapIndex === 1) {
							uni.makePhoneCall({
								phoneNumber: this.connectPhone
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
		padding-top: 20rpx;

		.top-title {
			display: flex;
			flex-direction: row;
			font-size: 24rpx;

			.onsale {
				margin-left: 30rpx;
				border-radius: 4rpx;
				background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
				color: #FFFFFF;
				width: 100rpx;
				text-align: center;
			}

			.slogan {
				margin-left: 20rpx;
				color: #333333;
				lines: 1;
				text-overflow: ellipsis;
				width: 400rpx;
				overflow: hidden;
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
					lines: 1;
					text-overflow: ellipsis;
					width: 400rpx;
					overflow: hidden;
				}

				.price {
					margin-top: 40rpx;
					color: #E62129;
				}
			}

		}
	}
</style>
