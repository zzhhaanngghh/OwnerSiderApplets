<template>
	<view class="form-container">
		<!-- 绑定房源信息 -->
		<form @submit="formSubmit" @reset="formReset">
			<view class="form-item">
				<view class="top">

					<image src="/static/house_info_icons/house_location.png" class="icon"></image>
					<view class="title">地产位置</view>
				</view>
				<input class="form-input" name="address" placeholder="请输入地产位置" />
			</view>
			<view class="form-item">
				<view class="top">

					<image src="/static/house_info_icons/house_name.png" class="icon"></image>
					<view class="title">地产名称</view>
				</view>
				<input class="form-input" name="estateName" placeholder="请输入地产名称" />
			</view>
			<view class="form-item">
				<view class="top">

					<image src="/static/house_info_icons/project_name.png" class="icon"></image>
					<view class="title">项目名称</view>
				</view>
				<input class="form-input" name="projectName" placeholder="请输入项目名称" />
			</view>
			<view class="form-item">
				<view class="top">
					<image src="/static/house_info_icons/building.png" class="icon"></image>
					<view class="title">楼栋</view>
				</view>
				<uni-combox :value="building" :border="false" @input="selectItemBuilding"
					:candidates="candidatesBuilding" placeholder="请选择楼栋" style="width: 200rpx;"></uni-combox>
			</view>
			<view class="form-item">
				<view class="top">
					<image src="/static/house_info_icons/cell.png" class="icon"></image>
					<view class="title">单元</view>
				</view>
				<uni-combox :value="unit" :border="false" @input="selectItemUnit" :candidates="candidatesUnit"
					placeholder="请选择单元" style="width: 200rpx;"></uni-combox>
			</view>
			<view class="form-item">
				<view class="top">
					<image src="/static/house_info_icons/house_num.png" class="icon"></image>
					<view class="title">房号</view>
				</view>
				<!-- <uni-combox :value="num" :border="false" @input="selectItemNum" :candidates="candidates"
					placeholder="请选择房号" style="width: 200rpx;"></uni-combox> -->
				<input class="form-input" name="num" placeholder="请输入房号" />
			</view>
			<view class="form-item">
				<view class="top">
					<image src="/static/house_info_icons/house_type.png" class="icon"></image>
					<view class="title">房型</view>
				</view>
				<uni-combox :value="estateType" :border="false" @input="selectItem" :candidates="candidates"
					placeholder="请选择房型" style="width: 200rpx;"></uni-combox>
			</view>
			<view class="form-item">
				<button class="form-btn" form-type="submit">提交</button>
			</view>
		</form>
		<VisualModal :show="showModal" title="提交成功" :content="content" :icon="iconUrl">
		</VisualModal>
	</view>
</template>

<script>
	export default {
		props: {
			btn: String
		},
		onReady() {
			this.prepareRender()
		},
		name: "bind-house-form",
		data() {
			return {
				//初始化数据
				candidatesUnit: [1, 2, 3, 4, 5, 6],
				candidatesBuilding: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
				candidates: [], //可输入下拉框数据
				iconUrl: '/static/other_icons/success.png',
				address: "",
				building: '',
				estateId: "",
				estateName: "",
				estateType: "",
				num: '',
				projectName: "",
				unit: '',
				showModal: false,
				content: ''
			};
		},
		methods: {
			//姓名
			selectItem(name) {
				this.estateType = name;
			},
			selectItemUnit(value) {
				this.unit = value
			},
			selectItemBuilding(value) {
				this.building = value
			},
			async prepareRender() {
				if (this.btn === '提交') {
					this.content = ''
				} else {
					this.content = '请耐心等待工作人员审核 审核结果将以手机短信通知 '
				}
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/constant/getByType', {
					type: 2
				})
				console.log()
				let temp = []
				for (let i = 0; i < data.body.length; i++) {
					temp.push(data.body[i].constantValue)
				}
				this.candidates = temp
			},
			formSubmit: function(e) {
				const data = e.detail.value
				data.building = Number(e.detail.value.building)
				data.num = Number(e.detail.value.num)
				data.unit = Number(e.detail.value.unit)
				this.bindHouse(data)

			},
			async bindHouse(data) {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/realEstate/bind', data)
				console.log(res)
				if (res.message == '成功') {
					this.showModal = true
					uni.$u.sleep(800).then(() => {
						this.showModal = false
						this.$emit('click')
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.form-container {
		margin: 83rpx 30rpx 80rpx 30rpx;
		background: #FFFFFF;
		width: 690rpx;
		height: 700rpx;
		border-radius: 20rpx 20rpx 20rpx 20rpx;
		display: flex;
		flex-direction: column;

		.form-item {
			height: 100rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;

			.top {
				display: inline-flex;
				align-items: center;

				.icon {
					margin-left: 21rpx;
					width: 26rpx;
					height: 25rpx;
				}

				.title {
					color: #333333;
					font-weight: bold;
					font-size: 28rpx;
					margin-left: 15rpx;
				}
			}

			.form-input {
				text-align: right;
			}

			.form-btn {
				height: 88rpx;
				width: 100%;
				margin-top: 100rpx;
				background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
				box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
				border-radius: 44rpx;
			}
		}
	}
</style>
