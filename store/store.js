import Vue from "vue"
import Vuex from 'vuex'
import user from './module/user.js'
Vue.use(Vuex)

const store = new Vuex.Store({
	//挂载模块
	modules: {
		user
	}
})

export default store
