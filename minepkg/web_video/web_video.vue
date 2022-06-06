<template>
	<view class="container">
		<web-view :src="webSrc" :webview-styles="webviewStyles"></web-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				webSrc: "",
				webviewStyles: {
					// progress: false //必须要设置为false
				}
			};
		},
		onLoad(para) {
			this.webSrc = para.src
		}
	}
</script>

<style lang="scss">
	.container {
		width: 100%;
		height: 100%;
		background-color: #000000;
	}
</style>
