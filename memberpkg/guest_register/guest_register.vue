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
			submitForm() {
				this.$refs.avatar.upload()
			},
			submit() {

			}
		}
	}
</script>

<style lang="scss" scoped>

</style>
