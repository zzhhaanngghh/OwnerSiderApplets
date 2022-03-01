<template>
	<view>
		客服小新
		<u-button @click="startRequest()" size="30">建立连接</u-button>
	</view>
</template>

<script>
	export default {
		onLoad() {
			this.connetSocketInit()
		},
		data() {
			return {
				socketTask: null,
				is_open_socket: false
			};
		},
		beforeDestroy() {
			this.closeSocket()
		},
		methods: {
			connetSocketInit() {
				const content = {}
				content.fromId = uni.getStorageSync('openId')
				content.isCreateConnect=true
				const sendData = JSON.stringify(content)
				this.socketTask = uni.connectSocket({
					url: 'ws://note.zjut.club/message',
					header: {
						'content-type': 'application/json'
					},
					method: 'GET',
					success(data) {
						console.log("websocket连接成功")
					}
				});
				this.socketTask.onOpen((res) => {
					console.log("连接正常打开中")
					this.is_open_socket = true

					this.socketTask.send({
						data: sendData,
						async success(res) {
							console.log(res)
							console.log("消息发送成功")
						},
					});

					this.socketTask.onMessage(function(res) {
						console.log("收到的消息" + res.data)
					});
				})
				this.socketTask.onClose(function() {
					console.log("连接已经关闭")
				})
			},
			closeSocket() {
				this.socketTask.close({
					success(res) {
						this.is_open_socket = false;
						console.log("关闭成功", res)
					},
					fail(err) {
						console.log("关闭成功", err)
					}
				})
			},
			startRequest() {
				// if (this.is_open_socket) {
					this.socketTask.send({
						data: "发送一个消息",
						async success() {
							console.log("消息发送成功")
						}
					})
				}
			// }

		}

	}
</script>

<style lang="scss" scoped>

</style>
