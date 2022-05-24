<template>
	<u-popup mode="center" :zoom="zoom" :show="show" :customStyle="{
			overflow: 'hidden',
		}" overlayOpacity="0" :closeOnClickOverlay="closeOnClickOverlay" :safeAreaInsetBottom="false" :duration="400"
		@click="clickHandler">
		<view class="u-modal" :style="{
				width: $u.addUnit(width),
				height:$u.addUnit(height)
			}">
			<image :src="icon" style="width: 88rpx; height: 88rpx;"></image>
			<text class="u-modal__title" v-if="title">{{ title }}</text>
			<view class="u-modal__content" :style="{
					paddingTop: `${title ? 12 : 25}rpx`
				}">
				<slot>
					<text class="u-modal__content__text">{{ content }}</text>
				</slot>
			</view>
		</view>
	</u-popup>
</template>

<script>
	export default {
		props: {
			// 是否展示modal
			show: {
				type: Boolean,
				default: false
			},
			icon: {
				type: String,
				default: ''
			},
			// 标题
			title: {
				type: [String],
				default: ''
			},
			// 弹窗内容
			content: {
				type: String,
				default: ''
			},
			width: {
				type: [String, Number],
				default: '360rpx'
			},
			height: {
				type: [String, Number],
				default: '360rpx'
			}
		},
		name: 'VisualModal',
		data() {
			return {
				loading: false
			}
		},
		onReady() {
			// this.autoClose()
		},
		methods: {
			
			// 点击取消按钮
			// 点击遮罩
			// 从原理上来说，modal的遮罩点击，并不是真的点击到了遮罩
			// 因为modal依赖于popup的中部弹窗类型，中部弹窗比较特殊，虽有然遮罩，但是为了让弹窗内容能flex居中
			// 多了一个透明的遮罩，此透明的遮罩会覆盖在灰色的遮罩上，所以实际上是点击不到灰色遮罩的，popup内部在
			// 透明遮罩的子元素做了.stop处理，所以点击内容区，也不会导致误触发
			clickHandler() {
				if (this.closeOnClickOverlay) {
					this.$emit('close')
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.u-modal {
		width: 360rpx;
		height: 360rpx;
		border-radius: 40rpx;
		overflow: hidden;
		opacity: 0.5;
		background: #000000;
		// background-color: transparent;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		&__title {
			font-size: 34rpx;
			font-weight: bold;
			color: #FFFFFF;
			text-align: center;
			padding-top: 30rpx;
		}

		&__content {
			text-align: center;
			padding: 12rpx 25rpx 25rpx 25rpx;
			@include flex;
			justify-content: center;

			&__text {
				font-size: 34rpx;
				color: #FFFFFF;
				flex: 1;
			}
		}

	}
</style>
