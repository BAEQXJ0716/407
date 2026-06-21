# 微信小程序电商平台

完整的微信小程序电商解决方案，包含首页、商品列表、商品详情、购物车、订单管理、用户账户等完整功能。

## 项目结构

```
wechat-mini-ecommerce/
├── app.js                    # 应用入口
├── app.json                  # 应用配置
├── app.wxss                  # 应用样式
├── pages/                    # 页面文件夹
│   ├── index/               # 首页
│   ├── product/             # 商品相关
│   │   ├── list/            # 商品列表
│   │   └── detail/          # 商品详情
│   ├── cart/                # 购物车
│   ├── order/               # 订单
│   ├── user/                # 用户中心
│   └── login/               # 登录页
├── utils/                   # 工具函数
│   └── request.js           # API请求封装
├── components/              # 公共组件
└── README.md               # 项目说明
```

## 功能特性

### 1. 首页功能
- ✅ 轮播图展示
- ✅ 分类导航
- ✅ 商品列表展示
- ✅ 加载动画

### 2. 商品详情
- ✅ 商品图片展示
- ✅ 商品信息展示
- ✅ 数量选择
- ✅ 加入购物车
- ✅ 立即购买

### 3. 购物车
- ✅ 购物车列表展示
- ✅ 修改商品数量
- ✅ 删除商品
- ✅ 价格计算
- ✅ 结算功能

### 4. 订单管理
- ✅ 订单列表
- ✅ 订单分类筛选
- ✅ 订单详情查看
- ✅ 订单取消

### 5. 用户中心
- ✅ 用户信息展示
- ✅ 我的订单
- ✅ 收藏夹
- ✅ 收货地址
- ✅ 账户设置
- ✅ 退出登录

### 6. 登录注册
- ✅ 手机号登录
- ✅ 密码验证
- ✅ Token存储
- ✅ 用户信息管理

## 快速开始

### 前置要求
- 微信开发者工具
- Node.js (可选，用于后端接口开发)

### 安装步骤

1. 克隆项目
```bash
git clone https://github.com/BAEQXJ0716/407.git
```

2. 打开微信开发者工具
- 选择 "导入项目"
- 选择项目文件夹
- 输入 AppID (如果没有可先跳过)

3. 配置 API 地址
- 编辑 `app.js` 中的 `apiBaseUrl`
- 替换为您的后端 API 地址

4. 点击编译运行

## API 接口说明

### 必需接口

#### 1. 获取轮播图
```
GET /banners
响应: { data: Array<{id, image, link}> }
```

#### 2. 获取商品列表
```
GET /products?page=1&limit=10
响应: { data: Array<{id, name, image, price, rating, sales}> }
```

#### 3. 获取商品详情
```
GET /products/:id
响应: { data: {id, name, image, price, originalPrice, rating, sales, skuList} }
```

#### 4. 购物车操作
```
# 获取购物车
GET /cart
响应: { data: Array<{id, name, image, price, quantity, checked}> }

# 添加到购物车
POST /cart
Body: {productId, quantity, sku}

# 删除购物车商品
DELETE /cart/:id
```

#### 5. 登录
```
POST /auth/login
Body: {phone, password}
响应: {token, userInfo: {nickName, avatarUrl, phone}}
```

#### 6. 订单操作
```
# 获取订单列表
GET /orders
响应: { data: Array<{id, orderNumber, status, products, totalPrice}> }

# 取消订单
DELETE /orders/:id
```

## 自定义配置

### 修改主题颜色
编辑各个 `.wxss` 文件中的颜色值：
- 主颜色: `#e4393c` (红色)
- 背景色: `#f5f5f5` (浅灰)
- 文字色: `#333` (深灰)

### 修改 tabBar
编辑 `app.json` 中的 `tabBar` 配置

## 常见问题

1. **无法加载页面**
   - 检查 `app.json` 中的页面路径
   - 确保所有文件都已创建

2. **API 请求失败**
   - 检查 `app.js` 中的 `apiBaseUrl` 是否正确
   - 确保后端服务已启动
   - 检查网络连接

3. **登录失败**
   - 确保手机号和密码正确
   - 检查后端的登录接口
   - 查看错误提示信息

## 后端示例

如需后端接口示例，可参考以下技术栈：
- Node.js + Express
- Python + Flask/Django
- Java + Spring Boot
- PHP + Laravel

## 许可证

MIT

## 作者

BAEQXJ0716
