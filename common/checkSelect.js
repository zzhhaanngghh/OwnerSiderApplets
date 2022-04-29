export default {
	async getSelecHouseNode(id) {
		const data = await uni.$http.get(uni.$http.baseUrl + "/realEstatePart/getPartInfoByParentIdAndEstateId", {
			parentId: id,
			estateId: uni.getStorageSync("houseId")
		});
		if (data.status === 0) {
			if (data.body.length != 0) {
				return data.body;
			} else {
				// uni.$showMsg("请先绑定地产检查项信息");
				return []
			}
		} else {
			uni.$showMsg(data.message);
			return []
		}
	},
}
