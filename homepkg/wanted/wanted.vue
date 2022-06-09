<template>
	<view class="wish-pool-container">
		<view class="form-container">
			<view class="form-top">
				<u-cell size="large" :iconStyle="iconStyle" title="姓名" icon="/static/wish_pool_icons/user.png">
					<block slot="value">
						<input class="form-input" v-model.trim="workerName" type="text" placeholder="请输入姓名" />
					</block>
				</u-cell>
				<u-cell size="large" :iconStyle="iconStyle" title="联系方式" icon="/static/wish_pool_icons/phone.png">
					<block slot="value">
						<input class="form-input" v-model.trim="contact" type="number" placeholder="请输入联系方式" disabled />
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
				<advanced-lable :content="dynamicLable" class="lable"></advanced-lable>
				<checkbox-group class="checkout-group" @change='checkOther'>
					<view class="checkbox">
						<view v-for="(skill,skillId) in skillList" :key=skillId>
							<checkbox :value="skill.skillName" class="item" color="#f8003d">
								<text class="skill-name">{{skill.skillName}}</text>
							</checkbox>
						</view>
						<checkbox value="其他" color="#f8003d">
							<text>其他</text>
						</checkbox>
					</view>
				</checkbox-group>
				<view class="slot" v-show="showOther">
					<textarea v-model="workerDesc" placeholder="请输入技能" />
				</view>
				<u-cell size="large" :title="dynamicTitle" :border="false" isLink>
					<block slot="value">
						<picker class="date-picker" mode="date" v-model="freeTime" @change="datePicker">
							<view>{{freeTime}} </view>
						</picker>
					</block>
				</u-cell>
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
				dynamicLable: '技能掌握',
				dynamicTitle: '兼职时间',
				showOther: false,
				freeTime: '请选择时间',
				address: ['请选择地址', '', ''],
				iconStyle: {
					width: '28rpx',
					height: '32rpx'
				},
				workerDesc: '',
				workerName: '',
				contact: '',
				skillList: [],
				skillNameList: [],
			};
		},
		created() {
			this.init()
		},
		onLoad() {
			this.contact=uni.getStorageSync('phone')
		},
		onShow() {
			this.contact=uni.getStorageSync('phone')
		},
		methods: {
			//初始化技能列表
			async init() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/workerSkill/getAllSkill', {
					type: 2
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
					this.skillNameList = temp
				} else {
					this.showOther = false
					this.skillNameList = values

				}
			},
			datePicker: function(e) {
				this.freeTime = e.detail.value
				console.log(e.detail)
			},
			regionPicker: function(e) {
				this.address = e.detail.value
				console.log(this.address)
			},
			checkInput() {
				if (this.workerName == '') {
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

				} else if (this.workerDesc == '' && this.showOther) {
					uni.showToast({
						title: '请填写自定义技能',
						icon: 'error'
					})
					return false

				} else if (this.skillNameList.length == 0) {
					uni.showToast({
						title: '请填绑定技能',
						icon: 'error'
					})
					return false

				} else if (this.freeTime == "请选择时间") {
					uni.showToast({
						title: '请选择兼职时间',
						icon: 'error'
					})
					return false

				}
				return true
			},
			async submitForm() {
				let tempData = {}
				tempData.workerDesc = this.workerDesc
				tempData.address = this.address.toString()
				tempData.freeTime = this.freeTime
				tempData.workerName = this.workerName
				tempData.contact = this.contact
				tempData.workerId = uni.getStorageSync("userId")
				tempData.workerSkillName = this.skillNameList
				console.log(tempData)
				if (this.checkInput()) {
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
	.skill-name{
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
