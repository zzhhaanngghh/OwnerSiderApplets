<template>
	<view>
		<view class="submit">
			<view class="submit-chat">
				<!-- 文本框 -->
				<textarea auto-height="true" class="chat-send btn" @input="inputs" @focus="focus"
					v-model="msg"></textarea>
				<view class="bt-img" @tap="emoji">
					<image src="/static/emoji.png"></image>
				</view>
				<!-- <view class="bt-img" @tap="more">
					<image src="/static/pix.png"></image>
				</view> -->
				<view class="bt-img" @tap="sendImg('album')">
					<image src="/static/pix.png"></image>
				</view>
			</view>
			<!-- 表情 -->
			<view class="emoji" :class="{displaynone:!isemoji}">
				<view class="emoji-send">
					<!-- 删除表情 -->
					<!-- <view class="emoji-send-det" @tap="emojiBack">
						<image src="/static/emoji.png"></image>
					</view> -->
					<view class="emoji-send-bt" @tap="emojiSend">发送</view>
				</view>
				<emoji @emotion="emotion" :height="260"></emoji>
			</view>
			<!-- 更多 -->
			<!-- <view class="more" :class="{displaynone:!ismore}">
				<view class="more-list" @tap="sendImg('album')">
					<image src="/static/logo.png"></image>
					<view class="more-list-title">图片</view>
				</view>
				<view class="more-list" @tap="sendImg('camera')">
					<image src="/static/logo.png"></image>
					<view class="more-list-title">拍照</view>
				</view>
			</view> -->
		</view>
	</view>
</template>

<script>
	export default {
		name: 'submit',
		data() {
			return {
				isemoji: false,
				ismore: false,
				pageY: 0,
				msg: "",
				// 直接引用地址可能出不来，需要用require
				timer: '', //计时器
				vlength: 0
			};
		},
		methods: {
			//获取高度方法
			getElementHeight() {
				const query = uni.createSelectorQuery().in(this);
				query.select('.submit').boundingClientRect(data => {
					this.$emit('heights', data.height);
				}).exec();
			},
			// 表情
			emoji() {
				this.isemoji = !this.isemoji;
				//切换的时候关闭其功能
				this.ismore = false
				//切换高度
				setTimeout(() => {
					this.getElementHeight();
				}, 10)
			},
			//接收表情
			emotion(e) {
				console.log(e),
					this.msg = this.msg + e
			},
			//文字发送
			inputs(e) {
				var chatm = e.detail.value;
				var pos = chatm.indexOf('\n');
				// 检索字符串没有数据，返回-1
				// if (pos != -1 && chatm.length > 1) {
				// this.$emit('inputs', this.msg);
				// setTimeout(() => {
				// 	this.msg = '';
				// }, 0)
				// }

				if (pos != -1 && chatm.length > 1) {
					// 0为表情和文字
					this.send(this.msg, 0)
				}

			},
			// 输入框聚焦
			focus() {
				//关闭其他项
				this.isemoji = false;
				this.ismore = false;
				setTimeout(() => {
					this.getElementHeight()
				}, 10)
			},
			// 表情内发送
			emojiSend() {
				// if (this.msg.length > 0) {
				// 	this.$emit('inputs', this.msg);
				// 	setTimeout(() => {
				// 		this.msg = '';
				// 	}, 0)
				// }

				if (this.msg.length > 0) {
					//0为表情和文字
					this.send(this.msg, 0)
				}
			},
			// 表格退格
			// emojiBack() {
			// 	if (this.msg.length > 0) {
			// 		this.msg = this.msg.substring(0, this.msg.length - 1);
			// 	}
			// },
			//图片发送
			sendImg(e) {
				let count = 9;
				if (e == 'album') {
					count = 9;
				} else {
					count = 1;
				}
				uni.chooseImage({
					count: count, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: [e], //从相册选择
					// success: function (res) { //用function的方式会找不到send方法
					success: (res) => {
						console.log(JSON.stringify(res.tempFilePaths));
						const filePaths = res.tempFilePaths;
						for (let i = 0; i < filePaths.length; i++) {
							// this.send(filePaths[i], 1)
							uni.uploadFile({
								url: uni.$http.baseURL + '/file/upload',
								filePath: filePaths[i],
								name: 'file',
								formData: {
									'fileType': 1
								},
								success: (resupload) => {
									const result = JSON.parse(resupload.data);
									console.log(result, '图片');
									if (result.status == 0) {
										let pixUrl = uni.$http.baseURL + '/file/download?fileId=' +
											result.body.fileId
										this.send(pixUrl, 1)
									}

								},
							})
						}
					}
				});
			},
			//发送
			send(msg, type) {
				let date = {
					message: msg,
					type: type
				}
				this.$emit('inputs', date);
				setTimeout(() => {
					this.msg = '';
				}, 0)
			}
		}
	};
</script>

<style lang="scss" scoped>
	.submit {
		background: rgba(244, 244, 244, 0.96);
		border-top: 1rpx solid rgba(39, 40, 50, 0.1);
		width: 100%;
		position: fixed;
		bottom: 0;
		z-index: 100;
		// padding-bottom: var(--status-bar-height);
		padding-bottom: env(safe-area-inset-bottom);
	}

	.displaynone {
		display: none;
	}

	.submit-chat {
		width: 100%;
		display: flex;
		align-items: flex-end;
		box-sizing: border-box;
		padding: 14rpx 14rpx;

		image {
			width: 56rpx;
			height: 56rpx;
			margin: 0 10rpx;
			flex: auto;
		}

		.btn {
			flex: auto;
			background-color: #fff;
			border-radius: 10rpx;
			padding: 20rpx;
			max-height: 160rpx;
			margin: 0 10rpx;
		}

		.chat-send {
			line-height: 44rpx;
			border-radius: 30rpx;
		}

		.record {
			line-height: 44rpx;
			text-align: center;
			font-size: 20rpx;
			color: rgba(39, 40, 50, 0.6);
		}
	}

	.emoji {
		width: 100%;
		height: 460rpx;
		background: rgba(236, 237, 238, 1);
		box-shadow: 0rpx 11rpx 0rpx 0rpx rgba(0, 0, 0, 0.1);

		.emoji-send {
			width: 280rpx;
			height: 104rpx;
			padding-top: 24rpx;
			// background-color: rgba(236, 237, 238, 0.8);
			background-color: transparent;
			position: fixed;
			// bottom: 0;
			bottom: env(safe-area-inset-bottom);
			right: 0;
			display: flex;

			.emoji-send-bt {
				flex: 1;
				margin: 0 32rpx 0 20rpx;
				height: 80rpx;
				background: rgba(255, 228, 49, 1);
				font-size: 32rpx;
				text-align: center;
				line-height: 80rpx;
				border-radius: 12rpx;
			}

			.emoji-send-det {
				flex: 1;
				margin-left: 24rpx;
				height: 80rpx;
				background: #fff;
				font-size: 32rpx;
				text-align: center;
				line-height: 80rpx;
				border-radius: 12rpx;

				image {
					width: 42rpx;
					height: 32rpx;
				}
			}
		}
	}

	// .more {
	// 	width: 100%;
	// 	height: 436rpx;
	// 	background: rgba(236, 237, 238, 1);
	// 	box-shadow: 0px 11rpx 0px 0px rgba(0, 0, 0, 0.1);
	// 	bottom: env(safe-area-inset-bottom);
	// 	padding: 8rpx 20rpx;
	// 	box-sizing: border-box;

	// 	.more-list {
	// 		width: 25%;
	// 		text-align: center;
	// 		float: left;
	// 		padding-top: 32rpx;

	// 		image {
	// 			width: 72rpx;
	// 			height: 72rpx;
	// 			padding: 24rpx;
	// 			background: rgba(255, 255, 255, 1);
	// 			border-radius: 24rpx;
	// 		}

	// 		.more-list-title {
	// 			font-size: 24rpx;
	// 			color: rgba(39, 40, 50, 0.5);
	// 			line-height: 34rpx;
	// 		}
	// 	}
	// }
</style>
