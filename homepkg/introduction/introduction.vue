<template>
	<view class="container">
		<view class="info-box">
			<advanced-lable content="产品使命"></advanced-lable>
			<!-- <text class="content">成就客户，为自己创造价值。促使我们的客户实现品牌的价值和提升品牌的影响力。</text>
			<image src="https://s3.bmp.ovh/imgs/2022/03/898428a85222d5ab.png" class="image"></image> -->
			<u-parse :content="intro.productMission"></u-parse>
		</view>
		<view class="info-box">
			<advanced-lable content="我们的愿景"></advanced-lable>
			<!-- <text class="content">打造成为地区最有影响力的房产机构，用真诚服务客户，用品质成就自己。</text>
			<image src="https://s3.bmp.ovh/imgs/2022/03/898428a85222d5ab.png" class="image"></image> -->
			<u-parse :content="intro.vision"></u-parse>
		</view>
		<view class="info-box">
			<advanced-lable content="我们的价值观"></advanced-lable>
			<!-- <text class="content">和谐同事、尊重他人、有一个感恩的心，诚信为先，服务至全。</text>
			<image src="https://s3.bmp.ovh/imgs/2022/03/898428a85222d5ab.png" class="image"></image> -->
			<u-parse :content="intro.values"></u-parse>
		</view>
		<view class="info-box">
			<advanced-lable content="愿望池"></advanced-lable>
			<text class="content">能够成为中国房地产行业领跑者</text>
			<image src="https://s1.328888.xyz/2022/04/15/ilQwg.png" class="image" @click="intoWishPool()">
			</image>
		</view>
		<view class="info-box">
			<advanced-lable content="招募令"></advanced-lable>
			<text class="content">愿景背景下，肩负的责任、追求的内容、努力的意义。</text>
			<image src="https://s1.328888.xyz/2022/04/15/ilu2t.png" class="image" @click="intoWanted()">
			</image>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				intro:{}
			};
		},
		onReady() {
			this.getData()
		},
		methods: {
			async getData() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/baseInfo/get')
				this.intro=data.body
			},
			goto(URL) {
				uni.navigateTo({
					url: URL
				})
			},

			intoWishPool() {
				this.goto('/homepkg/wish_pool/wish_pool')
			},
			intoWanted() {
				this.goto('/homepkg/wanted/wanted')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 25rpx 30rpx 25rpx 30rpx;
	}

	.info-box {
		display: flex;
		flex-direction: column;

		.content {
			margin-top: 25rpx;
			font-size: 28rpx;
			font-weight: 500;
			color: #333333;
		}

		.image {
			width: 690rpx;
			height: 340rpx;
			margin-top: 20rpx;
			margin-bottom: 45rpx;
			border-radius: 5rpx;
			border: 1rpx solid #efefef;
		}
	}
</style>
