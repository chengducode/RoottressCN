/**
 * 游戏核心数据 —— 热搜预定：塌房模拟器
 * 包含：账号树节点、所有伪网页内容、搜索索引、线索触发关系
 */

// ========================
// 1. 账号/人物树节点 (The Tree)
// ========================
export const treeNodes = [
  // ---- ROOT: Z神 ----
  {
    id: 'root_z',
    parentId: null,
    type: 'root',
    label: 'Z神（张大猫）',
    subtitle: '疯狂宇宙 MCN 创始人',
    correctName: ['张大猫', '张大猫（Z神）', 'Z神'],
    isRevealed: false,
    avatar: '👤',
    unlockClue: 'clue_z_identity',
  },

  // ---- 分支A：@纯欲小软糖 ----
  {
    id: 'account_a',
    parentId: 'root_z',
    type: 'account',
    label: '@纯欲小软糖',
    subtitle: '颜值赛道 · 粉丝3000w',
    correctName: ['纯欲小软糖'],
    isRevealed: true, // 账号节点默认可见
    avatar: '🍬',
    unlockClue: null,
  },
  {
    id: 'node_a1',
    parentId: 'account_a',
    type: 'person',
    label: '初代·???',
    subtitle: '2017-2018 活跃',
    correctName: ['林晓芸'],
    isRevealed: false,
    avatar: '👩',
    unlockClue: 'clue_a1_contract',
    hint: '她在一场官司中失去了一切',
  },
  {
    id: 'node_a2',
    parentId: 'account_a',
    type: 'person',
    label: '二代·???',
    subtitle: '2019-2021 活跃',
    correctName: ['王美美'],
    isRevealed: false,
    avatar: '👩',
    unlockClue: 'clue_a2_tattoo',
    hint: '耳后的秘密藏不住',
  },
  {
    id: 'node_a3',
    parentId: 'account_a',
    type: 'person',
    label: '现任·???',
    subtitle: '2022至今',
    correctName: ['AI替身', 'AI', 'Deepfake'],
    isRevealed: false,
    avatar: '🤖',
    unlockClue: 'clue_a3_deepfake',
    hint: '她甚至不是人类',
  },

  // ---- 分支B：@霸总顾少 ----
  {
    id: 'account_b',
    parentId: 'root_z',
    type: 'account',
    label: '@霸总顾少',
    subtitle: '剧情赛道 · 粉丝1500w',
    correctName: ['霸总顾少'],
    isRevealed: true,
    avatar: '🤵',
    unlockClue: null,
  },
  {
    id: 'node_b1',
    parentId: 'account_b',
    type: 'person',
    label: '出镜演员·???',
    subtitle: '负责出镜的"霸总"',
    correctName: ['李铁柱'],
    isRevealed: false,
    avatar: '👨',
    unlockClue: 'clue_b1_qcc',
    hint: '他是法人，也是债务人',
  },
  {
    id: 'node_b2',
    parentId: 'account_b',
    type: 'person',
    label: '幕后配音·???',
    subtitle: '磁性低音炮的主人',
    correctName: ['声优阿杰', '阿杰'],
    isRevealed: false,
    avatar: '🎙️',
    unlockClue: 'clue_b2_voice',
    hint: '声音是一个人，脸是另一个人',
  },

  // ---- 分支C：@硬核老王 ----
  {
    id: 'account_c',
    parentId: 'root_z',
    type: 'account',
    label: '@硬核老王',
    subtitle: '知识赛道 · 粉丝800w',
    correctName: ['硬核老王'],
    isRevealed: true,
    avatar: '👴',
    unlockClue: null,
  },
  {
    id: 'node_c1',
    parentId: 'account_c',
    type: 'person',
    label: '真实身份·???',
    subtitle: '这个人到底存不存在？',
    correctName: ['虚构人物', '不存在', 'AI生成'],
    isRevealed: false,
    avatar: '👻',
    unlockClue: 'clue_c1_ip',
    hint: 'IP属地会说话',
  },
]

// ========================
// 2. 线索定义 (Clues)
// ========================
export const clues = {
  // ---- 分支A 线索 ----
  clue_a1_contract: {
    id: 'clue_a1_contract',
    title: '发现：林晓芸的合同纠纷',
    description: '企查查上找到了"林晓芸 诉 疯狂宇宙文化传媒有限公司"的民事判决书。她失去了"小软糖"账号的所有权。',
    revealNodes: ['node_a1'],
    isFound: false,
  },
  clue_a2_tattoo: {
    id: 'clue_a2_tattoo',
    title: '发现：耳后纹身不一致',
    description: '对比2019和2020年的直播切片，"小软糖"耳后多了一个蝴蝶纹身。这不是同一个人。',
    revealNodes: ['node_a2'],
    isFound: false,
  },
  clue_a3_deepfake: {
    id: 'clue_a3_deepfake',
    title: '发现：AI换脸痕迹',
    description: '最近的直播回放中，面部边缘在0.3秒内出现了像素错位——这是Deepfake的特征。',
    revealNodes: ['node_a3'],
    isFound: false,
  },
  // ---- 分支B 线索 ----
  clue_b1_qcc: {
    id: 'clue_b1_qcc',
    title: '发现：顾氏集团是空壳',
    description: '企查查显示"顾氏集团"注册资本100万，实缴0元。法定代表人是"李铁柱"，有3条被执行人信息。',
    revealNodes: ['node_b1'],
    isFound: false,
  },
  clue_b2_voice: {
    id: 'clue_b2_voice',
    title: '发现：声音另有其人',
    description: '闲鱼上有人卖"霸总顾少同款麦克风"，卖家秀视频里的声音和霸总一模一样——但这是个胖子。',
    revealNodes: ['node_b2'],
    isFound: false,
  },
  // ---- 分支C 线索 ----
  clue_c1_ip: {
    id: 'clue_c1_ip',
    title: '发现：IP属地穿帮',
    description: '硬核老王声称在洛杉矶，但微博IP属地显示"河南"。抖音视频窗外的太阳角度也与洛杉矶不符。',
    revealNodes: ['node_c1'],
    isFound: false,
  },
  // ---- Z神线索 ----
  clue_z_identity: {
    id: 'clue_z_identity',
    title: '发现：Z神的真实身份',
    description: '所有线索汇总后，系统自动解析了Z神的加密档案...',
    revealNodes: ['root_z'],
    isFound: false,
  },
}

// ========================
// 3. 伪APP内容数据 (App Content)
// ========================

// ---- 微博 (Weibo) ----
export const weiboData = {
  accounts: {
    xiaoruantang: {
      id: 'xiaoruantang',
      name: '纯欲小软糖',
      verified: true,
      verifyText: '知名美妆博主',
      avatar: '🍬',
      followers: '3042.7万',
      following: '86',
      bio: '分享美好生活💕 合作私信～ 经纪公司：疯狂宇宙',
      ipLocation: '上海',
      posts: [
        {
          id: 'wb_001',
          date: '2026-02-05',
          text: '新年第一天就收到好多礼物～ 爱你们哦 💕\n#纯欲小软糖[超话]# #新年快乐#',
          images: ['📸 九宫格自拍'],
          likes: 52300,
          comments: [
            { user: '追星少女Amy', text: '姐姐好美！！！永远19岁！', likes: 892 },
            { user: '路人甲乙丙', text: '怎么感觉和去年长得不太一样了？是换了化妆师吗', likes: 2341, isClue: true, clueId: 'clue_a2_tattoo' },
            { user: '黑粉集散地', text: '别装了，大家看看2018年的照片对比[笑哭]', likes: 5673, isClue: true, clueId: 'clue_a1_contract' },
          ],
          reposts: 8900,
        },
        {
          id: 'wb_002',
          date: '2026-01-20',
          text: '【已删除的微博】\n"我受够了。这不是我的脸，不是我的名字，甚至不是我的人生。"\n\n⚠️ 该条微博已被用户删除，但互联网有记忆。\n——来自微博缓存快照',
          images: [],
          likes: 0,
          comments: [
            { user: '系统提示', text: '此条微博已被发布者删除', likes: 0 },
          ],
          reposts: 0,
          isDeleted: true,
          isClue: true,
          clueId: 'clue_a2_tattoo',
        },
      ],
    },
    bazong_gushao: {
      id: 'bazong_gushao',
      name: '霸总顾少Official',
      verified: true,
      verifyText: '顾氏集团CEO',
      avatar: '🤵',
      followers: '1523.1万',
      following: '12',
      bio: '顾氏集团 | 一切为了她 💍',
      ipLocation: '北京',
      posts: [
        {
          id: 'wb_003',
          date: '2026-02-03',
          text: '给她的新年礼物，一栋别墅够不够？ [视频]\n#霸总日常# #宠妻狂魔#',
          images: ['🎬 别墅钥匙交接视频'],
          likes: 89200,
          comments: [
            { user: '嗑CP的我', text: '呜呜呜 这就是爱情的样子！', likes: 3200 },
            { user: '阴阳怪气bot', text: '那个"别墅"的定位，我搜了一下好像是某影视基地的样板间[思考]', likes: 7841, isClue: true, clueId: 'clue_b1_qcc' },
            { user: '前员工1号', text: '笑死，拍完他连盒饭都抢着吃，真霸总能这样？', likes: 1203, isClue: true, clueId: 'clue_b1_qcc' },
          ],
          reposts: 12300,
        },
      ],
    },
    hardcore_wang: {
      id: 'hardcore_wang',
      name: '硬核老王',
      verified: true,
      verifyText: '知名科普博主 前MIT教授',
      avatar: '👴',
      followers: '821.5万',
      following: '3',
      bio: '旅居洛杉矶｜物理学教授（退休）｜用科学解读世界',
      ipLocation: '河南',
      posts: [
        {
          id: 'wb_004',
          date: '2026-02-01',
          text: '今天在洛杉矶的实验室里又待了一天。给大家讲讲量子纠缠和意识的关系……（长文）',
          images: ['📸 实验室照片'],
          likes: 31200,
          comments: [
            { user: '较真的理科生', text: '等等……IP属地显示河南？？？教授不是在洛杉矶吗[疑问]', likes: 12453, isClue: true, clueId: 'clue_c1_ip' },
            { user: '天文爱好者', text: '图片里窗外的阳光角度，像是北半球下午3点的样子。但洛杉矶现在应该是凌晨啊？', likes: 8921, isClue: true, clueId: 'clue_c1_ip' },
          ],
          reposts: 5600,
        },
      ],
    },
    z_mystery: {
      id: 'z_mystery',
      name: 'Z-404-NOT-FOUND',
      verified: false,
      verifyText: '',
      avatar: '⬛',
      followers: '0',
      following: '0',
      bio: '如果你能找到这里，说明你已经很接近了。',
      ipLocation: '未知',
      posts: [
        {
          id: 'wb_005',
          date: '2026-02-09',
          text: '万神殿的钥匙不在云端，在每一个被抛弃的人心里。\n\n——Z',
          images: [],
          likes: 1,
          comments: [],
          reposts: 0,
          isClue: true,
          clueId: 'clue_z_identity',
        },
      ],
    },
  },
}

// ---- 小红书 (RedBook) ----
export const redBookData = {
  posts: [
    {
      id: 'rb_001',
      author: '纯欲小软糖',
      avatar: '🍬',
      title: '巴黎铁塔下的OOTD 🗼',
      images: ['📸 巴黎街拍照片'],
      text: '终于来到梦想中的巴黎啦～ 这件裙子是上次直播间的同款哦！\n#OOTD #巴黎旅行 #纯欲穿搭',
      likes: 82300,
      collects: 45600,
      comments: [
        { user: '火眼金睛', text: '姐妹们看镜子里的倒影……她旁边有个男人？？？被P掉了但是影子还在！', likes: 14320, isClue: true, clueId: 'clue_a1_contract' },
        { user: '义乌小商品', text: '这个背景……我怎么觉得是义乌那个欧洲小镇拍的不是真巴黎[捂脸]', likes: 9870 },
      ],
      tags: ['OOTD', '巴黎', '纯欲小软糖'],
    },
    {
      id: 'rb_002',
      author: '匿名用户8847',
      avatar: '🔒',
      title: '从MCN逃出来的第387天',
      images: [],
      text: '当初签约的时候以为是圆梦，结果就是卖了自己的脸和名字。\n合同里有一条——离开公司后，你不能以自己的脸出现在任何社交平台上。因为你的脸已经属于那个"角色"了。\n别问我是谁。我曾经是你们很喜欢的一个人。\n#前网红的自白 #MCN黑幕',
      likes: 234500,
      collects: 189000,
      comments: [
        { user: '吃瓜一线', text: '这描述好像是某个甜妹博主……不敢说名字', likes: 45000, isClue: true, clueId: 'clue_a1_contract' },
        { user: '法律人小李', text: '这种合同条款在法律上叫"竞业禁止"的变体，是有可能被认定无效的', likes: 23100 },
      ],
      tags: ['MCN黑幕', '前网红'],
    },
    {
      id: 'rb_003',
      author: '霸总的小娇妻💕',
      avatar: '👰',
      title: '老公又给我买了一柜子的包包！',
      images: ['📸 满柜子的名牌包'],
      text: '嘻嘻 顾先生说了，我喜欢什么他就买什么～\n不过我最喜欢的还是他本人啦 💕',
      likes: 56000,
      collects: 12000,
      comments: [
        { user: '鉴定师大V', text: '放大看第三张图……那个Hermès的走线是歪的，99%是高仿A货[微笑]', likes: 32100, isClue: true, clueId: 'clue_b1_qcc' },
      ],
      tags: ['霸总顾少', '甜蜜日常'],
    },
  ],
}

// ---- 抖音 (Douyin) ----
export const douyinData = {
  videos: [
    {
      id: 'dy_001',
      author: '纯欲小软糖',
      avatar: '🍬',
      title: '直播切片：凌晨3点的素颜',
      description: '来源：粉丝录屏。2021年3月，小软糖直播时忘关摄像头，被拍到耳后有一个蝴蝶纹身。而2018年的直播中同一位置什么都没有。',
      duration: '00:47',
      likes: 892000,
      comments: [
        { user: '福尔摩斯在线', text: '我把2018和2021的截图放一起了——这根本不是同一个人！泪痣的位置都不一样', likes: 67000, isClue: true, clueId: 'clue_a2_tattoo' },
        { user: '不愿透露姓名的前同事', text: '当年公司内部都知道换人了，只是签了保密协议不能说', likes: 34200, isClue: true, clueId: 'clue_a1_contract' },
      ],
      tags: ['直播事故', '纯欲小软糖'],
    },
    {
      id: 'dy_002',
      author: '纯欲小软糖',
      avatar: '🍬',
      title: '最新直播回放：半脸出镜',
      description: '注意看0:23秒处——画面右侧面部边缘出现了0.3秒的像素错位和色彩偏移。这不是网络卡顿，这是实时AI换脸（Deepfake）的特征性伪影。',
      duration: '02:15',
      likes: 456000,
      comments: [
        { user: 'AI研究员', text: '这个锯齿状边缘是典型的GAN生成伪影。她用的应该是DeepFaceLive或类似工具，实时套脸直播。', likes: 89000, isClue: true, clueId: 'clue_a3_deepfake' },
        { user: '普通观众', text: '我还以为是我网卡了……', likes: 12300 },
      ],
      tags: ['AI换脸', 'Deepfake'],
    },
    {
      id: 'dy_003',
      author: '硬核老王',
      avatar: '👴',
      title: '【深度科普】为什么月球背面没有外星人基地？',
      description: '注意视频02:31处，窗外清晰可见的阳光角度和树影方向。以洛杉矶的纬度和发布时间推算，这个光照角度完全不可能出现在南加州。更像是北纬34度、东经113度——也就是河南郑州附近。',
      duration: '08:42',
      likes: 234000,
      comments: [
        { user: '气象学博士', text: '科学分析：窗外阳光入射角约55度，结合发布时间推算，这更像是中国中部地区下午3点的太阳高度角，而不是洛杉矶。', likes: 78000, isClue: true, clueId: 'clue_c1_ip' },
      ],
      tags: ['科普', '硬核老王'],
    },
  ],
}

// ---- 企查查 (QiChaCha) ----
export const qichachaData = {
  companies: {
    crazy_universe: {
      name: '疯狂宇宙文化传媒有限公司',
      legalPerson: '张大猫',
      registeredCapital: '5000万人民币',
      paidCapital: '5000万',
      status: '存续',
      established: '2016-03-15',
      address: '上海市静安区某创意园区',
      scope: '文化传媒、互联网信息服务、演出经纪',
      shareholders: [
        { name: '张大猫', percent: '65%', amount: '3250万' },
        { name: '深圳星河资本', percent: '25%', amount: '1250万' },
        { name: '王某某', percent: '10%', amount: '500万' },
      ],
      lawsuits: [
        {
          id: 'case_001',
          title: '林晓芸 诉 疯狂宇宙文化传媒有限公司 人格权纠纷',
          date: '2019-06-12',
          court: '上海市静安区人民法院',
          result: '驳回原告全部诉讼请求。法院认定，根据《经纪合约》第14条，账号"纯欲小软糖"的所有知识产权及相关人格形象权均归属于公司。',
          isClue: true,
          clueId: 'clue_a1_contract',
        },
      ],
    },
    gushi_group: {
      name: '顾氏集团控股有限公司',
      legalPerson: '李铁柱',
      registeredCapital: '100万人民币',
      paidCapital: '0万',
      status: '存续（注意：该公司已被列入经营异常名录）',
      established: '2020-08-01',
      address: '浙江省杭州市某共享办公位',
      scope: '企业管理咨询',
      shareholders: [
        { name: '李铁柱', percent: '100%', amount: '0万（认缴未实缴）' },
      ],
      lawsuits: [
        {
          id: 'case_002',
          title: '某银行 诉 李铁柱 金融借款合同纠纷',
          date: '2022-03-20',
          court: '杭州市余杭区人民法院',
          result: '被告李铁柱需偿还借款本金23万元及利息。被告已被列入失信被执行人名单。',
          isClue: true,
          clueId: 'clue_b1_qcc',
        },
      ],
      riskInfo: '⚠️ 该公司法定代表人李铁柱有 3 条被执行人信息，累计金额 47 万元。',
    },
  },
}

// ---- 闲鱼 (XianYu) ----
export const xianyuData = {
  listings: [
    {
      id: 'xy_001',
      seller: '声音很好听的胖子',
      avatar: '🎤',
      title: '出一个几乎全新的Rode NT1专业麦克风',
      price: '¥1,200',
      originalPrice: '¥2,499',
      description: '用了半年，音质极好。适合配音、直播、录歌。\n可以试听效果，加我V发录音demo～',
      location: '上海市·静安区',
      images: ['📸 麦克风实拍图'],
      comments: [
        { user: '好耳朵', text: '卖家发了一段试听，那个声音我怎么觉得好熟悉？？像霸总顾少[震惊]', likes: 892, isClue: true, clueId: 'clue_b2_voice' },
      ],
      isClue: true,
      clueId: 'clue_b2_voice',
    },
    {
      id: 'xy_002',
      seller: '断舍离少女',
      avatar: '🛍️',
      title: '出Hermès Kelly 28 金扣',
      price: '¥8,500',
      originalPrice: '¥98,000',
      description: '海外购入，发票齐全。\n⚠️ 实际为高仿A货，介意勿拍。',
      location: '上海市·静安区',
      images: ['📸 包包照片'],
      comments: [
        { user: '侦探小分队', text: '这个发货地址……和小软糖小红书里晒的落地窗是同一个小区！', likes: 2341 },
        { user: '吃瓜路人', text: '所以霸总的"小娇妻"和小软糖住同一栋楼？什么MCN大乱炖', likes: 4521, isClue: true, clueId: 'clue_b1_qcc' },
      ],
    },
  ],
}

// ========================
// 4. 搜索索引 (Search Index)
// ========================
export const searchIndex = {
  '小软糖': [
    { app: 'weibo', url: 'weibo/xiaoruantang', title: '纯欲小软糖的微博' },
    { app: 'redbook', url: 'redbook/rb_001', title: '巴黎铁塔下的OOTD' },
    { app: 'douyin', url: 'douyin/dy_001', title: '直播切片：凌晨3点的素颜' },
  ],
  '纯欲小软糖': [
    { app: 'weibo', url: 'weibo/xiaoruantang', title: '纯欲小软糖的微博' },
    { app: 'redbook', url: 'redbook/rb_001', title: '巴黎铁塔下的OOTD' },
    { app: 'douyin', url: 'douyin/dy_001', title: '直播切片：凌晨3点的素颜' },
    { app: 'douyin', url: 'douyin/dy_002', title: '最新直播回放：半脸出镜' },
  ],
  '林晓芸': [
    { app: 'qichacha', url: 'qichacha/crazy_universe', title: '疯狂宇宙文化传媒有限公司 - 涉诉信息' },
  ],
  '霸总': [
    { app: 'weibo', url: 'weibo/bazong_gushao', title: '霸总顾少Official的微博' },
    { app: 'redbook', url: 'redbook/rb_003', title: '老公又给我买了一柜子的包包！' },
  ],
  '霸总顾少': [
    { app: 'weibo', url: 'weibo/bazong_gushao', title: '霸总顾少Official的微博' },
    { app: 'redbook', url: 'redbook/rb_003', title: '老公又给我买了一柜子的包包！' },
    { app: 'qichacha', url: 'qichacha/gushi_group', title: '顾氏集团控股有限公司' },
  ],
  '顾氏集团': [
    { app: 'qichacha', url: 'qichacha/gushi_group', title: '顾氏集团控股有限公司' },
  ],
  '李铁柱': [
    { app: 'qichacha', url: 'qichacha/gushi_group', title: '顾氏集团控股有限公司 - 法人信息' },
  ],
  '硬核老王': [
    { app: 'weibo', url: 'weibo/hardcore_wang', title: '硬核老王的微博' },
    { app: 'douyin', url: 'douyin/dy_003', title: '【深度科普】为什么月球背面没有外星人基地？' },
  ],
  '疯狂宇宙': [
    { app: 'qichacha', url: 'qichacha/crazy_universe', title: '疯狂宇宙文化传媒有限公司' },
  ],
  'MCN': [
    { app: 'redbook', url: 'redbook/rb_002', title: '从MCN逃出来的第387天' },
    { app: 'qichacha', url: 'qichacha/crazy_universe', title: '疯狂宇宙文化传媒有限公司' },
  ],
  '整容': [
    { app: 'douyin', url: 'douyin/dy_001', title: '直播切片对比：这还是同一个人吗？' },
  ],
  'AI换脸': [
    { app: 'douyin', url: 'douyin/dy_002', title: '最新直播回放：Deepfake疑云' },
  ],
  'Deepfake': [
    { app: 'douyin', url: 'douyin/dy_002', title: '最新直播回放：半脸出镜' },
  ],
  '声优': [
    { app: 'xianyu', url: 'xianyu/xy_001', title: '出一个几乎全新的Rode NT1专业麦克风' },
  ],
  '配音': [
    { app: 'xianyu', url: 'xianyu/xy_001', title: '出一个几乎全新的Rode NT1专业麦克风' },
  ],
  'Z神': [
    { app: 'weibo', url: 'weibo/z_mystery', title: 'Z-404-NOT-FOUND 的微博' },
    { app: 'qichacha', url: 'qichacha/crazy_universe', title: '疯狂宇宙文化传媒有限公司' },
  ],
  '张大猫': [
    { app: 'qichacha', url: 'qichacha/crazy_universe', title: '疯狂宇宙文化传媒有限公司 - 股东信息' },
  ],
}
