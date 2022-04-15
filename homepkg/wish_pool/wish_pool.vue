<template>
	<view class="wish-pool-container">
		<view class="form-container">
			<view class="form-top">
				<view class="card">
					<u-cell size="large" :iconStyle="iconStyle" title="姓名" icon="/static/wish_pool_icons/user.png">
						<block slot="value">
							<input class="form-input" v-model="userName" type="number" placeholder="请输入姓名" />
						</block>
					</u-cell>
					<u-cell size="large" :iconStyle="iconStyle" title="联系方式" icon="/static/wish_pool_icons/phone.png">
						<block slot="value">
							<input class="form-input" v-model="contact" placeholder="请输入联系方式" />
						</block>
					</u-cell>
					<u-cell size="large" :iconStyle="iconStyle" title="所在地" isLink
						icon="/static/wish_pool_icons/address.png">
						<block slot="value">
							<picker mode="region" @change="regionPicker" v-model="address">
								<view style="font-size: 30rpx ;color: #999999;">
									{{address[0]}} {{address[1]}} {{address[2]}}
								</view>
							</picker>
						</block>
					</u-cell>
				</view>
			</view>

			<view class="form-buttom">
				<advanced-lable :content=dynamicLable class="lable"></advanced-lable>
				<checkbox-group class="checkout-group" @change='checkOther'>
					<view class="top">
						<checkbox value="0" color="#f8003d">
							<text>房屋验房</text>
						</checkbox>
						<checkbox value="1" color="#f8003d">
							<text>房屋改造或维修</text>
						</checkbox>
					</view>
					<view class="buttom" color="#f8003d">
						<checkbox value="2">
							<text>房屋验房</text>
						</checkbox>
						<checkbox value="3" color="#f8003d">
							<text>其他</text>
						</checkbox>
					</view>
				</checkbox-group>
				<view class="slot" v-show="showOther">
					<textarea v-model="wishDesc" placeholder="请输入需求" />
				</view>
				<view class="need">
					<u-cell size="large" :title="dynamicTitle" :border="false" isLink>
						<block slot="value">
							<picker class="date-picker" mode="date" v-model="wishTime" @change="datePicker">
								<view>{{wishTime}} </view>
							</picker>
						</block>
					</u-cell>
				</view>

			</view>
			<view class="form-sumbit">
				<button class="form-btn" form-type="submit" @click="submitForm()">提交</button>
			</view>
		</view>
	</view>

</template>

<script>
	export default {
		data() {
			return {
				iconStyle: {
					width: '28rpx',
					height: '32rpx'
				},
				dynamicLable: '需求',
				dynamicTitle: '需求时间',
				showOther: false,
				wishTime: '请选择时间',
				address: ['请选择地址', '', ''],
				wishDesc: '',
				userName: '',
				contact: '',
				wish: []
			};
		},
		methods: {
			checkOther: function(e) {
				let values = e.detail.value
				let temp = []
				console.log(values)
				if (values.includes('3')) {
					this.showOther = true
					temp.push("其他")
				} else {
					this.showOther = false
				}
				if (values.includes('0')) {
					temp.push("房屋验房")
				}
				if (values.includes('1')) {
					temp.push("房屋改造或维修")
				}
				if (values.includes('2')) {
					temp.push("房屋验房")
				}
				this.wish = temp
			},
			datePicker: function(e) {
				this.wishTime = e.detail.value
				console.log(e.detail)
			},
			regionPicker: function(e) {
				this.address = e.detail.value
				console.log(this.address)
			},
			async submitForm() {
				let tempData = {}
				tempData.wishDesc = this.wishDesc
				tempData.address = this.address.toString()
				tempData.wishTime = this.wishTime
				tempData.userName = this.userName
				tempData.contact = this.contact
				tempData.userId = uni.getStorageSync("userId")
				tempData.wish = this.wish.toString()

				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/wishPool/addWish',tempData)
				uni.navigateTo({
					url: '/homepkg/success_page/success_page'
				})
			}
		}
	}
</script>

<style lang="scss">
	.wish-pool-container {
		padding: 40rpx 30rpx 0 30rpx;

		.form-container {
			display: flex;
			flex-direction: column;

			.form-top {
				background: #FFFFFF;
				margin-bottom: 20rpx;
				border-radius: 20rpx;
				border: 1rpx solid #EBEEF5;
			}

			.form-buttom {
				display: flex;
				flex-direction: column;
				background: #FFFFFF;
				margin-bottom: 20rpx;
				border-radius: 20rpx;
				border: 1rpx solid #EBEEF5;
				padding: 20rpx;

				.lable {}

				.checkout-group {
					checkbox {
						width: 50%;

						text {
							margin-left: 20rpx;
							font-size: 28rpx;
							color: #333333;
						}
					}

					padding:30rpx 20rpx;

					.buttom {
						margin-top: 30rpx;
					}
				}

				.slot {
					margin-left: 20rpx;
				}
			}

			.form-sumbit {
				.form-btn {
					margin-top: 120rpx;
					background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
					border-radius: 44rpx;
					color: #FFFFFF;
				}

				color: #FFFFFF;

			}
		}
	}

	.form-input {
		text-align: right;
	}
</style>
