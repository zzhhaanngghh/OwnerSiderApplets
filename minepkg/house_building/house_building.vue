<template>
	<view class="tabs">
		<!-- 房屋芯造 -->
		<view class="tab-bar">
			<view :class="tabIndex==0 ? 'title title-active' : 'title'" @click="ontabtap()">
				<text>我家进度</text>
			</view>
			<view :class="tabIndex==1 ? 'title-active title' : 'title'" @click="ontabtap()">
				<text>我家品质</text>
			</view>
		</view>
		<view class="sticky">
			<image src="/static/plus-circle-fill.png" class="add-btn" @click="tapFab()"></image>
		</view>
		<u-popup ref="popup" background-color="#fff" @change="change">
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
					<u-button class="btn" text="重置" @click="close()"></u-button>
					<u-button class="btn" type="error" text="确认" @click="agree()"></u-button>
				</view>
			</view>
		</u-popup>
		<swiper :current="tabIndex" class="swiper-box">
			<swiper-item class='project-progress'>
				<!-- <scroll-view class="scroll-v list" enableBackToTop="true" scroll-y @scrolltolower="loadMore(index1)">
					<view v-for="(newsitem,index2) in tab.data" :key="newsitem.id">
						<project-item></project-item>
					</view>
					<view class="loading-more" v-if="tab.isLoading || tab.data.length > 4">
						<text class="loading-more-text">{{tab.loadingText}}</text>
					</view>
				</scroll-view> -->

				<!-- <empty-data-tip></empty-data-tip> -->
				<view class="project-box">
					<view class="title" @click="goToProgress()">
						<text>近7天 · 景观园林 ></text>
					</view>
					<view class="pixs">
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
					</view>
				</view>
			</swiper-item>
			<swiper-item class="breaking-news">
				<view class="project-box">
					<view class="title" @click="goTobreakingNews()">
						<text>近7天 · 消防验收完成 ></text>
					</view>
					<view class="pixs">
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
						<view class="pix-box">
							<image src="/static/test.png" class="pix"></image>
							<view class="buttom">
								<text class="photographer">拍摄者：赵四</text>
								<text class="date">11/21 15:27</text>
							</view>
						</view>
					</view>
				</view>
			</swiper-item>
		</swiper>

	</view>
</template>

<script>
	export default {
		onLoad() {
			console.log("已经到达目的地")
		},
		data() {
			return {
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
			ontabtap() {
				if (this.tabIndex) {
					this.tabIndex = 0
				} else {
					this.tabIndex = 1
				}
				// this.switchTab(this.tabIndex);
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
			switchTab(index) {
				this.tabIndex = index;
				this.scrollInto = this.tabBars[index].id;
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
