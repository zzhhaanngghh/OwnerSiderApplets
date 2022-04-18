<template>
	<view class="register-form">
		<register-form @sumbit="submit" :btn_title="btn_title"></register-form>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				btn_title: "完成"
			}
		},
		methods: {
			// submitForm() {
			// 	this.$refs.avatar.upload()
			// },
			// async registerUser() {
			// 	const {
			// 		data
			// 	} = await uni.$http.post(uni.$http.baseUrl + '/user/registerUser', form)
			// 	if (data.message === '成功') {
			// 		uni.$showMsg('注册成功', 'success')
			// 	} else {
			// 		// uni.$showMsg('注册失败', 'error')
			// 		uni.showToast({
			// 			title: "注册失败",
			// 			icon: "error"
			// 		})
			// 	}
			// },
			// submit(form) {
			// 	console.log(form)
			// 	this.registerUser()
			// 	uni.switchTab({
			// 		url: "/pages/home/home"
			// 	})
			// }
		}
	}
</script>

<style lang="scss" scoped>

</style>
