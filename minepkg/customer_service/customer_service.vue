<template>
	<view class="container">
		<!-- 聊天内容区 -->
		<scroll-view scroll-y="true" @click="clickPage" class="scroll-view" :show-scrollbar="false"
			:scroll-into-view="scrollIntoView" :scroll-with-animation="true">
			<!-- 聊天信息列表组件 -->
			<view v-for="(item,index) in list" :key="index" :id="'chatItem_'+index">
				<chat-item :item="item" :index="index" ref="chatItem"
					:pretime=" index > 0 ? list[index-1].create_time : 0" @preview="previewImage"
					:shownickname="currentChatItem.shownickname"></chat-item>
			</view>
		</scroll-view>
		<!-- 弹出层 -->
		<!-- <free-popup ref="extend" :bodyWidth="240" :bodyHeight="450" :tabbarHeight="98">
			<view class="flex flex-column" style="width: 240rpx;" :style="getMenusStyle">
				<view class="flex-1 flex align-center" hover-class="bg-light" v-for="(item,index) in menusList"
					:key="index" @click="clickEvent(item.event)">
					<text class="font-md pl-3">{{item.name}}</text>
				</view>
			</view>
		</free-popup> -->
		<!-- 底部bar -->
		<view class="bottom-bar">
			<u-input type='textarea' placeholder="请输入..." class="input-block" @focus="()=>showSend=true"
				@blur="()=>showSend=false" />
			<image src="/static/mine_icons/emoji.png" @click="openActionOrEmoticon('emoticon')" class="emoji"></image>
			<image v-if="!showSend" src="/static/mine_icons/pix-icon.png" class="emoji" @click="sendPix()"></image>
			<text v-if="showSend" class="_send" @click="sendMsg()">发送</text>
		</view>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		computed: {
			// 获取蒙版的位置
			maskBottom() {
				return this.KeyboardHeight + uni.upx2px(98)
			},
			// 动态获取菜单高度
			getMenusHeight() {
				let H = 100
				return this.menusList.length * H
			},
			// 获取菜单的样式
			getMenusStyle() {
				return `height: ${this.getMenusHeight}rpx;`
			},
			// 聊天区域bottom
			chatBodyBottom() {
				return `bottom:${uni.upx2px(98) + this.KeyboardHeight}px;top:${this.navBarHeight}px;`
			},
			// 获取操作或者表情列表
			emoticonOrActionList() {
				return (this.mode === 'emoticon' || this.mode === 'action') ? this[this.mode + 'List'] : []
			},
			// 所有信息的图片地址
			imageList() {
				let arr = []
				this.list.forEach((item) => {
					if (item.type === 'emoticon' || item.type === 'image') {
						arr.push(item.data)
					}
				})
				return arr
			}
		},
		watch: {
			mode(newValue, oldValue) {
				if (newValue !== 'action' && newValue !== 'emoticon') {
					this.$refs.action.hide()
				}
				if (newValue !== 'text') {
					uni.hideKeyboard()
				}
			}
		},
		onLoad(e) {
			// 初始化
			// this.connectSocket()
			// this.__init()
			// 创建聊天对象
			// this.chat.createChatObject(this.detail)
			// 监听接收聊天信息
			// this.onOpen()
			uni.connectSocket({
				url: 'wss://1.116.73.156/message'
			});
			uni.onSocketOpen(function(res) {
				console.log('WebSocket连接已打开！');
			});
			uni.$showMsg('WebSocket无法连接！')
			// uni.sendSocketMessage({
			//           data: "msg"
			//         });
			uni.$on('onMessage', this.onMessage)
		},
		destroyed() {
			// 销毁监听接收聊天消息
			uni.$off('onMessage', this.onMessage)

		},
		data() {
			return {
				showSend: false,
				// 模式 text输入文字，emoticon表情，action操作，audio音频
				mode: "text",
				text: '',
				history: [],
				scrollIntoView: "",
				list: [],
				// 扩展菜单列表
				emoticonList: [],
				// 键盘高度
				KeyboardHeight: 0,
				menusList: [],
				navBarHeight: 0,
				list: [],
				// 当前操作的气泡索引
				propIndex: -1,
				// 输入文字
				text: "",
				detail: {
					fromId: 0,
					name: "",
					avatar: "",
					chat_type: "user"
				},
				isCreateConnect: false
			};
		},

		mounted() {
			var statusBarHeight = 0
			// #ifdef APP-PLUS-NVUE
			statusBarHeight = plus.navigator.getStatusbarHeight()
			// #endif
			this.navBarHeight = statusBarHeight + uni.upx2px(90)

			// 监听键盘高度变化
			uni.onKeyboardHeightChange(res => {
				if (this.mode !== 'action' && this.mode !== 'emoticon') {
					this.KeyboardHeight = res.height
				}
				if (this.KeyboardHeight > 0) {
					this.pageToBottom()
				}
			})
			this.pageToBottom()
		},
		methods: {
			sendMsg() {
				this.send()
			},
			connectSocket() {
				this.socket = uni.connectSocket({
					url: 'wss://1.116.73.156/message',
					complete: () => {}
				})
				// 监听连接成功
				this.socket.onOpen(() => this.onOpen())
				// 监听接收信息
				this.socket.onMessage((res) => this.onMessage(res))
				// 监听断开
				this.socket.onClose(() => this.onClose())
				// 监听错误
				this.socket.onError(() => this.onError())
			},
			// 监听打开
			onOpen() {
				// 用户上线
				this.isCreateConnect = true
				console.log('socket连接成功')
				// this.reconnectTime = 0
				this.isOpenReconnect = true
			},
			// 监听关闭
			onClose() {
				// 用户下线
				this.isCreateConnect = false
				this.socket = null
				console.log('socket连接关闭')
			},
			// 监听连接错误
			onError() {
				// 用户下线
				this.isCreateConnect = false
				this.socket = null
				console.log('socket连接错误')
			},
			// 监听接收消息
			onMessage(data) {
				let res = JSON.parse(data.data)
				console.log('监听接收消息', res)
				this.handleOnMessage(res.data)
			},
			// 处理消息
			async handleOnMessage(message) {
				// 添加消息记录到本地存储中
				let {
					data
				} = this.addChatDetail(message, false)
				// 更新会话列表
				this.updateChatList(data, false)
				// 全局通知
				uni.$emit('onMessage', data)
			},
			__init() {
				var total = 20
				var page = Math.ceil(total / 8)
				var arr = []
				//TODO：emoji 获取，show
				// for (var i = 0; i < page; i++) {
				// 	var start = i * 8
				// 	arr[i] = []
				// 	for (var j = 0; j < 8; j++) {
				// 		var no = start + j
				// 		if ((no + 1) > total) {
				// 			continue;
				// 		}
				// 		arr[i].push({
				// 			name: "表情" + no,
				// 			icon: $C.emoticonUrl + no + '.gif',
				// 			event: "sendEmoticon"
				// 		})
				// 	}
				// }
				this.emoticonList = arr
				// 初始化会话列表
				this.connectSocket()
				this.send()
			},
			// 点击页面
			clickPage() {
				this.mode = ''
			},
			// 回到底部
			pageToBottom() {
				// #ifndef APP-NVUE
				setTimeout(() => {
					let lastIndex = this.list.length - 1
					this.scrollIntoView = 'chatItem_' + lastIndex
				}, 300)
				// #endif
			},
			// 聊天区域bottom
			chatBodyBottom() {
				return `bottom:${uni.upx2px(98) + this.KeyboardHeight}px;top:${this.navBarHeight}px;`
			},
			// 发送图片
			sendPix() {
				uni.chooseImage({
					count: 1,
					success: (res) => {
						// 发送到服务器
						// 渲染到页面
						res.tempFilePaths.forEach((item) => {
							this.send('image', item)
						})
					}
				})
			},
			formatSendData() {

			},
			// 发送
			send(type, data = '', options = {}) {
				// 组织数据格式
				switch (type) {
					case 'text':
						data = data || this.text
						break;
					case 'image':
						data = data
						break;
						Î
				}
				let message = this.formatSendData({
					type,
					data,
					options
				})
				// 渲染到页面
				let index = this.list.length
				this.list.push(message)
				// 监听上传进度
				let onProgress = false
				if (message.type !== 'text' && message.type !== 'emoticon' && message.type !== 'card' && !message.data
					.startsWith('http')) {
					onProgress = (progress) => {
						console.log('上传进度：', progress);
					}
				}
				// 发送到服务端
				this.chat.send(message, onProgress).then(res => {
					console.log(res);
					// 发送成功
					this.list[index].id = res.id
					this.list[index].sendStatus = 'success'
				}).catch(err => {
					// 发送失败
					this.list[index].sendStatus = 'fail'
					console.log(err);
				})
				// 发送文字成功，清空输入框
				if (type === 'text') {
					this.text = ''
				}
				// 置于底部
				this.pageToBottom()
			},
			// // 预览图片
			// previewImage(url) {
			// 	uni.previewImage({
			// 		current: url,
			// 		urls: this.imageList,
			// 		indicator: "default"
			// 	})
			// },

		}

	}
</script>

<style lang="scss" scoped>
	.container {
		.scroll-view {
			position: fixed;
			left: 0;
			right: 0;
			bottom: 98rpx;
			box-sizing: border-box;
		}

		.bottom-bar {
			left: 0;
			right: 0;
			// width: 100%;
			height: 98rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 5rpx 15rpx 0rpx rgba(0, 0, 0, 0.18);
			position: fixed;
			bottom: 0rpx;
			display: flex;
			flex-direction: row;
			// justify-content: space-around;
			align-items: center;
			padding: 16rpx 16rpx 16rpx 30rpx;



			.input-block {
				width: 520rpx;
				height: 66rpx;
				background: #EDEDED;
				border-radius: 33rpx;
				padding-left: 40rpx;
				justify-items: center;
			}

			.emoji {
				width: 40rpx;
				height: 40rpx;
				margin-left: 15rpx;
			}
		}
	}

	._send {
		margin-left: 10rpx;
		width: 66rpx;
		text-align: center;
		border-radius: 10rpx;
		border: 1rpx solid #efefef;
		background-color: #ea002f;
		color: #FFFFFF;
		font-size: 25rpx;
	}
</style>
