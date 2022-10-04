<template>
	<!-- 芯房item -->
	<view class="houses-item" @click="goto(houses)">
		<!-- 房屋左侧图标区域 -->
		<view class="houses-item-left">
			<image :src="getSrc(houses.image)" class="houses-pic"></image>
		</view>
		<!-- 房屋右侧信息区域 -->
		<view class="houses-item-right">
			<view class="top-title">
				<text class="onsale">{{houses.status}}</text>
				<text class="slogan">{{houses.tags.replaceAll(',','·')}}</text>
			</view>
			<view class="houses-name">{{houses.projectName}}</view>
			<!-- <view class="houses-info">{{houses.info}}</view> -->
			<!-- <view class="houses-price">{{houses.price}}万元/套</view> -->
			<!-- <view class="houses-name">轻松之都</view> -->
			<view class="houses-info">{{houses.estateType}}/{{houses.constructionArea}}m²/{{houses.address}}</view>
			<view class="houses-price">{{houses.price}}万元/套</view>
		</view>
	</view>
</template>

<script>
	import _ from "lodash"

	export default {
		name: "houses-list-item",
		props: {
			houses: {
				type: Object,
				default: {}
			}
		},
		data() {
			return {};
		},
		onReady() {
			// console.log(this.houses)
		},
		methods: {
			getValue(value) {
				return value
			},
			getSrc(_t) {
				if (_.isNil(_t))
					return null
				return uni.$http.baseURL + '/file/download?fileId=' + _t
			},
			goto(item) {
				uni.navigateTo({
					url: '/homepkg/house_detail/house_detail?id=' + item.businessEstateId
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.houses-item {
		display: flex;
		margin: 10rpx;
		padding: 20rpx;
		width: 620rpx;
		background-color: #FFFFFF;
		border-radius: 20rpx;

		.houses-item-left {
			.houses-pic {
				width: 200rpx;
				height: 200rpx;
				display: block;
			}
		}

		.houses-item-right {
			margin-left: 40rpx;
			font-family: PingFang SC;
			display: flex;
			justify-content: space-between;
			flex-direction: column;

			.top-title {
				display: flex;
				flex-direction: row;

				.onsale {
					background: linear-gradient(90deg, #E93423 0%, #FB6858 100%);
					border-radius: 4rpx;
					font-size: 20rpx;
					font-weight: 500;
					color: #FFFFFF;
					width: 60rpx;
					height: 30rpx;
					text-align: center;
				}

				.slogan {
					margin-left: 17rpx;
					font-size: 24rpx;
					font-weight: 500;
					color: #333333;
				}
			}

			.houses-name {
				font-size: 28rpx;
				font-weight: bold;
				color: #333333;
			}

			.houses-info {
				font-size: 24rpx;
				font-weight: 500;
				color: #999999;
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

			.houses-price {
				font-size: 28rpx;
				font-weight: bold;
				color: #E62129;
			}
		}
	}
</style>
