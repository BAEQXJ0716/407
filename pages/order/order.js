Page({
  data: {
    orderList: [],
    activeTab: 'all'
  },

  onLoad() {
    this.getOrderList();
  },

  onShow() {
    this.getOrderList();
  },

  getOrderList() {
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/orders`,
      method: 'GET',
      success: (res) => {
        this.setData({
          orderList: res.data.data
        });
      }
    });
  },

  switchTab(e) {
    this.setData({
      activeTab: e.currentTarget.dataset.tab
    });
  },

  viewDetail(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/order/detail/detail?id=${orderId}`
    });
  },

  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/orders/${orderId}`,
      method: 'DELETE',
      success: () => {
        wx.showToast({
          title: '订单已取消',
          icon: 'success'
        });
        this.getOrderList();
      }
    });
  }
})