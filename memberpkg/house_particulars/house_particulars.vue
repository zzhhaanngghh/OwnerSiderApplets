<template>
	<view class="info">
		<!-- 芯房详情 -->
		<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#df0000" @change="changeSub"
			fontSize='24'>
		</u-subsection>
		<view v-if="currentSubsection === 0" class="house-info">
			<view class="card">
				<advanced-lable content="公司介绍"></advanced-lable>
				<image src="https://s1.328888.xyz/2022/04/15/ilcuX.png" class="img"></image>
				<text>当建筑不断进化，建筑师亦需不断增强与建筑材料、建结构的了解与沟通，并将自己缜空、精益求精的思想灌于建筑本身。当这一系列复杂而又充满着智慧举措完成，建筑师往往需要一个能充分领悟自己建筑思想、感悟构企图，同时具有高超的视觉表现能力的合作伙。</text>
			</view>
			<view class="card">
				<advanced-lable content="楼盘信息"></advanced-lable>
				<image src="https://s1.328888.xyz/2022/04/15/ilw3C.png" class="img"></image>
				<text>当建筑不断进化，建筑师亦需不断增强与建筑材料、建结构的了解与沟通，并将自己缜空、精益求精的思想灌于建筑本身。当这一系列复杂而又充满着智慧举措完成，建筑师往往需要一个能充分领悟自己建筑思想、感悟构企图，同时具有高超的视觉表现能力的合作伙。</text>
			</view>
			<view class="card">
				<advanced-lable content="公司动态"></advanced-lable>
				<image src="https://s1.328888.xyz/2022/04/15/ilw3C.png" class="img"></image>
				<text>当建筑不断进化，建筑师亦需不断增强与建筑材料、建结构的了解与沟通，并将自己缜空、精益求精的思想灌于建筑本身。当这一系列复杂而又充满着智慧举措完成，建筑师往往需要一个能充分领悟自己建筑思想、感悟构企图，同时具有高超的视觉表现能力的合作伙。</text>
			</view>



		</view>
		<view v-if="currentSubsection === 1" class="project-info">
			<view class="card">
				<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
					<swiper-item v-for="(src,index) in pixs" :key="index">
						<image :src="getSrc(src)" class="swiper-img"></image>
					</swiper-item>
				</swiper>
			</view>

			<view class="card">
				<text>{{info}}</text>
			</view>

		</view>

	</view>
</template>

<script>
	export default {
		onReady() {
			this.init()
		},
		onLoad(_data) {
			let _ = JSON.parse(decodeURIComponent(_data.house))
			console.log(_)
			this.businessId = _.businessId
			this.developerId = _.developerId
			this.projectName = _.projectName
		},
		data() {
			return {
				currentSubsection: 0,
				list: ['地产信息', '项目信息'],
				businessId: '',
				developerId: '',
				projectName: '',
				pixs: [],
				form: ''
			};
		},
		methods: {
			getSrc(_src) {
				return uni.$http.baseURL + '/file/download?fileId=' + _src
			},
			async init() {
				//TODO : 获取地产信心和项目信息
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/developer/getDeveloperCompanyInfo', {
					userId: this.developerId
				})
				if (data.status === 0) {
					let result = data.body
					this.form = JSON.parse(result.companyDes)

				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
				}
			},
			changeSub(index) {
				this.currentSubsection = index
				switch (index) {
					case 0:
						break;
					default:
						this.getExtra()
						break;
				}
			},
			//获取额外信息
			async getExtra() {
				const {
					data: res
				} = await uni.$http.get(uni.$http.baseURL + '/estateManage/getBusinessRealEstateExtraInfo', {
					estateId: this.businessId
				})
				let _t = JSON.parse(JSON.stringify(res.body))
				if (res.status == 0) {
					// this.tranferDataExtra(_t)
					let _extra = _t.imgs.split(',')
					if (_extra.length != 0) {
						this.pixs = _extra
					}
					this.info = _t.attributes
				} else {
					uni.showToast({
						title: res.message,
						icon: "error"
					})
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.info {
		display: flex;
		flex-direction: column;

		.project-info,
		.house-info {
			padding-left: 30rpx;
			padding-right: 30rpx;
			margin-top: 35rpx;
			display: flex;
			flex-direction: column;

			.card {
				display: flex;
				flex-direction: column;

				.img {
					margin: 20rpx 0 20rpx 0;
					width: 690rpx;
					height: 460rpx;
				}

				.text {
					margin: 10rpx 0;
					color: #333333;
					font-size: 28rpx;
				}
			}

		}
	}
</style>
