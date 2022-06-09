<template>
	<view class="container">
		<view class="info-box">
			<image :src="getSrc(intro.productMission)" class="image"></image>
			
			<advanced-lable content="产品使命"></advanced-lable>
			<text class="content">{{getContent(intro.productMission)}}</text>
			
		</view>
		<view class="info-box">
			<advanced-lable content="我们的愿景"></advanced-lable>
			<text class="content">{{getContent(intro.vision)}}</text>
			<!-- <image :src="getSrc(intro.vision)" class="image"></image> -->
		</view>
		<view class="info-box">
			<advanced-lable content="我们的价值观"></advanced-lable>
			<text class="content">{{getContent(intro.values)}}</text>
			<!-- <image :src="getSrc(intro.values)" class="image"></image> -->
		</view>
		<view class="info-box">
			<advanced-lable content="愿望池"></advanced-lable>
			<text class="content">{{getContent(intro.wish)}}</text>
			<image :src="getSrc(intro.wish)" class="image" @click="intoWishPool()"></image>
		</view>
		<view class="info-box">
			<advanced-lable content="招募令"></advanced-lable>
			<text class="content">{{getContent(intro.want)}}</text>
			<image :src="getSrc(intro.want)" class="image" @click="intoWanted()"></image>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				intro: {}
			};
		},
		onReady() {
			this.getData()
		},
		methods: {
			getSrc(value) {
				if (typeof value != undefined && value != null && value != '') {
					let _temp = JSON.parse(value)
					if (_temp.pixId) {
						let _src = uni.$http.baseURL + '/file/download?fileId=' + _temp.pixId
						return _src
					}
				}
				return null
			},
			getContent(value) {
				if (typeof value != undefined && value != null && value != '') {
					let _temp = JSON.parse(value)
					return _temp.text
				}
				return null
			},
			async getData() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/baseInfo/get')
				if (data.status == 0) {
					this.intro = data.body
					console.log(this.intro)
				} else {
					uni.$showMsg(data.message)
				}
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
