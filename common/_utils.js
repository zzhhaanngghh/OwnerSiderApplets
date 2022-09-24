export default {
	//时间倒推转换
	backTime(day) {
		if (day == 'all') {
			return {
				queryStartTime: uni.$u.timeFormat(new Date(-1), 'yyyy-mm-dd hh:MM:ss'),
				queryEndTime: uni.$u.timeFormat(false, 'yyyy-mm-dd hh:MM:ss')
			}
		}
		const now = new Date()
		const back = new Date(now.setDate(now.getDate() - day))
		let item = {
			queryStartTime: uni.$u.timeFormat(back, 'yyyy-mm-dd') + " 23:59:59",
			queryEndTime: uni.$u.timeFormat(false, 'yyyy-mm-dd hh:MM:ss')
		}
		// console.log(item)
		return item
	},
	//时间倒推数组
	backTimeArray() {
		let _array = []
		_array.push({
			checked: true,
			text: '今天',
			time: this.backTime(1)
		})
		_array.push({
			checked: false,
			text: '近7天',
			time: this.backTime(7)
		})
		_array.push({
			checked: false,
			text: '近一个月',
			time: this.backTime(30)
		})
		_array.push({
			checked: false,
			text: '近半年',
			time: this.backTime(183)
		})
		_array.push({
			checked: false,
			text: '全部',
			time: this.backTime("all")
		})
		return _array
	},
	//节点筛选转换
	tranferNode(array) {
		let temp = []
		let first = {
			text: "全部",
			rootPartId: "",
			partLevel: "",
			checked: true
		}
		for (let i = 0; i < array.length; i++) {
			let item = {}
			// if (i == 0) {
			// 	item.checked = true
			// } else {
			item.checked = false
			// }
			item.text = array[i].partName
			item.rootPartId = array[i].partId
			item.partLevel = array[i].partLevel
			temp.push(item)
		}
		return [first, ...temp]
	},

	//查询进度列表
	async fectchProgressList(requestParams) {
		let _params = {}
		_params.queryEndTime = requestParams.queryEndTime
		_params.queryStartTime = requestParams.queryStartTime
		_params.rootPartId = requestParams.rootPartId
		_params.estateId = requestParams.estateId
		_params.progressStatus = 3
		const {
			data
		} = await uni.$http.post(uni.$http.baseURL + '/progress/getProgressList', _params)
		if (data.status === 0) {
			return data.body
		} else {
			uni.$showMsg(data.message)
			return []
		}
	},
	//查询房屋节点列表
	async fectchNodeList(params) {
		let _push_form = {}
		_push_form.estateIds = [params.estateId]
		if (params.partLevel == 2) {
			_push_form.rootPartId = params.rootPartId
		} else if (params.partLevel == 3) {
			_push_form.partId = params.rootPartId
		}
		_push_form.type = params.type
		_push_form.queryEndTime = params.queryEndTime
		_push_form.queryStartTime = params.queryStartTime
		_push_form.statusList = [3]
		const {
			data
		} = await uni.$http.post(uni.$http.baseURL + '/estateChronicleEvent/getList', _push_form)
		if (data.status !== 0) {
			uni.$showMsg(data.message)
			return []
		} else {
			return data.body
		}
	},
	access() {
		let cachePath = wx.env.USER_DATA_PATH + "/cache_for_video";
		return new Promise(function(resolve, reject) {
			let fm = wx.getFileSystemManager();
			fm.access({
				path: cachePath,
				success: function(res) {
					resolve();
				},
				fail: function(err) {
					resolve(err);
				}
			});
		});
	},
	mkdir() {
		let cachePath = wx.env.USER_DATA_PATH + "/cache_for_video";
		return new Promise(function(resolve, reject) {
			let fm = wx.getFileSystemManager();
			fm.mkdir({
				dirPath: cachePath,
				recursive: true,
				success: function(res) {
					resolve();
				},
				fail: function(err) {
					resolve(err);
				}
			});
		});
	},
	downloadVideo(fileId) {
		let _url = uni.$http.baseURL + "/file/download?fileId=" + fileId
		let check = this.access()
		console.log(check)
		let mkdir = this.mkdir()
		const downloadTask = wx.downloadFile({
			url: _url, //仅为示例，并非真实的资源
			success: (res) => {
				var filePath = res.tempFilePath;
				var _filePath = wx.env.USER_DATA_PATH + '/cache_for_video/' + fileId + '.mp4'

				const FileSystemManager = wx.getFileSystemManager()
				FileSystemManager.saveFile({ //下载成功后保存到本地
					tempFilePath: res.tempFilePath,
					filePath: _filePath,
					success(res2) {
						if (res2.errMsg == 'saveFile:ok') {
							console.log('文件保存至' + _filePath)
							let videoName = "video_" + fileId
							uni.setStorageSync(videoName, _filePath)
						} else {
							console.log("文件下载报错了")
						}
					},
					fail() {
						console.log("文件下载报错了")

					}
				})
			}
		});
		downloadTask.onProgressUpdate((res) => {
			console.log('下载进度' + res.progress);
			console.log('已经下载的数据长度' + res.totalBytesWritten);
			console.log('预期需要下载的数据总长度' + res.totalBytesExpectedToWrite);
		});
	}
}
