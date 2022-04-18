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
			<view class="sticky">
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
								<text>近7天 · 景观园林 ></text>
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
								<text>近7天 · 消防验收完成 ></text>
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
	export default {
		onLoad() {
			this.init()
		},
		onShow() {

			// this.init()
		},
		data() {
			return {
				showPicker: false,
				progressData: [],
				title: '',
				list: ['我家进度', '我家品质'],
				currentSubsection: 0,
				timeRadios: [{
						checked: true,
						text: '今天'
					},
					{
						checked: false,
						text: '近7天'
					},
					{
						checked: false,
						text: '近一个月'
					},
					{
						checked: false,
						text: '近半年'
					},
					{
						checked: false,
						text: '全部'
					}
				],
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
				columns: [
					['轻松', '爱芯房', '这个']
				],
			};
		},
		methods: {
			//初始化数据，有数据时候默认选中项目一的数据
			async init() {
				//TODO:初始化数据
				//获取进度列表，得到数组并将每个数组的imag[0],拼接成新的图片
				this.queryTime = this.timeRadios[0].text
				this.queryPoint = this.sortRadios[0].text
				let requestParams = {}
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/progress/getProgressList', requestParams)
				// fake data
				this.progressData.push({
					key: new Date()
				})
				this.getColumns()
			},
			//获取顶部栏项目数据
			async getColumns() {
				let form = {
					estateType: 1,
					roleId: "2",
					userId: uni.getStorageSync('userId')
				}
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/userEstateMap/getByQuery', form)
				let temp = []
				for (let i = 0; i < data.body.length; i++) {
					let item = data.body[i]
					let _data = {}
					_data.title = item.realEstateVO.building + '栋' + item.realEstateVO.unit + '单元' + item.realEstateVO
						.num + '号'
					_data.estateId = item.estateId
					temp.push(_data)
				}
				this.columns = [temp]
				this.title = uni.getStorageSync('roleId') != '2' ? "房屋芯造" : temp[0].title
			},
			query(data) {
				this.show = false
				console.log(data)
			},
			//切换
			confirm(e) {
				console.log('confirm', e);
				this.title = e.value[0].title
				this.showPicker = false
			},
			changeSub(index) {
				this.currentSubsection = index
				console.log(index)
			},
			sortRadiosClick(name) {
				this.sortRadios.map((item, index) => {
					item.checked = index === name ? true : false
				})
			},
			radioClick(name) {
				this.timeRadios.map((item, index) => {
					item.checked = index === name ? true : false
				})
			},
			open() {
				//init popup content
				// console.log('open');
			},
			close() {
				this.show = false
				// console.log('close');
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
				uni.navigateTo({
					url: '/minepkg/house_progress/house_progress'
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
