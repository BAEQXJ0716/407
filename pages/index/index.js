Page({
  data: {
    swiperList: [],
    productList: [],
    loading: false
  },

  onLoad() {
    this.getBanners();
    this.getProducts();
  },

  getBanners() {
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/banners`,
      method: 'GET',
      success: (res) => {
        this.setData({
          swiperList: res.data.data
        });
      }
    });
  },

  getProducts() {
    this.setData({ loading: true });
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/products?page=1&limit=10`,
      method: 'GET',
      success: (res) => {
        this.setData({
          productList: res.data.data,
          loading: false
        });
      },
      fail: () => {
        this.setData({ loading: false });
        wx.showToast({
          title: '加载失败',
          icon: 'error'
        });
      }
    });
  },

  goToDetail(e) {
    const productId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/detail/detail?id=${productId}`
    });
  }
})