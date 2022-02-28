//存放数据
const state = {
	openId: '',
	code: '',
	// authCode: '',
	userName: '',
	phone: '',
	avator: '/static/avator_icons/avator-default.png',
	userId: '',
	userType: '',
	fileId: '',
}
//派生数据
const getters = {
	openId: (state) => state.openId,
	code: (state) => state.code,
	// authCode: (state) => state.authCode,
	userName: (state) => state.userName,
	phone: (state) => state.phone,
	avator: (state) => state.avator,
	userId: (state) => state.userId,
	userType: (state) => state.userType,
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
	// setAuthCode(state, authCode) {
	// 	state.authCode = authCode
	// 	this.commit('user/saveAuthCodeToStorge')
	// },
	setCode(state, code) {
		state.code = code
	},
	saveToStorge(state) {
		uni.setStorageSync('openId', state.openId)
	},
	// saveAuthCodeToStorge(state) {
	// 	uni.setStorageSync('authCode', state.authCode)
	// },
	saveAvator(state) {
		uni.setStorageSync('avator', state.avator)

	}
}
//异步改变
const actions = {
	setOpenID({
		commit
	}, openid) {
		commit('setOpenId', openid)
	},
	// 0({
	// 	commit
	// }, authCode) {
	// 	commit('setAuthCode', authCode)
	// },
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
}
export default {
	namespaced: true,
	state,
	actions,
	getters,
	mutations
}
