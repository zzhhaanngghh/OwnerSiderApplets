<template>
	<view class="container">
		<input type="text" v-model="text" placeholder="input message" />
		<u-button @click="startRequest()" size="30">建立连接</u-button>
		<!-- 底部bar -->
		<view class="bottom-bar">
			<view class="">
				<textarea type="text" value="" placeholder="请输入..." class="input-block" />
			</view>
			
			<!-- <image src="" mode=""></image> -->
			<image src="/static/mine_icons/emoji.png" class="emoji"></image>
			<image src="/static/mine_icons/pix-icon.png" class="emoji"></image>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad() {
			// this.connetSocketInit()
			const content = {}
			content.fromId = uni.getStorageSync('openId')
			content.isCreateConnect = true
			const sendData = JSON.stringify(content)
			this.socketTask = uni.connectSocket({
				url: 'wss://note.zjut.club/message',
				header: {
					'content-type': 'application/json'
				},
				method: 'GET',
				complete: (res) => {
					console.log(res)
				}
			});
		},
		data() {
			return {
				text: '',
				history: [],
				// placeholder: "margin-left: 40rpx;align-self: center;",

				// socketTask: null,
				// is_open_socket: false
			};
		},
		beforeDestroy() {
			// this.closeSocket()
		},
		methods: {
			// 	connetSocketInit() {
			// 		const content = {}
			// 		content.fromId = uni.getStorageSync('openId')
			// 		content.isCreateConnect=true
			// 		const sendData = JSON.stringify(content)
			// 		this.socketTask = uni.connectSocket({
			// 			url: 'ws://note.zjut.club/message',
			// 			header: {
			// 				'content-type': 'application/json'
			// 			},
			// 			method: 'GET',
			// 			success(data) {
			// 				console.log("websocket连接成功")
			// 			}
			// 		});
			// 		this.socketTask.onOpen((res) => {
			// 			console.log("连接正常打开中")
			// 			this.is_open_socket = true

			// 			this.socketTask.send({
			// 				data: sendData,
			// 				async success(res) {
			// 					console.log(res)
			// 					console.log("消息发送成功")
			// 				},
			// 			});

			// 			this.socketTask.onMessage(function(res) {
			// 				console.log("收到的消息" + res.data)
			// 			});
			// 		})
			// 		this.socketTask.onClose(function() {
			// 			console.log("连接已经关闭")
			// 		})
			// 	},
			// 	closeSocket() {
			// 		this.socketTask.close({
			// 			success(res) {
			// 				this.is_open_socket = false;
			// 				console.log("关闭成功", res)
			// 			},
			// 			fail(err) {
			// 				console.log("关闭成功", err)
			// 			}
			// 		})
			// 	},
			// 	startRequest() {
			// 		// if (this.is_open_socket) {
			// 			this.socketTask.send({
			// 				data: "发送一个消息",
			// 				async success() {
			// 					console.log("消息发送成功")
			// 				}
			// 			})
			// 		}
			// 	// }

		}

	}
</script>

<style lang="scss" scoped>
	.container {
		.bottom-bar {
			width: 750rpx;
			height: 98rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.18);
			position: fixed;
			bottom: 0rpx;
			display: flex;
			flex-direction: row;
			// justify-content: space-around;
			align-items: center;
			padding: 0 30rpx;
			


			.input-block {
				width: 520rpx;
				height: 66rpx;
				background: #EDEDED;
				border-radius: 33rpx;
				padding-left: 40rpx;
				justify-items: center;
			}
			.emoji{
				width: 40rpx;
				height: 40rpx;
				margin-left: 25rpx;
			}
			// & /deep/ .placeholder{
			// 	margin-left: 40rpx;
			// }


		}
	}
</style>
