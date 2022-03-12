<template>
	<view class="container">
		<!-- 项目大事件详情 -->
		<view class="top">
			<view class="name">
				<text>各单体门窗工程</text>
			</view>
			<view class="time">
				<text>拍摄者：赵四·2021-12-12 15:27</text>
			</view>
		</view>
		<view class="base-card">
			<u-cell-group>
				<u-cell title="目标位置" value="景观园林"></u-cell>
				<u-cell title="开工时间" value="2021-11-10"></u-cell>
				<u-cell title="结工时间" value="2021-11-21"></u-cell>
				<u-cell title="反馈描述"></u-cell>
			</u-cell-group>
			<textarea value="" placeholder="请输入反馈，最多输入200个字" />
			<text>现场情况</text>
			<view class="pixs">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
			</view>
		</view>
		<view class="base-card">
			<u-cell-group>
				<u-cell title="目标位置" value="景观园林"></u-cell>
				<u-cell title="开工时间" value="2021-11-10"></u-cell>
				<u-cell title="结工时间" value="2021-11-21"></u-cell>
				<u-cell title="反馈描述"></u-cell>
			</u-cell-group>
			<textarea value="" placeholder="请输入反馈，最多输入200个字" />
			<text>现场情况</text>
			<view class="pixs">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		// justify-content: center;
		// align-items: center;
		padding: 30rpx;

		.top {
			display: flex;
			flex-direction: row;
			justify-content: space-between;

			.name {
				font-size: 28rpx;
				font-weight: bold;
				color: #333333;
			}

			.time {
				font-size: 24rpx;
				font-weight: 500;
				color: #333333;
			}
		}

		.base-card {
			border-radius: 20rpx;
			border: 1rpx solid #efefef;
			background-color: #FFFFFF;
			margin-top: 20rpx;
			padding: 0rpx 11rpx 6rpx 28rpx;

			textarea {
				margin: 20rpx;
			}

			.pixs {
				display: flex;
				flex-wrap: wrap;
				margin-top: 20rpx;

				// justify-content: space-around;
				.pix {
					width: 140rpx;
					height: 140rpx;
					margin: 0 20rpx 20rpx 0;
				}
			}

			.progress-boxs {
				display: flex;
				flex-direction: column;
				align-content: space-around;
				font-size: 24rpx;
				font-weight: 500;
				color: #333333;

				.progress-box {
					margin-top: 30rpx;
					display: flex;
					flex-direction: row;
					justify-content: space-between;

					progress {
						width: 444rpx;
					}
				}
			}
		}
	}
</style>
