<template>
	<view class="wish-pool-container">
		<view class="form-container">
			<view class="form-top">
				<view class="card">
					<u-cell size="large" :iconStyle="iconStyle" title="姓名" icon="/static/wish_pool_icons/user.png">
						<block slot="value">
							<input class="form-input" v-model.trim="userName" type="text" placeholder="请输入姓名" />
						</block>
					</u-cell>
					<u-cell size="large" :iconStyle="iconStyle" title="联系方式" icon="/static/wish_pool_icons/phone.png">
						<block slot="value">
							<input class="form-input" v-model.trim="contact" type="number" placeholder="请输入联系方式"
								disabled />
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
				<advanced-lable :content="dynamicLable" class="lable"></advanced-lable>
				<checkbox-group class="checkout-group" @change='checkOther'>
					<view class="checkbox">
						<block v-for="(skill,skillId) in skillList" :key=skillId>
							<checkbox :value="skill.skillName" class="item" color="#f8003d">
								<text class="skill-name">{{skill.skillName}}</text>
							</checkbox>
						</block>
						<checkbox value="其他" class="item" color="#f8003d">
							<text>其他</text>
						</checkbox>
					</view>
				</checkbox-group>
				<view class="slot" v-show="showOther">
					<textarea v-model.trim="wishDesc" placeholder="请输入需求" />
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
				<button class="form-btn" @click="submitForm()">提交</button>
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
				wish: [],
				skillList: []
			};
		},
		created() {
			this.init()
		},
		onLoad() {
			this.contact = uni.getStorageSync('phone')
		},
		onShow() {
			this.contact = uni.getStorageSync('phone')
		},
		methods: {
			async init() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/workerSkill/getAllSkill', {
					type: 1
				})
				if (data.status === 0) {
					this.skillList = data.body
				} else {
					uni.$showMsg(data.message)
				}
			},
			checkOther: function(e) {
				let values = e.detail.value
				console.log(values)
				//todo 待调整
				if (values.includes('其他')) {
					this.showOther = true
					let temp = []
					for (let i = 0; i < values.length; i++) {
						if (values[i] != '其他') {
							temp.push(values[i])
						}
					}
					this.wish = temp
				} else {
					this.showOther = false
					this.wish = values

				}
			},
			datePicker: function(e) {
				this.wishTime = e.detail.value
				console.log(e.detail)
			},
			regionPicker: function(e) {
				this.address = e.detail.value
				console.log(this.address)
			},
			checkInput() {
				if (this.userName == '') {
					uni.showToast({
						title: '请输入姓名',
						icon: 'error'
					})
					return false
				} else if (this.contact == '') {
					uni.showToast({
						title: '请输入手机号',
						icon: 'error'
					})
					return false

				} else if (this.address.toString() == '请选择地址,,') {
					uni.showToast({
						title: '请选择地址',
						icon: 'error'
					})
					return false

				} else if (this.wishDesc == '' && this.showOther) {
					uni.showToast({
						title: '请填写自定义技能',
						icon: 'error'
					})
					return false

				} else if (this.wishTime == "请选择时间") {
					uni.showToast({
						title: '请选择需求时间',
						icon: 'error'
					})
					return false

				}
				return true
			},
			async submitForm() {
				this.checkInput()
				let tempData = {}
				tempData.wishDesc = this.wishDesc
				tempData.address = this.address.toString()
				tempData.wishTime = this.wishTime
				tempData.userName = this.userName
				tempData.contact = this.contact
				tempData.userId = uni.getStorageSync("userId")
				tempData.wish = this.wish.toString()
				if (this.checkInput()) {
					const {
						data
					} = await uni.$http.post(uni.$http.baseURL + '/wishPool/addWish', tempData)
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

	.skill-name {
		width: 100rpx;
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
</style>
