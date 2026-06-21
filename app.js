App({
  onLaunch() {
    this.checkLogin();
  },
  
  checkLogin() {
    wx.checkSession({
      success: () => {
        this.globalData.isLogin = true;
      },
      fail: () => {
        wx.login();
      }
    });
  },

  globalData: {
    isLogin: false,
    userInfo: null,
    apiBaseUrl: 'https://your-api.com'
  }
})