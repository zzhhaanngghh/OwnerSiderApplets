<template>
	<view>
		<u-navbar :fixed="false" autoBack>
			<view slot="center" @click="()=>showPicker=true">
				<view class="nav-title">
					<text class="title">{{ title }}</text>
					<u-icon v-if="roleId==2" name="arrow-down"></u-icon>
				</view>
			</view>
		</u-navbar>
		<view class="tabs">
			<!-- 房屋芯造 -->
			<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#df0000"
				@change="changeSub" fontSize='24'>
			</u-subsection>
			<right-popup-query :show="show" @click="query" :bottomRadios="sortRadios" :topRadios="timeRadios"
				:bottomTitle='bottomTitle'>
			</right-popup-query>
			<right-popup-node-query :show="showNode" @click="query" :bottomRadios="sortRadios1" :topRadios="timeRadios1"
				:bottomTitle='bottomTitle'>
			</right-popup-node-query>
			<view class="swiper-box">
				<view v-if="currentSubsection ===0" class='project-progress'>
					<view v-if="roleId=='1'">
						<u-empty text="绑定房源信息，享会员进度跟踪服务" width="120rpx" height="103rpx"
							icon="/static/member_icons/default.png" textSize="24rpx" marginTop="378rpx">
						</u-empty>
						<view class="sticky" @click="gotoBind">
							<image src="/static/plus-circle-fill.png" class="add-btn"></image>
						</view>
					</view>
					<view v-else-if="progressList.length != 0">
						<view class="project-box">
							<view class="title" @click="()=>show = true">
								<text>{{queryTime}} · {{queryPoint}} ></text>
							</view>
							<view class="pixs">
								<view v-for="(progress,index) in progressList" :key="index">
									<view class="pix-box" @click="goToProgress(progress)">
										<image :src="getSrc(progress.images)" class="pix">
										</image>
										<view class="buttom">
											<text class="photographer">拍摄者：{{progress.photographer}}</text>
											<text class="date">{{progress.createTime}}</text>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view v-else>
						<view class="title" @click="()=>show = true">
							<text>{{queryTime}} · {{queryPoint}} ></text>
						</view>
						<u-empty text="暂无记录~" width="120rpx" height="103rpx" icon="/static/noRecord.png"
							textSize="24rpx" marginTop="378rpx">
						</u-empty>
					</view>
				</view>
				<view v-if="currentSubsection ===1" class="breaking-news">
					<view v-if="roleId=='1'">
						<u-empty text="绑定房源信息，享会员进度跟踪服务" width="120rpx" height="103rpx"
							icon="/static/member_icons/default.png" textSize="24rpx" marginTop="378rpx">
						</u-empty>
						<view class="sticky" @click="gotoBind">
							<image src="/static/plus-circle-fill.png" class="add-btn"></image>
						</view>
					</view>
					<view v-else-if="newsList.length != 0">
						<view class="project-box">
							<view class="title" @click="()=>showNode = true">
								<text>{{queryTime1}} · {{queryPoint1}} ></text>
							</view>
							<view class="pixs">
								<view v-for="(news,index) in newsList" :key="index">
									<view class="pix-box" @click="goTobreakingNews(news)">
										<image :src="getSrc(news.imgs)" class="pix">
										</image>
										<view class="buttom">
											<text class="photographer">拍摄者：{{news.photographer}}</text>
											<text class="date">{{news.startTime}}</text>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view v-else>
						<view class="title" @click="()=>showNode = true">
							<text>{{queryTime1}} · {{queryPoint1}} ></text>
						</view>
						<u-empty text="暂无记录~" width="120rpx" height="103rpx" icon="/static/noRecord.png"
							textSize="24rpx" marginTop="378rpx">
						</u-empty>
					</view>
				</view>
			</view>
		</view>
		<u-picker closeOnClickOverlay :show="showPicker" :columns="columns" @confirm="confirm" keyName="title"
			@cancel="()=>showPicker=false" @close="()=>showPicker=false" title="选择房源"></u-picker>
	</view>
</template>

<script>
	import _utils from "@/common/_utils.js"
	import _public from "@/common/public.js"
	import _constant from "@/common/constant.js"
	export default {
		created() {
			this.initNode()
		},
		onLoad(para) {
			console.log(para)
			this.currentSubsection = Number(para.type)
			this.roleId = uni.getStorageSync('roleId')
			//获取顶部数据-绑定的房屋列表
			if (this.roleId == 1) {
				this.title = '房屋芯造'
			} else {
				this.initProgressData()
			}
			this.getColumns()

		},
		// onShow() {
		// 	this.getColumns()
		// },
		data() {
			return {
				showPicker: false,
				progressList: [],
				title: '',
				list: ['我家进度', '我家品质'],
				currentSubsection: 0,
				timeRadios: [],
				timeRadios1: [],
				sortRadios: [],
				sortRadios1: [],
				show: false,
				showNode: false,
				pattern: {
					buttonColor: "#E62129"
				},
				newsList: [],
				columns: [],
				roleId: "",
				estateId: '',
				queryTime: '',
				queryPoint: '',
				queryTime1: '',
				queryPoint1: '',
				bottomTitle: '分类筛选'
			};
		},
		watch: {
			queryPoint(val) {
				if (val == "全部" && this.queryTime == '今天') {
					this.initProgressData()
				}
			},
			queryPoint1(val) {
				if (val == "全部" && this.queryTime1 == '今天') {
					this.initNodeData()
				}
			}
		},
		methods: {
			//返回图片地址
			getSrc(ids) {
				if (typeof ids == undefined || ids == null || ids == '') {
					return
				}
				let idArray = ids.split(',')
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			//绑定房源
			gotoBind() {
				uni.navigateTo({
					url: '/memberpkg/bind_house/bind_house'
				})
			},
			//查询进度列表
			// async fectchProgressList(requestParams) {
			// 	const {
			// 		data
			// 	} = await uni.$http.post(uni.$http.baseURL + '/progress/getProgressList', requestParams)
			// 	if (data.status === 0) {
			// 		this.progressList = data.body
			// 	} else {
			// 		uni.$showMsg(data.message)
			// 	}
			// },
			//查询房屋节点列表
			async fectchNodeList(params) {
				let _push_form = {}
				// if (typeof params.estateId == undefined || params.estateId == null) {
				_push_form.estateIds = [params.estateId]
				_push_form.partId = params.rootPartId
				_push_form.statusList = params.statusList
				_push_form.type = params.type
				_push_form.queryEndTime = params.queryEndTime
				_push_form.queryStartTime = params.queryStartTime
				_push_form.statusList = [3]
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/estateChronicleEvent/getList', _push_form)
				if (data.status !== 0) {
					uni.$showMsg(data.message)
					this.newsList = []
				} else {
					this.newsList = data.body
				}
			},
			//初始化数据，有数据时候默认选中项目一的数据
			async initProgress() {
				this.timeRadios = _utils.backTimeArray()
				let para = {}
				para.estateId = this.estateId
				para.id = await _constant.getConstentPartId('房屋芯造')
				const data = await _public.getSelectNode(para)
				// console.log(data)
				if (data.length != 0) {
					this.sortRadios = _utils.tranferNode(data);
				}
				console.log(this.sortRadios)
				//TODO:初始化数据
				this.queryTime = this.timeRadios[0].text
				this.queryPoint = this.sortRadios[0].text
			},
			async initProgressData() {
				let _params = {}
				_params.queryEndTime = this.timeRadios[0].time.queryEndTime
				_params.queryStartTime = this.timeRadios[0].time.queryStartTime
				_params.rootPartId = this.sortRadios[0].rootPartId
				_params.estateId = this.estateId
				_params.progressStatus = 3
				this.progressList = await _utils.fectchProgressList(_params)
			},
			async initNode() {
				this.timeRadios1 = _utils.backTimeArray()
				let para = {}
				para.estateId = this.estateId
				para.id = await _constant.getConstentPartId('房屋节点')
				// let temp = []
				let result = await _public.getByParent(para.id)
				// for (let i = 0; i < result.length; i++) {
				// 	let child = await _public.getByParent(result[i].partId)
				// 	temp = [...temp, ...child]
				// }
				this.sortRadios1 = _utils.tranferNode(result);
				//初始化房屋节点数据
				this.queryTime1 = this.timeRadios1[0].text
				this.queryPoint1 = "全部"
			},
			async initNodeData() {
				let _params = {}
				_params.queryEndTime = this.timeRadios1[0].time.queryEndTime
				_params.queryStartTime = this.timeRadios1[0].time.queryStartTime
				_params.rootPartId = this.sortRadios1[0].rootPartId
				_params.partLevel = this.sortRadios1[0].partLevel
				_params.estateId = this.estateId
				this.newsList = await _utils.fectchNodeList(_params)
			},
			//获取顶部栏项目数据
			async getColumns() {
				let form = {
					estateType: 1,
					roleId: '2',
					userId: uni.getStorageSync('userId')
				}
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', form)
				let temp = []
				if (data.status === 0) {
					for (let i = 0; i < data.body.length; i++) {
						let item = data.body[i]
						let _data = {}
						_data.title = item.realEstateVO.projectName + ' ' + item.realEstateVO.building + '栋' + item
							.realEstateVO.unit + '单元' + item
							.realEstateVO
							.num + '号'
						_data.estateId = item.estateId
						temp.push(_data)
					}
					this.columns = [temp]
					this.title = temp[0].title
					this.estateId = temp[0].estateId
					if (data.body.length != 0) {
						// if (this.currentSubsection == 0) {
						this.initProgress()
						// } else {
						this.initNode()
						// }
					}
				} else {
					uni.$showMsg(data.message)
				}
			},
			//条件查询
			async query(data) {
				console.log(data)
				let _params = {}
				_params.queryEndTime = data[0].time.queryEndTime
				_params.queryStartTime = data[0].time.queryStartTime
				_params.rootPartId = data[1].rootPartId
				_params.estateId = this.estateId
				_params.progressStatus = 3

				if (this.currentSubsection === 0) {
					//查进度
					this.queryTime = data[0].text
					this.queryPoint = data[1].text
					this.progressList = await _utils.fectchProgressList(_params)
					this.show = false
				} else {
					this.queryTime1 = data[0].text
					this.queryPoint1 = data[1].text
					_params.partLevel = data[1].partLevel
					_params.type = 2
					console.log(_params)
					this.newsList = await _utils.fectchNodeList(_params)
					this.showNode = false
				}
			},
			//切换顶部数据
			confirm(e) {
				console.log('confirm', e);
				this.title = e.value[0].title
				this.estateId = e.value[0].estateId
				this.initNode()
				this.initProgress()
				this.initNodeData()
				this.initProgressData()
				this.showPicker = false
			},
			//切换左右
			changeSub(index) {
				this.currentSubsection = index
				if (this.currentSubsection === 0) {
					this.bottomTitle = '分类筛选'
				} else {
					this.bottomTitle = '节点筛选'
				}
			},
			//房屋节点详情
			goTobreakingNews(news) {
				let item = news
				item.title = this.queryPoint
				let _item = encodeURIComponent(JSON.stringify(item))
				uni.navigateTo({
					url: '/minepkg/node_detail/node_detail?item=' + _item
				})
			},
			//进度详情
			goToProgress(progress) {
				let item = progress
				item.title = this.queryPoint
				let _item = encodeURIComponent(JSON.stringify(item))
				uni.navigateTo({
					url: '/minepkg/progress_detail/progress_detail?item=' + _item
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.tab-bar {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-around;

		.title {
			text-align: center;
			display: inline-block;
			color: #999999;
		}

		.title-active {
			color: #333333;
			border-bottom: 4rpx solid #E43D33;
		}
	}

	.swiper-box {
		width: 100%;
		height: 2516rpx;
	}

	.project-box {
		padding: 20rpx;

		.title {
			margin-top: 20rpx;
			margin-left: 30rpx;
		}

		.pixs {
			display: flex;
			flex-wrap: wrap;
			flex-direction: row;

			.pix-box {
				display: flex;
				flex-direction: column;
				// justify-content: flex-start;
				// margin: 30rpx 20rpx 30rpx 0;
				margin-top: 30rpx;
				margin-right: 20rpx;
				background: #FFFFFF;
				width: 335rpx;
				height: 345rpx;
				border-radius: 20rpx;

				.pix {
					width: 335rpx;
					height: 335rpx;
				}

				.buttom {
					width: 335rpx;
					height: 100rpx;
					display: flex;
					flex-direction: column;
					padding-left: 20rpx;
					padding-bottom: 17rpx;

					.photographer {
						margin-top: 18rpx;
						font-size: 28rpx;
						font-weight: 500;
						color: #333333;
					}

					.date {
						margin-top: 16rpx;
						font-size: 24rpx;
						font-weight: 500;
						color: #999999;
					}
				}

			}
		}
	}

	.popup-content {
		width: 460rpx;
		display: flex;
		flex-direction: column;

		padding: 30rpx;
		background-color: #fff;
		border: 2rpx solid #efefef;

		.base-content {
			margin-top: 28rpx;
			padding: 20rpx;

			.taglist {
				display: flex;
				flex-flow: wrap;
				align-items: center;
				flex-direction: row;

				.tag {
					margin: 20rpx 20rpx 10rpx 0;
				}
			}
		}

		.btns {
			position: fixed;
			display: flex;
			flex-direction: row;
			bottom: 40rpx;
			align-items: center;
			border-radius: 20rpx;
			// border: 1rpx solid #EC4C42;

			.btn {
				width: 220rpx;
				border: 1rpx solid #EC4C42;
			}

			.agree {
				background: linear-gradient(0deg, #E93423 0%, #FB6858 100%);
				border-radius: 0rpx 33rpx 33rpx 0rpx;
			}

			.reset {
				border-radius: 33rpx 0rpx 0rpx 33rpx;
				color: #EC4C42;
			}
		}
	}

	.sticky {
		position: fixed;
		bottom: 60rpx;
		right: 30rpx;
		z-index: 100;

		.add-btn {
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
			background-color: #FFF;
			// text-align: center;
		}
	}

	.nav-title {
		font-size: 28rpx;
		display: inline-flex;
		flex-direction: row;
		align-items: center;
		justify-content: flex-start;
		margin-left: 20rpx;

		.title {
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
	}

	.nav-container /deep/ .uni-nav-bar-text {
		font-size: 36rpx;
	}
</style>
