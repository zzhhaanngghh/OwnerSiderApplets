<template>
	<!-- 资讯item -->
	<view class="dynamic-card" @click="goto()">
		<view class="">
			<image :src="info.pixUrl" class="ower-icon"></image>
		</view>

		<view class="content">
			<view class="top">
				<text>{{info.title}}</text>
			</view>
			<view class="buttom">
				<!-- <view class="l" style="display: inline-flex;"> -->
				<text>{{info.publisherName}} * {{info.timeFrom}}</text>
				<!-- </view> -->
				<view class="right">
					<image src="/static/eye.png" class="eye"></image>
					<text style="margin-left: 20rpx;">{{info.browseCount}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "dynamic-info-card",
		props: {
			info: {
				type: Object,
				default: {}
			}
		},
		data() {
			return {

			};
		},
		methods: {
			//更新浏览数
			updateBrowseCount() {

			},
			goto() {
				this.updateBrowseCount()
				uni.navigateTo({
					url: '/homepkg/dynamic_new_detail/dynamic_new_detail?infoId=' + this.info.infoId
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.dynamic-card {
		background: #FFFFFF;
		display: flex;
		flex-direction: row;
		padding: 20rpx;
		border: 1rpx dashed #efefef;

		.ower-icon {
			width: 200rpx;
			height: 200rpx;
			border-radius: 4rpx;
			overflow: visible;
		}

		.content {
			margin-left: 30rpx;
			display: flex;
			flex-direction: column;

			.top {
				flex-grow: 20;
				font-size: 28rpx;
				font-weight: 500;
				color: #333333;
			}

			.buttom {
				display: inline-flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;
				font-size: 24rpx;
				font-weight: 500;
				color: #999999;

				// .l {
				// 	text-align: left;
				// }
				.right {
					display: inline-flex;
					align-items: center;
					position: absolute;
					right: 88rpx;
					.eye {
						width: 28rpx;
						height: 16rpx;
					}
				}

			}
		}
	}
</style>
