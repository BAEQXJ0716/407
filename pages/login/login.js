Page({
  data: {
    phone: '',
    password: '',
    loading: false
  },

  handlePhoneInput(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  handlePasswordInput(e) {
    this.setData({
      password: e.detail.value
    });
  },

  login() {
    if (!this.data.phone || !this.data.password) {
      wx.showToast({
        title: '请输入账号和密码',
        icon: 'error'
      });
      return;
    }

    this.setData({ loading: true });

    wx.request({
      url: `${getApp().globalData.apiBaseUrl}/auth/login`,
      method: 'POST',
      data: {
        phone: this.data.phone,
        password: this.data.password
      },
      success: (res) => {
        if (res.statusCode === 200) {
          wx.setStorageSync('token', res.data.token);
          wx.setStorageSync('userInfo', res.data.userInfo);
          getApp().globalData.isLogin = true;
          getApp().globalData.userInfo = res.data.userInfo;
          
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          });

          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      },
      fail: () => {
        wx.showToast({
          title: '登录失败',
          icon: 'error'
        });
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  goToRegister() {
    wx.navigateTo({
      url: '/pages/login/register/register'
    });
  }
})