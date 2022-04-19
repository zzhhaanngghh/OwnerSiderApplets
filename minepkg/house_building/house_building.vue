<template>
	<view>
		<u-navbar :fixed="false" autoBack>
			<view slot="center" @click="()=>showPicker=true">
				<view class="nav-title">
					<text class="title">{{ title }}</text>
					<u-icon v-if="title!=='房屋芯造'" name="arrow-down"></u-icon>
				</view>
			</view>
		</u-navbar>
		<view class="tabs">
			<!-- 房屋芯造 -->
			<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#df0000"
				@change="changeSub" fontSize='24'>
			</u-subsection>
			<view class="sticky" v-if="roleId=='2'">
				<image src="/static/plus-circle-fill.png" class="add-btn" @click="tapFab()"></image>
			</view>
			<right-popup-query :show="show" @click="query" :bottomRadios="sortRadios" :topRadios="timeRadios">
			</right-popup-query>
			<view class="swiper-box">
				<view v-if="currentSubsection ===0" class='project-progress'>
					<view v-if="roleId=='1'">
						<u-empty text="绑定房源信息，享会员进度跟踪服务" width="120rpx" height="103rpx"
							icon="/static/member_icons/default.png" textSize="24rpx" marginTop="378rpx">
						</u-empty>
					</view>
					<view v-else-if="progressData.length">
						<view class="project-box">
							<view class="title" @click="goToProgress()">
								<text>{{queryTime}} · {{queryPoint}} ></text>
							</view>
							<view class="pixs">
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view v-else>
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
					</view>
					<view v-else-if="progressData.length">
						<view class="project-box">
							<view class="title" @click="goTobreakingNews()">
								<text>{{queryTime}} · {{queryPoint}} ></text>
							</view>
							<view class="pixs">
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
								<view class="pix-box">
									<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix">
									</image>
									<view class="buttom">
										<text class="photographer">拍摄者：赵四</text>
										<text class="date">11/21 15:27</text>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view v-else>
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
	export default {
		onLoad() {
			this.roleId = uni.getStorageSync('roleId')
			this.getColumns()
			this.getNode('003')
			this.init()
		},
		onShow() {},
		data() {
			return {
				showPicker: false,
				progressData: [],
				title: '',
				list: ['我家进度', '我家品质'],
				currentSubsection: 0,
				timeRadios: [],
				sortRadios: [{
						checked: true,
						text: '园林景观'
					},
					{
						checked: false,
						text: '屋面工程'
					},
					{
						checked: false,
						text: '地下室'
					},
					{
						checked: false,
						text: '市政管网'
					},
					{
						checked: false,
						text: '首层大堂'
					}, {
						checked: false,
						text: '公共走...'
					}
				],
				show: false,
				pattern: {
					buttonColor: "#E62129"
				},
				newsList: [],
				cacheTab: [],
				scrollInto: "",
				showTips: false,
				navigateFlag: false,
				columns: [],
				roleId: "1",
				estateId: '',
				queryTime: '',
				queryPoint: '',
				paramsData: {}
			};
		},
		methods: {
			//获取节点
			async getNode(da) {
				let _params = {}
				_params.rootPartId = da
				_params.estateId = this.estateId
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/realEstatePart/getPartInfoByParentIdAndEstateId',
					_params)
				if (data.status === 0) {
					//获取数据并处理
					this.sortRadios = _utils.tranferNode(data.body)
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
					return
				}

			},
			//筛选查询进度列表
			async fectchProgress(requestParams) {
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/progress/getProgressList', requestParams)
				if (data.status === 0) {
					//获取数据并处理
					let pixs = []
					if (this.currentSubsection === 0) {
						//处理左侧数据
						let _list = data.body
						this.paramsData._list = _list
						
						for (let i = 0; i < _list.length; i++) {
							if (_list[i].images.length != 0) {
								let item = uni.$http.baseURL + '/file/download?fileId=' + _list[i].images[0]
								pixs.push(item)
							}
						}
						//添加拍摄者其他信息
						// this.imagelist = pixs
					} else {
						//处理右侧数据
					}
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
					return
				}
				//fake date
				this.progressData.push({
					key: new Date()
				})
			},
			//初始化数据，有数据时候默认选中项目一的数据
			async init() {
				this.timeRadios = _utils.backTimeArray()
				this.queryTime = this.timeRadios[0].text
				this.queryPoint = this.sortRadios[0].text

				//TODO:初始化数据
				//获取进度列表，得到数组并将每个数组的imag[0],拼接成新的图片
				let _params = {}
				_params.queryEndTime = this.timeRadios[0].time.queryEndTime
				_params.queryStartTime = this.timeRadios[0].time.queryStartTime
				_params.rootPartId = this.sortRadios[0].rootPartId
				_params.estateId = this.estateId
				this.fectchProgress(_params)
			},
			//获取顶部栏项目数据
			async getColumns() {
				let form = {
					estateType: 1,
					roleId: this.roleId,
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
						_data.title = item.realEstateVO.building + '栋' + item.realEstateVO.unit + '单元' + item
							.realEstateVO
							.num + '号'
						_data.estateId = item.estateId
						temp.push(_data)
					}
					this.columns = [temp]
					this.title = temp[0].title
					this.estateId = temp[0].estateId
					return
				}
				this.title = "房屋芯造"
			},
			query(data) {
				let _params = {}
				_params.queryEndTime = data[0].time.queryEndTime
				_params.queryStartTime = data[0].time.queryStartTime
				_params.rootPartId = data[1].rootPartId
				_params.estateId = this.estateId
				this.fectchProgress(_params)
				this.show = false
				console.log(data)
			},
			//切换
			confirm(e) {
				console.log('confirm', e);
				this.title = e.value[0].title
				this.estateId = e.value[0].estateId
				this.showPicker = false
			},
			changeSub(index) {
				this.currentSubsection = index
				if (this.currentSubsection === 0) {
					this.bottomTitle = '分类筛选'
					this.getNode('003')
				} else {
					this.bottomTitle = '节点筛选'
					this.getNode('004')
				}
			},
			close() {
				this.show = false
			},
			tapFab() {
				this.show = true
			},
			goTobreakingNews() {
				uni.navigateTo({
					url: '/minepkg/node_detail/node_detail'
				})
			},
			goToProgress() {
				
			this.paramsData.queryTime = this.queryTime
			this.paramsData.queryPoint = this.queryPoint
			
			let item = encodeURIComponent(JSON.stringify(this.paramsData))
			uni.navigateTo({
				url: '/minepkg/progress_detail/progress_detail?' + item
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
		height: 2516rpx;
	}

	.project-box {
		.title {
			margin-top: 20rpx;
			margin-left: 30rpx;
		}

		.pixs {
			display: flex;
			flex-wrap: wrap;

			.pix-box {
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				margin: 30rpx 0 0 30rpx;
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
