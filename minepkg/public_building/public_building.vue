<template>
	<view class="tabs">
		<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#df0000" @change="changeSub"
			fontSize='24'>
		</u-subsection>
		<view class="sticky">
			<image src="/static/plus-circle-fill.png" class="add-btn" @click="tapFab()"></image>
		</view>
		<u-popup :show="show" mode="right" @close="close" @open="open">
			<view class="popup-content">
				<view class="base-content">
					<text>时间筛选</text>
					<view class="taglist">
						<!-- 单选 -->
						<view class="tag" v-for="(item, index) in timeRadios" :key="index">
							<u-tag :text="item.text" :plain="!item.checked" type="error" :name="index"
								@click="radioClick" shape="circle">
							</u-tag>
						</view>
					</view>
				</view>
				<view class="base-content">
					<text>分类筛选</text>
					<view class="taglist">
						<!-- 单选 -->
						<view class="tag" v-for="(item, index) in sortRadios" :key="index">
							<u-tag :text="item.text" :plain="!item.checked" type="error" :name="index"
								@click="sortRadiosClick" shape="circle">
							</u-tag>
						</view>
					</view>
				</view>
				<view class="btns">
					<button class="btn reset" text="重置">重置</button>
					<button class="btn agree" type="error" text="确认">确认</button>
				</view>
			</view>
		</u-popup>
		<view class="swiper-box">
			<view v-show="currentSubsection ===0" class='project-progress'>
				<view class="project-box">
					<view class="title" @click="goToProgress()">
						<text>近7天 · 景观园林 ></text>
					</view>
					<view class="pixs">
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view v-show="currentSubsection ===1" class="breaking-news">
				<view class="project-box">
					<view class="title" @click="goTobreakingNews()">
						<text>近7天 · 消防验收完成 ></text>
					</view>
					<view class="pixs">
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="https://s3.bmp.ovh/imgs/2022/03/f2ae120f69f16b54.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list: ['项目进度', '项目大事件'],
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
				tabIndex: 0,
			};
		},
		methods: {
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
					url: '/minepkg/breaking_news/breaking_news'
				})
			},
			goToProgress() {
				uni.navigateTo({
					url: '/minepkg/progress_detail/progress_detail'
				})
			},

			// clearTabData(e) {
			// 	this.newsList[e].data.length = 0;
			// 	this.newsList[e].loadingText = "加载更多...";
			// },
			// getList(index) {
			// 	let activeTab = this.newsList[index];
			// 	let list = [];
			// 	for (let i = 1; i <= 10; i++) {
			// 		let item = Object.assign({}, newsData['data' + Math.floor(Math.random() * 5)]);
			// 		item.id = this.newGuid();
			// 		list.push(item);
			// 	}
			// 	activeTab.data = activeTab.data.concat(list);
			// },
			// goDetail(e) {
			// 	if (this.navigateFlag) {
			// 		return;
			// 	}
			// 	this.navigateFlag = true;
			// 	uni.navigateTo({
			// 		url: './detail/detail?title=' + e.title
			// 	});
			// 	setTimeout(() => {
			// 		this.navigateFlag = false;
			// 	}, 200)
			// },
			// close(index1, index2) {
			// 	uni.showModal({
			// 		content: '是否删除本条信息？',
			// 		success: (res) => {
			// 			if (res.confirm) {
			// 				this.newsList[index1].data.splice(index2, 1);
			// 			}
			// 		}
			// 	})
			// },
			// loadMore(e) {
			// 	setTimeout(() => {
			// 		this.getList(this.tabIndex);
			// 	}, 500)
			// },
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
		// align-items: center;
		// justify-content: center;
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
					// width: 120rpx;
					// border-radius: 28rpx;
					// color: #FFFFFF;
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
				border: 1px solid #EC4C42;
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
		right: 50rpx;
		z-index: 100;

		.add-btn {
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
			background-color: #FFF;
			// text-align: center;
		}
	}
</style>
