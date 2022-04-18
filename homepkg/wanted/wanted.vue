<template>
	<view class="wish-pool-container">
		<view class="form-container">
			<view class="form-top">
				<u-cell size="large" :iconStyle="iconStyle" title="姓名" icon="/static/wish_pool_icons/user.png">
					<block slot="value">
						<input class="form-input" v-model="workerName" type="number" placeholder="请输入姓名" />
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
			<view class="form-buttom">
				<advanced-lable :content=dynamicLable class="lable"></advanced-lable>
				<checkbox-group class="checkout-group" @change='checkOther'>
					<view class="checkbox">
						<view v-for="(skill,skillId) in skillList" :key=skillId>
							<checkbox :value="skill.skillName" class="item" color="#f8003d">
								<text>{{skill.skillName}}</text>
							</checkbox>
						</view>
						<checkbox value="3" color="#f8003d">
							<text>其他</text>
						</checkbox>
					</view>
				</checkbox-group>
				<view class="slot" v-show="showOther">
					<textarea v-model="workerDesc" placeholder="请输入技能" />
				</view>
				<u-cell size="large" :title="dynamicTitle" :border="false" isLink>
					<block slot="value">
						<picker class="date-picker" mode="date" v-model="wishTime" @change="datePicker">
							<view>{{wishTime}} </view>
						</picker>
					</block>
				</u-cell>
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
				dynamicLable: '技能掌握',
				dynamicTitle: '兼职时间',
				showOther: false,
				wishTime: '请选择时间',
				address: ['请选择地址', '', ''],
				iconStyle: {
					width: '28rpx',
					height: '32rpx'
				},
				workerDesc: '',
				workerName: '',
				contact: '',
				skillIdList: '',
				skillList: []
			};
		},
		created() {
			this.init()
		},
		methods: {
			//初始化技能列表
			async init() {
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/workerSkill/getAllSkill')
				if (data.status === 0) {
					this.skillList = data.body
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
				}
			},
			checkOther: function(e) {
				let values = e.detail.value
				console.log(values)
				if (values.includes('3')) {
					this.showOther = true
				} else {
					this.showOther = false
				}
				this.skillIdList = values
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
				tempData.workerDesc = this.workerDesc
				tempData.address = this.address.toString()
				// tempData.wishTime = this.wishTime
				tempData.workerName = this.workerName
				tempData.contact = this.contact
				tempData.workerId = uni.getStorageSync("userId")
				tempData.skillNameList = this.skillIdList
				console.log(tempData)
				const {
					data
				} = await uni.$http.post(uni.$http.baseURL + '/worker/addOrUpdateWorker', tempData)
				if (data.status === 0) {
					uni.navigateTo({
						url: '/homepkg/success_page/success_page'
					})
				} else {
					uni.showToast({
						title: data.message,
						icon: "error"
					})
				}

			}
		}
	}
</script>

<style lang="scss">
	.checkbox {
		display: flex;
		flex-wrap: wrap;

		.item {
			margin-bottom: 30rpx;
			width: 300rpx;
			display: inline-block;
		}
	}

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

				.checkout-group {
					checkbox {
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
		}
	}

	.form-btn {
		margin-top: 120rpx;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		border-radius: 44rpx;
		color: #FFFFFF;

	}

	.form-input {
		text-align: right;
	}
</style>
