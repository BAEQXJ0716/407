Page({
  data: {
    product: {},
    quantity: 1,
    selectedSku: {},
    skuList: []
  },

  onLoad(options) {
    const productId = options.id;
    this.getProductDetail(productId);
  },

  getProductDetail(productId) {
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/products/${productId}`,
      method: 'GET',
      success: (res) => {
        this.setData({
          product: res.data.data,
          skuList: res.data.data.skuList || []
        });
      }
    });
  },

  addToCart() {
    if (!getApp().globalData.isLogin) {
      wx.navigateTo({
        url: '/pages/login/login'
      });
      return;
    }

    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/cart`,
      method: 'POST',
      data: {
        productId: this.data.product.id,
        quantity: this.data.quantity,
        sku: this.data.selectedSku
      },
      success: () => {
        wx.showToast({
          title: '已加入购物车',
          icon: 'success'
        });
      }
    });
  },

  buyNow() {
    this.addToCart();
    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/cart/cart'
      });
    }, 1500);
  },

  changeQuantity(e) {
    const type = e.currentTarget.dataset.type;
    let quantity = this.data.quantity;
    
    if (type === 'plus') {
      quantity++;
    } else if (type === 'minus' && quantity > 1) {
      quantity--;
    }
    
    this.setData({ quantity });
  }
})