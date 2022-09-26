import wsRequest from '@/common/websocket.js';
import $C from '@/common/config.js';

//存放数据
const state = () => ({
	openId: '',
	code: '',
	// authCode: '',
	userName: '',
	phone: '',
	avator: '/static/avator_icons/avator-default.png',
	userId: '',
	roleId: '',
	fileId: '',
	user: false,
	chat: null
})
//派生数据
const getters = {
	openId: (state) => state.openId,
	code: (state) => state.code,
	// authCode: (state) => state.authCode,
	userName: (state) => state.userName,
	phone: (state) => state.phone,
	avator: (state) => state.avator,
	userId: (state) => state.userId,
	roleId: (state) => state.roleId,
	chat: (state) => state.chat,
}
//同步改变
const mutations = {
	setOpenId(state, openid) {
		state.openId = openid
		this.commit('user/saveToStorge')
	},
	setAvator(state, avator) {
		state.avator = avator
		this.commit('user/saveAvator')
	},
	setRoleId(state, role) {
		state.roleId = role
		this.commit('user/saveAuthCodeToStorge')
	},
	setUserName(state, user) {
		state.userName = user
		this.commit('user/saveUserNameToStorge')
	},
	setCode(state, code) {
		state.code = code
	},
	saveToStorge(state) {
		uni.setStorageSync('openId', state.openId)
	},
	saveRoleId(state) {
		uni.setStorageSync('roleId', state.roleId)
	},
	saveAvator(state) {
		uni.setStorageSync('avator', state.avator)

	},
	saveUserNameToStorge(state) {
		uni.setStorageSync('userName', state.userName)
	}
}
//异步改变
const actions = {
	// 登录后处理
	createWsSocket({
		state,
		dispatch
	}) {
		console.log("连接socket")
		state.chat = new wsRequest($C.socketUrl, 5000)
		// // 获取会话列表
		// dispatch('getChatList')
		// // 获取离线信息
		// // 获取好友申请列表
		// dispatch('getApply')
		// // 初始化总未读数角标
		// dispatch('updateBadge')

	},
	setOpenID({
		commit
	}, openid) {
		commit('setOpenId', openid)
	},
	setRoleID({
		commit
	}, payload) {
		commit('setRoleId', payload)
	},
	saveStorge({
		commit
	}, payload) {
		commit('saveToStorge', payload)
	},
	setCODE({
		commit
	}, code) {
		commit('setCode', code)
	},
	setAVATOR({
		commit
	}, avator) {
		commit('setAvator', avator)
	},
	setUserName({
		commit
	}, user) {
		commit('setUserName', user)
	},
}
export default {
	namespaced: true,
	state,
	actions,
	getters,
	mutations
}
