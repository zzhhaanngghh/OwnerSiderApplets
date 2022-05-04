<template>
	<!-- 进度详情 -->
	<view class="container">
		<view class="top">
			<view class="name">
				<text>{{progress.title}}</text>
			</view>
			<view class="time">
				<text>{{progress.createTime}}</text>
			</view>
		</view>
		<view class="base-card">
			<advanced-lable :content="progress.attributes.partName" class="title"></advanced-lable>
			<view class="pixs" v-for="(img,index) in progress.pixs">
				<image :src="getSrc(img)" class="pix"></image>
			</view>
		</view>
		<view class="base-card">
			<advanced-lable content="进度数据看板" class="title"></advanced-lable>
			<view class="progress-boxs">
				<view class="progress-box">
					<text>{{progress.attributes.partName}}</text>
					<progress :percent="progress.progressValue" font-size='14' show-info activeColor="red"
						stroke-width="8" border-radius='10' />
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	export default {
		onLoad(_data) {
			let item = JSON.parse(decodeURIComponent(_data.item))
			this.progress = item
			this.progress.pixs = item.images.split(',')
			this.init()

		},
		data() {
			return {
				title: '',
				time: uni.$u.timeFormat(new Date(), 'yyyy-mm-dd hh:MM'),
				estateId: '',
				rootPartId: '',
				sumTable: [],
				progress: []
			};
		},
		methods: {
			getSrc(id) {
				// let idArray = ids.split(',')
				// let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			init() {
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
