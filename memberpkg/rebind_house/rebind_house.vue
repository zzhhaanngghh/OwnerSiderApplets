<template>
	<view class="container">
		<!-- 绑定房源信息 -->
		<view class="card">
			<u-cell size="large" :iconStyle="iconStyle" title="房源地址" icon="/static/house_info_icons/house_location.png">
				<view slot="value">
					<input class="form-input" v-model.trim="address" placeholder="请输入房源地址" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="地产名称" icon="/static/house_info_icons/house_name.png">
				<view slot="value">
					<input class="form-input" v-model.trim="estateName" placeholder="请输入地产名称" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="项目名称" icon="/static/house_info_icons/project_name.png">
				<view slot="value">
					<input class="form-input" v-model.trim="projectName" placeholder="请输入项目名称" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="楼栋" icon="/static/house_info_icons/building.png">
				<view slot="value">
					<input class="form-input" v-model.trim="building" type="number" placeholder="请输入楼栋" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="单元" icon="/static/house_info_icons/cell.png">
				<view slot="value">
					<input class="form-input" v-model.trim="unit" type="number" placeholder="请输入单元" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="房号" icon="/static/house_info_icons/house_num.png">
				<view slot="value">
					<input class="form-input" v-model.trim="num" type="number" placeholder="请输入房号" />
				</view>
			</u-cell>
			<u-cell size="large" :iconStyle="iconStyle" title="房型" icon="/static/house_info_icons/house_type.png"
				v-model="estateType" @click="showPickerFun(1)">
			</u-cell>
		</view>
		<u-picker closeOnClickOverlay :show="showPicker" :columns="columns" :title="titlePicker"
			@cancel="()=>showPicker=false" @close="()=>showPicker=false" @confirm="confirm"></u-picker>
		<button class="form-btn" @click="formSubmit">提交</button>
		<VisualModal :show="showModal" title="提交成功" :content="content" :icon="iconUrl">
		</VisualModal>
	</view>
</template>

<script>
	export default {

		onReady() {
			this.prepareRender()
		},
		name: "bind-house-form",
		data() {
			return {
				titlePicker: '',
				showPicker: false,
				columns: [
					[]
				],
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
				content: '',
				projectArray: [],
				flag: 0
			};
		},
		created() {
			this.estateType = "请选择房型"
		},
		onLoad(para) {
			let copy = JSON.parse(decodeURIComponent(para.house))
			this.address = copy.address
			this.num = copy.num
			this.unit = copy.unit
			this.estateName = copy.estateName
			this.estateType = copy.estateType
			this.estateId = copy.estateId
			this.building=copy.building
			this.projectName = copy.projectName
			console.log(copy)
		},
		onReady() {
			this.getHouseType()
		},
		methods: {
			//检查输入
			checkInput() {
				if (this.address == '') {
					uni.showToast({
						title: '请输入地产地址',
						icon: 'error'
					})
					return false
				} else if (this.estateName == '') {
					uni.showToast({
						title: '请输入地产名称',
						icon: 'error'
					})
					return false

				}  else if (this.building == '') {
					uni.showToast({
						title: '请填写楼栋号',
						icon: 'error'
					})
					return false

				} else if (this.unit == 0) {
					uni.showToast({
						title: '请填写单元号',
						icon: 'error'
					})
					return false

				} else if (this.num == "") {
					uni.showToast({
						title: '请输入房号',
						icon: 'error'
					})
					return false

				} else if (this.estateType == "") {
					uni.showToast({
						title: '请选择房型',
						icon: 'error'
					})
					return false

				}
				return true
			},
			async getHouseType() {
				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/houseTypeInfo/getAll')
				let temp = []
				for (let i = 0; i < data.body.length; i++) {
					temp.push(data.body[i].typeName)
				}
				this.candidates = temp
			},
			showPickerFun(type) {
				this.flag = type
				switch (type) {
					case 0:
						this.titlePicker = '选择项目'
						this.columns = [this.projectArray]
						break;
					case 1:
						this.titlePicker = '选择房型'
						this.columns = [this.candidates]
						break;
				}
				this.showPicker = true
			},
			confirm(e) {
				switch (this.flag) {
					case 0:
						this.projectName = e.value[0]
						break;
					case 1:
						this.estateType = e.value[0]
						break;
				}

				this.showPicker = false
			},

			async prepareRender() {

				const {
					data
				} = await uni.$http.get(uni.$http.baseURL + '/constant/getByType', {
					type: 4
				})
				let p = []
				for (let i = 0; i < data.body.length; i++) {
					p.push(data.body[i].constantValue)
				}
				this.candidates = p
				// const {
				// 	data: res
				// } = await uni.$http.get(uni.$http.baseURL + '/developer/getProjectList')
				// let t = []
				// for (let i = 0; i < res.body.length; i++) {
				// 	t.push(res.body[i].projectName)
				// }
				// this.projectArray = t
				this.getHouseType()
			},
			formSubmit() {
				const data = {}
				data.estateId=this.estateId
				data.estateName = this.estateName
				data.address = this.address
				data.estateType = this.estateType
				data.projectName = this.projectName
				data.building = Number(this.building)
				data.num = Number(this.num)
				data.unit = Number(this.unit)
				if (this.checkInput()) {
					this.bindHouse(data)
				}
			},
			async bindHouse(data) {
				const {
					data: res
				} = await uni.$http.post(uni.$http.baseURL + '/realEstate/rebind', data)
				if (res.status == 0) {
					if (this.btn === '提交') {
						this.content = ''
					} else {
						this.content = '请耐心等待工作人员审核 审核结果将以手机短信通知 '
					}
					console.log(res)
					// if (res.status === 0) {
					this.showModal = true
					uni.$u.sleep(800).then(() => {
						this.showModal = false
						uni.switchTab({
							url: '/pages/member/member'
						})
					})
				} else {
					uni.$showMsg(res.message)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20rpx 30rpx 0 30rpx;
	}

	.card {
		z-index: 1;
		border: 1rpx solid #EFEFEF;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin-bottom: 100rpx;
	}

	.form-btn {
		height: 88rpx;
		width: 100%;
		background: linear-gradient(90deg, #E62129 0%, #BA000A 100%);
		box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.05);
		border-radius: 44rpx;
		color: #FFFFFF;
	}

	.form-input {
		text-align: right;
	}
</style>
