Page({
  data: {
    cartList: [],
    totalPrice: 0,
    checkedAll: false,
    selectedCount: 0
  },

  onLoad() {
    this.getCartList();
  },

  onShow() {
    this.getCartList();
  },

  getCartList() {
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/cart`,
      method: 'GET',
      success: (res) => {
        this.setData({
          cartList: res.data.data
        });
        this.calculateTotal();
      }
    });
  },

  calculateTotal() {
    let total = 0;
    let selectedCount = 0;
    this.data.cartList.forEach(item => {
      if (item.checked) {
        total += item.price * item.quantity;
        selectedCount++;
      }
    });
    this.setData({
      totalPrice: total,
      selectedCount: selectedCount
    });
  },

  updateQuantity(e) {
    const index = e.currentTarget.dataset.index;
    const type = e.currentTarget.dataset.type;
    const cartList = this.data.cartList;
    
    if (type === 'plus') {
      cartList[index].quantity++;
    } else if (type === 'minus' && cartList[index].quantity > 1) {
      cartList[index].quantity--;
    }
    
    this.setData({ cartList });
    this.calculateTotal();
  },

  removeItem(e) {
    const index = e.currentTarget.dataset.index;
    const cartId = this.data.cartList[index].id;
    
    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/cart/${cartId}`,
      method: 'DELETE',
      success: () => {
        this.data.cartList.splice(index, 1);
        this.setData({ cartList: this.data.cartList });
        this.calculateTotal();
      }
    });
  },

  checkout() {
    if (this.data.selectedCount === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'error'
      });
      return;
    }

    wx.navigateTo({
      url: '/pages/order/order'
    });
  }
})