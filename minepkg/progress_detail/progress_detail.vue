<template>
	<!-- 进度详情 -->
	<view class="container">
		<view class="top">
			<view class="name">
				<text>{{title}}</text>
			</view>
			<view class="time">
				<text>{{time}}</text>
			</view>
		</view>
		<view class="base-card">
			<advanced-lable content="地基与基础" class="title"></advanced-lable>
			<view class="pixs">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
			</view>
		</view>
		<view class="base-card">
			<advanced-lable content="主体结构" class="title"></advanced-lable>
			<view class="pixs">
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
				<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
			</view>
		</view>
		<!-- <view v-for="( progess, index) in progressList" :key="index">
			<view class="base-card">
				<advanced-lable content="progess.name" class="title"></advanced-lable>
				<view class="pixs" v-for="(pix, i) in progess.pixs">
					<image :src="pix._src" class="pix"></image>
				</view>
			</view>
		</view> -->
		<view class="base-card">
			<advanced-lable content="进度数据看板" class="title"></advanced-lable>
			<!-- <view class="progress-boxs" v-for="(item,index) in sumTable" :key='index'>
				<view class="progress-box">
					<text>item.progressValue</text>
					<progress :percent="item.percentage" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
			</view> -->

			<view class="progress-boxs">
				<view class="progress-box">
					<text>基坑支护：</text>
					<progress percent="20" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
				<view class="progress-box">
					<text>地基：</text>
					<progress percent="40" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
				<view class="progress-box">
					<text>地下防水：</text>
					<progress percent="60" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
				<view class="progress-box">
					<text>混泥土结构：</text>
					<progress percent="80" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
				<view class="progress-box">
					<text>铝合金结构：</text>
					<progress percent="80" font-size='14' show-info activeColor="red" stroke-width="8"
						border-radius='10' />
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	export default {
		onLoad(_data) {
			this.getSum()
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
					let item = _list[i].images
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
		},
		methods: {
			async getSum() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/progress/getProgressSum', {
					estateId: this.estateId,
					rootPartId: this.rootPartId
				})
				if (data.status === 0) {
					// "allCount": 0,
					//    "finishedCount": 0,
					//    "inProgressCount": 0,
					//    "nodeList": [
					//      {
					//        "percentage": 0,
					//        "progressValue": 0
					//      }
					//    ],
					//    "partName": "string"
					if (data.body.nodeList) {
						this.sumTable = data.body.nodeList
					}
				} else {
					uni.showToast({
						title: data.message,
						icon: 'error'
					})
				}
			}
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
			padding: 30rpx 11rpx 6rpx 28rpx;

			.pixs {
				display: flex;
				flex-wrap: wrap;
				margin-top: 20rpx;

				// justify-content: space-around;
				.pix {
					width: 200rpx;
					height: 200rpx;
					margin: 0 17rpx 20rpx 0;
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
