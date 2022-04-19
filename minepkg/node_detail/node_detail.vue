<template>
	<view class="container">
		<!-- 节点详情 -->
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
			<textarea value="" placeholder="请输入反馈，最多输入200个字" disabled />
			<text>现场情况</text>
			<view class="pixs">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
			</view>
		</view>
		<!-- <view v-for="( progess, index) in progressList" :key="index">
			<view class="base-card">
				<u-cell-group>
					<u-cell title="目标位置" value="景观园林"></u-cell>
					<u-cell title="开工时间" :value="progess.startTime"></u-cell>
					<u-cell title="结工时间" :value="progess.endTime"></u-cell>
					<u-cell title="反馈描述"></u-cell>
				</u-cell-group>
				<textarea :value="progess.feedBack" placeholder="请输入反馈，最多输入200个字" disabled />
				<text>现场情况</text>
				<view class="pixs" v-for="(pix, i) in progess.pixs">
					<image :src="pix._src" class="pix"></image>
				</view>
			</view>
		</view> -->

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
		onLoad(_data) {
			let item = JSON.parse(decodeURIComponent(_data))
			if (item.queryPoint) {
				this.title = item.queryPoint
			}
			this.estateId = item.estateId
			let _list = item._list
			// "createTime": "string",
			//       "estateId": "string",
			//       "images": "string",
			//       "partId": "string",
			//       "progressId": "string",
			//       "progressStatus": 0,
			//       "progressValue": 0
			if (_list.length != 0) {
				for (let i = 0; i < _list.length; i++) {
					let item = _list[i].imgs
					let pixs = []
					if (item.length != 0) {
						for (let j = 0; j < item.length; j++) {
							let _src = uni.$http.baseURL + '/file/download?fileId=' + item[j]
							pixs.push(_src)
						}
					}
					_list.pixs = pixs
				}
			}
			this.progressList = _list

		},
		data() {
			return {
				title: '',
				time: uni.$u.timeFormat(new Date(), 'yyyy-mm-dd hh:MM'),
				estateId: '',
				rootPartId: '',
				sumTable: [],
				progressList: []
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
