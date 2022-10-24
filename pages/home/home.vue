<template>
	<!-- 主页 -->
	<view class="container">
		<!-- 轮播图区域 -->
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" circular="true">
			<swiper-item>
				<navigator class="swiper-item" url="/homepkg/introduction/introduction">
					<image :src="firstAdSrc"></image>
				</navigator>
			</swiper-item>
			<swiper-item v-for="(item,i) in adList" :key="i">
				<view class="swiper-item" @click="goToAd(item)">
					<image :src="getSrc(item.image)"></image>
				</view>
			</swiper-item>
		</swiper>
		<!-- 子导航区域 -->
		<view class="nav-list">
			<view class="nav-item" @click="bindHouse()">
				<image :src="getSrc('mkmimthfoagscfxeprpgrcgwkvoxgnpsdctzebcygkydcdwiziwgylgdoovqdgib')"
					class="nav-img"></image>
				<text>芯房绑定</text>
			</view>
			<view class="nav-item" @click="bindProgress()">
				<image :src="getSrc('dmwbhgrgddelavttrxabbsepvcrgomqookrfawyyqfltkkwfxkazgpxxensvgvlg')"
					class="nav-img"></image>
				<text>芯房进度</text>
			</view>
			<view class="nav-item" @click="houseQ()">
				<image :src="getSrc('ibtfcptwgidyliwazwhuqdaaxgnwfteyhcvelpiezazkccvnundgyslorngguanx')"
					class="nav-img"></image>
				<text>芯房品质</text>
			</view>
		</view>
		<advanced-lable src="/static/lable_icons/watch-house.png" ismore="true" content="芯房鉴赏"
			@skiptolist="skipToList" />
		<u-scroll-list @right="right" @left="left" indicatorActiveColor="#ee0014" indicatorStyle="bottom">
			<view v-for="(item, index) in swiperList" :key="index">
				<houses-list-item class="house-item" :houses="item"></houses-list-item>
			</view>
		</u-scroll-list>
		<advanced-lable src="/static/lable_icons/star.png" content="芯房动态"></advanced-lable>
		<view class="dynamic-list">
			<view v-for="(item, index) in infoList" :key="index">
				<dynamic-info-card :info="item"></dynamic-info-card>
			</view>
		</view>
		<VisualModal :show="showModal" :content="content" icon="/static/checked.png">
		</VisualModal>
	</view>
</template>

<script>
	import _ from "lodash"
	export default {
		data() {
			return {
				adList: [],
				content: '身份正审核中 无法查看',
				showModal: false,
				swiperList: [],
				infoList: [],
				//是否正在请求数据
				isLoading: false,
				total: 0,
				pageQuery: {
					"pageNum": 1,
					"pageSize": 10,
					"queryBean": {}
				},
				firstAdSrc: ''
			};
		},
		onReady() {
			this.init()
		},
		onLoad() {
			this.getData()
		},
		onShow() {
			this.getUserInfo()
		},
		methods: {
			getSrc(id) {
				if ((typeof id) != undefined && id != null && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			goToAd(ad) {
				console.log(ad)
				let _src = ''
				if (ad.type === 'news') {
					_src = '/homepkg/dynamic_new_detail/dynamic_new_detail?infoId=' + ad.id

				} else {
					_src = '/homepkg/house_detail/house_detail?id=' + ad.id
				}
				uni.navigateTo({
					url: _src
				})
			},
			async getData() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/realEstate/getBusinessHouseTypePreview')
				if (data.status === 0) {
					//获取数据并处理
					this.swiperList = data.body
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
				}
			},
			//获取用户信息并存着
			async getUserInfo() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/user/getUserInfo')
				if (res.status === 0) {
					uni.setStorageSync('avator', res.body.headerUrl)
					uni.setStorageSync('phone', res.body.phone)
					uni.setStorageSync('userId', res.body.userId)
					uni.setStorageSync('userName', res.body.userName)
					let ids = res.body.roleIds
					if (ids.includes('1')) {
						uni.setStorageSync('roleId', 1)
					} else if (ids.includes('2')) {
						uni.setStorageSync('roleId', 2)
					}
					uni.setStorageSync('password', res.body.password)
					let initData = {
						fromId: res.body.userId,
						isCreateConnect: true
					}
					this.$Socket.send(JSON.stringify(initData));
					console.log("获取用户信息成功")
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
					return
				}
			},

			//触底事件
			onReachBottom() {
				//判断是否还有下条数据
				if (this.pageQuery.pageSize * this.pageQuery.pageNum >= this.total) return uni.$showMsg('已加载完所有数据！')
				//节流
				if (this.isLoading) return
				this.pageQuery.pageNum += 1
				this.fetchRealTimeInfo()
			},
			//下拉刷新时间
			onPullDownRefresh() {
				this.pageQuery.pageNum = 1
				this.total = 0
				this.isLoading = false
				this.infoList = []
				this.fetchRealTimeInfo(() => uni.stopPullDownRefresh())
			},
			init() {
				this.fetchFirstAd()
				this.fetchRealTimeInfo()
				// this.fetchData(this.pageQuery)
				this.fetchAD()
			},
			async fetchFirstAd() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/baseInfo/get')
				if (data.status == 0) {
					let intro = data.body
					let _temp = JSON.parse(intro.productMission)
					this.firstAdSrc = this.getSrc(_temp.pixId)

				} else {
					uni.$showMsg(data.message)
				}
			},
			//获取广告轮播图
			async fetchAD() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/constant/getByType', {
					type: 3
				});
				if (data.status === 0) {
					let tempData = []
					// if (data.body.length < 6) {
					tempData = uni.$u.deepClone(data.body)
					// } else {
					// 	tempData = data.body.slice(data.body.length - 5, data.body.length + 1)
					// }
					let _data = []
					for (let i = 0; i < 5; i++) {
						_data.push(JSON.parse(tempData[i].constantValue))
					}
					console.log(_data)
					for (let i = 0; i < _data.length; i++) {
						if (!_.isNil(_data[i].image))
							_data[i].url = uni.$http.baseURL + '/file/download?fileId=' + _data[i].image
					}
					console.log(_data)
					this.adList = _data
				} else {
					uni.showToast({
						title: data.message,
						icon: 'error'
					})
				}

			},
			goTo(url) {
				uni.navigateTo({
					url: url
				})
			},
			showModalSwicth() {
				this.showModal = true
				uni.$u.sleep(800).then(() => {
					this.showModal = false
				})
			},
			houseQ() {
				let roleId = uni.getStorageSync('roleId')
				if (roleId == '1') {
					this.showModalSwicth()
					return
				}
				this.goTo('/minepkg/house_building/house_building?type=1')
			},
			bindProgress() {
				let roleId = uni.getStorageSync('roleId')
				if (roleId == '1') {
					this.showModalSwicth()
					return
				}
				this.goTo('/minepkg/house_building/house_building?type=0')
			},
			skipToList() {
				this.goTo('/homepkg/house_list/house_list')
			},
			async fetchData(form) {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/estateManage/getBusinessRealEstateList',
					form);
				// const {
				// 	data: res
				// } = await uni.$http.get(uni.$http.baseURL + '/realEstate/getBusinessHouseTypePreview');
				this.swiperList = res.body.data
			},
			// 获取资讯动态
			async fetchRealTimeInfo(cb) {
				this.isLoading = true
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/realTimeInfo/realTimeInfoList',
					this.pageQuery);
				this.isLoading = false
				//数据请求完毕，使用回调关闭下拉刷新
				cb && cb()
				this.infoList = [...this.infoList, ...res.body.data]
				this.total = res.body.totalSize
				for (let i = 0; i < this.infoList.length; i++) {
					this.infoList[i].timeFrom = uni.$u.timeFrom(Date.parse(this.infoList[i].publishDate))
					if (!_.isNil(this.infoList[i].imageUrl))
						this.infoList[i].pixUrl = uni.$http.baseURL + '/file/download?fileId=' + this.infoList[i]
						.imageUrl
				}
				console.log(this.infoList)
			},
			bindHouse() {
				this.goTo('/memberpkg/bind_house/bind_house')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20rpx 30rpx 30rpx 30rpx;
	}

	swiper {
		width: 690rpx;
		height: 340rpx;
		margin-bottom: 30rpx;
		border: 1rpx solid #efefef;

		.swiper-item,
		image {
			width: 690rpx;
			height: 340rpx;
		}
	}

	.nav-list {
		background: #FFFFFF;
		display: flex;
		justify-content: space-around;
		margin: 30rpx 0;
		border-radius: 20rpx;
		border: 1rpx solid #efefef;

		.nav-item {
			display: flex;
			flex-direction: column;
			align-items: center;

			.nav-img {
				margin: 36rpx 55rpx 20rpx 55rpx;
				width: 120rpx;
				height: 120rpx;
			}

			text {
				font-size: 28rpx;
				margin-bottom: 37rpx;
			}
		}

	}

	.scroll-view {
		margin-top: 20rpx;
		height: 240rpx;
		margin-bottom: 32rpx;
	}

	.dynamic-list {
		border: 1rpx solid #efefef;
		height: 720rpx;
		margin-top: 20rpx;
		background-color: #FFFFFF;
		border-radius: 20rpx;
	}
</style>
