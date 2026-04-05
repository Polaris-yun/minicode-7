Page({
  data: {
    longitude: 113.30807,
    latitude: 23.3329,
    showDetail: false,
    currentMarker: {},
    
    markers: [
      // 农业产业类
      {
        id: 1,
        latitude: 23.3329,
        longitude: 113.30807,
        title: 'A村农机合作社',
        iconPath: '/images/marker-red.png',
        width: 32,
        height: 32,
        color: '#FF6B6B',
        name: 'A村农机合作社',
        manager: '理事长 李建国',
        description: '为村民提供机械化耕种、收割、植保等服务',
        products: '农机服务',
        hours: '08:00 - 18:00',
        image: 'https://img.icons8.com/3d-fluency/94/tractor.png'
      },
      {
        id: 2,
        latitude: 23.3335,
        longitude: 113.3088,
        title: 'A村果园',
        iconPath: '/images/marker-green.png',
        width: 32,
        height: 32,
        color: '#95E77E',
        name: 'A村果园',
        manager: '张三（荔枝）、李四（龙眼）',
        description: '种植荔枝、龙眼等水果，集生产、销售、采摘于一体',
        products: '荔枝、龙眼',
        hours: '采摘季 6月-8月',
        image: 'https://img.icons8.com/3d-fluency/94/grapes.png'
      },
      {
        id: 3,
        latitude: 23.3322,
        longitude: 113.3092,
        title: 'A村蔬菜基地',
        iconPath: '/images/marker-green.png',
        width: 32,
        height: 32,
        color: '#95E77E',
        name: 'A村蔬菜基地',
        manager: '赵国强',
        description: '种植菜心、芥兰等绿色蔬菜，供应批发市场和超市',
        products: '菜心、芥兰',
        hours: '每日采收',
        image: 'https://img.icons8.com/3d-fluency/94/cabbage.png'
      },
      {
        id: 4,
        latitude: 23.3318,
        longitude: 113.3075,
        title: 'A村养殖场',
        iconPath: '/images/marker-green.png',
        width: 32,
        height: 32,
        color: '#95E77E',
        name: 'A村养殖场',
        manager: '承包人 黄志强',
        description: '从事生猪和肉鸡养殖，年出栏规模稳定',
        products: '生猪、肉鸡',
        hours: '全年运营',
        image: 'https://img.icons8.com/3d-fluency/94/pig.png'
      },
      {
        id: 5,
        latitude: 23.3315,
        longitude: 113.3068,
        title: 'A村鱼塘',
        iconPath: '/images/marker-blue.png',
        width: 32,
        height: 32,
        color: '#45AAF2',
        name: 'A村鱼塘',
        manager: '承包人 陈志强',
        description: '进行四大家鱼养殖，对外出租经营',
        products: '草鱼、鲢鱼、鳙鱼、鲤鱼',
        image: 'https://img.icons8.com/3d-fluency/94/fish.png'
      },
      {
        id: 6,
        latitude: 23.3338,
        longitude: 113.3072,
        title: 'A村农产品加工厂',
        iconPath: '/images/marker-orange.png',
        width: 32,
        height: 32,
        color: '#F7B731',
        name: 'A村农产品加工厂',
        manager: '厂长 刘德明',
        description: '对荔枝、龙眼、大米进行烘干、包装等初加工',
        products: '初加工农产品',
        hours: '08:00 - 20:00',
        image: 'https://img.icons8.com/3d-fluency/94/factory.png'
      },
      
      // 公共设施类
      {
        id: 7,
        latitude: 23.3326,
        longitude: 113.3078,
        title: '村民广场',
        iconPath: '/images/marker-purple.png',
        width: 32,
        height: 32,
        color: '#9B59B6',
        name: '村民广场',
        manager: '王建国',
        description: '村民休闲娱乐、健身活动的主要场所',
        products: '健身器材、休闲座椅',
        hours: '全天开放',
        image: 'https://img.icons8.com/3d-fluency/94/park.png'
      },
      {
        id: 8,
        latitude: 23.3324,
        longitude: 113.3083,
        title: '篮球场',
        iconPath: '/images/marker-purple.png',
        width: 32,
        height: 32,
        color: '#9B59B6',
        name: '篮球场',
        manager: '王建国',
        description: '提供篮球运动场地，全天开放',
        products: '标准篮球场',
        hours: '06:00 - 22:00',
        image: 'https://img.icons8.com/3d-fluency/94/basketball.png'
      },
      {
        id: 9,
        latitude: 23.3321,
        longitude: 113.3085,
        title: '老年活动中心',
        iconPath: '/images/marker-purple.png',
        width: 32,
        height: 32,
        color: '#9B59B6',
        name: '老年活动中心',
        manager: '李秀芳',
        description: '为老年人提供棋牌、阅览、休息服务',
        products: '棋牌室、阅览室',
        hours: '08:30 - 18:00',
        image: 'https://img.icons8.com/3d-fluency/94/elderly.png'
      },
      {
        id: 10,
        latitude: 23.3319,
        longitude: 113.3089,
        title: '文化活动中心',
        iconPath: '/images/marker-purple.png',
        width: 32,
        height: 32,
        color: '#9B59B6',
        name: '文化活动中心',
        manager: '赵美英',
        description: '开展图书借阅、文艺排练、村民会议等活动',
        products: '图书室、排练厅',
        hours: '09:00 - 21:00',
        image: 'https://img.icons8.com/3d-fluency/94/cultural-center.png'
      },
      {
        id: 11,
        latitude: 23.3327,
        longitude: 113.3095,
        title: '村卫生站',
        iconPath: '/images/marker-yellow.png',
        width: 32,
        height: 32,
        color: '#FFD93D',
        name: '村卫生站',
        manager: '王丽华',
        description: '提供日常诊疗、医保报销、健康建档等医疗服务',
        products: '全科诊疗',
        hours: '08:00 - 20:00',
        image: 'https://img.icons8.com/3d-fluency/94/hospital.png'
      },
      {
        id: 12,
        latitude: 23.3332,
        longitude: 113.3082,
        title: '阳光小学',
        iconPath: '/images/marker-cyan.png',
        width: 32,
        height: 32,
        color: '#4ECDC4',
        name: '阳光小学',
        manager: '校长 陈志明',
        description: '开设一至六年级，负责适龄儿童义务教育',
        products: '小学教育',
        hours: '07:30 - 17:30',
        image: 'https://img.icons8.com/3d-fluency/94/school.png'
      },
      {
        id: 13,
        latitude: 23.333,
        longitude: 113.3065,
        title: '村口商店',
        iconPath: '/images/marker-brown.png',
        width: 32,
        height: 32,
        color: '#FFB347',
        name: '村口商店',
        manager: '孙建国',
        description: '经营日用百货、粮油副食、农资用品',
        products: '日用百货',
        hours: '07:00 - 22:00',
        image: 'https://img.icons8.com/3d-fluency/94/shop.png'
      },
      {
        id: 14,
        latitude: 23.3323,
        longitude: 113.307,
        title: 'A村村委会',
        iconPath: '/images/marker-red.png',
        width: 32,
        height: 32,
        color: '#FF6B6B',
        name: 'A村村委会',
        manager: '村两委',
        description: '村民事务办理、政策咨询、纠纷调解',
        products: '村民服务',
        hours: '08:30 - 17:30',
        image: 'https://img.icons8.com/3d-fluency/94/city-hall.png'
      }
    ]
  },

  onReady() {
    this.mapCtx = wx.createMapContext('myMap')
  },

  onMarkerTap(e) {
    const markerId = e.detail.markerId
    const marker = this.data.markers.find(m => m.id === markerId)
    if (marker) {
      this.setData({
        showDetail: true,
        currentMarker: marker
      })
    }
  },

  closeDetail() {
    this.setData({
      showDetail: false
    })
  }
})