<template>
	<view class="info">
		<!-- 芯房详情 -->
		<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#df0000" @change="changeSub"
			fontSize='24'>
		</u-subsection>
		<view v-if="currentSubsection === 0" class="house-info">
			<view class="card">
				<advanced-lable content="公司介绍"></advanced-lable>
				<image :src="getSrcs(estateInfo.imgs)" class="img"></image>
				<text>{{estateInfo.companyInfo}}</text>
			</view>
			<view class="card">
				<advanced-lable content="楼盘信息"></advanced-lable>
				<image :src="getSrcs(estateInfo.imgs1)" class="img"></image>
				<text>{{estateInfo.estateDes}}</text>
			</view>
			<view class="card">
				<advanced-lable content="公司动态"></advanced-lable>
				<image :src="getSrcs(estateInfo.imgs2)" class="img"></image>
				<text>{{estateInfo.newsDes}}</text>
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
				estateInfo: {},
				info:""
			};
		},
		methods: {
			getSrcs(ids) {
				if (typeof ids == undefined || ids == null || ids == '') {
					return
				}
				let idArray = ids
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			getSrc(id) {
				if (typeof id == undefined || id == null || id == '') {
					return
				}
				let _src = uni.$http.baseURL + '/file/download?fileId=' + id
				return _src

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
					this.estateInfo = JSON.parse(result.companyDes)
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
					this.info = _t.attributes.desc
				} else {
					uni.$showMsg(res.message)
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
				margin-bottom: 20rpx;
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
	.swiper-img {
		width: 690rpx;
		height: 340rpx;
	}
</style>
