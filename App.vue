<script>
	export default {
		onLaunch: function() {
			// 初始化登录状态
			// this.$store.dispatch("user/initLogin")
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
			// this.$Socket.reconnect()
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import "@/common/free.css";
	@import "@/common/common.css";
	/*每个页面公共css */
	@import "@/uni_modules/uview-ui/index.scss";
	/* #ifdef MP */
	::-webkit-scrollbar{
		display: none;
	}
	/* #endif */
	page {
		background-color: #f5f5f5;
	}
</style>
