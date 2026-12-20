// ★ 新手主要修改这个文件。文字必须保留引号，数字不用引号。
const settings = {
  music: "assets/audio/bgm.wav", // 背景音乐路径，可改为 bgm.mp3
  click: "assets/audio/click.wav", // 点击音效路径
  volume: 0.35, // 音量：0 到 1
  hoverScale: 1.09 // 悬停放大比例：1.09 表示放大 9%
};
// 建筑介绍、实拍照片及参考资料；可直接修改引号内文字。
// sources 第一项为网络照片所在页面。
// 仅有 id 和 name 的地点只支持悬浮。
const buildingContent = [
  {
    "id": "heping",
    "name": "和平楼",
    "category": "校园历史",
    "photo": "assets/photos/heping.webp",
    "caption": "和平楼",
    "online": false,
    "sources": [
      [
        "档案馆 · 大草坪的前世今生",
        "https://dag.ecust.edu.cn/2014/1218/c6871a46139/page.htm"
      ],
      [
        "上海徐汇 · 校园漫步",
        "https://www.ecust.edu.cn/2024/0412/c767a179482/page.htm"
      ]
    ],
    "desc": "沿攀登路从正校门向北走，路的尽头就是和平楼。它在1954年夏天建成，楼北侧是大草坪。站在草坪上回望，可以看到这座老建筑与从校门延伸过来的校园中轴。"
  },
  {
    "id": "monument",
    "name": "攀登碑",
    "category": "校园地标",
    "photo": "assets/photos/monument.webp",
    "caption": "攀登碑",
    "online": false,
    "sources": [
      [
        "华理新闻网 · 校园文化地标选登",
        "https://news.ecust.edu.cn/99/list.psp"
      ]
    ],
    "desc": "四根向上伸展的方柱在高处弯折，构成了攀登碑的轮廓。设计从化工设备中的塔和管道汲取灵感，把学校的学科特色融进了“攀登”这个主题。"
  },
  {
    "id": "gate",
    "name": "正校门",
    "category": "校园地标",
    "photo": "assets/photos/gate.webp",
    "caption": "徐汇校区南门",
    "online": false,
    "sources": [
      [
        "上海徐汇 · 校园漫步",
        "https://www.ecust.edu.cn/2024/0412/c767a179482/page.htm"
      ]
    ],
    "desc": "正校门是徐汇校区的南门。穿过校门，正前方便是攀登路。道路两侧的梧桐一路延伸到和平楼，初次来访可以沿着这条轴线认识校园。"
  },
  {
    "id": "canteen",
    "name": "第一食堂",
    "category": "校园生活",
    "photo": "assets/photos/canteen.webp",
    "caption": "第一食堂",
    "online": false,
    "sources": [
      [
        "华理新闻网 · 一食堂试营业",
        "https://news.ecust.edu.cn/2019/1205/c6a150115/page.htm"
      ],
      [
        "华理新闻网 · 上海大学生美食节",
        "https://news.ecust.edu.cn/2019/1218/c18a111547/page.htm"
      ]
    ],
    "desc": "2019年11月，第一食堂试营业。食堂在每层出口放置意见簿，让师生吃完饭就能写下建议，工作人员当天给予答复。这里也曾迎来第二届上海大学生美食节的各校风味菜。"
  },
  {
    "id": "nobel",
    "name": "诺奖中心",
    "category": "科研空间",
    "photo": "assets/photos/nobel.webp",
    "caption": "诺奖中心",
    "online": false,
    "sources": [
      [
        "科学网 · 费林加与华理",
        "https://news.ecust.edu.cn/2024/1011/c160a184469/page.htm"
      ]
    ],
    "desc": "地图上的“诺奖中心”指费林加诺贝尔奖科学家联合研究中心。2017年，诺贝尔化学奖得主本·费林加和田禾院士领衔组建中心，研究方向包括分子机器与智能材料。"
  },
  {
    "id": "graduate",
    "name": "研究生楼",
    "category": "教学空间",
    "photo": "assets/photos/graduate.jpg",
    "caption": "第四多媒体教室内的教职工学习活动",
    "online": true,
    "sources": [
      [
        "信息学院 · 教职工理论学习",
        "https://cise.ecust.edu.cn/2026/1022/c7691a194417/page.htm"
      ],
      [
        "国际教育学院 · 校区地图",
        "https://cie.ecust.edu.cn/life/39.html"
      ]
    ],
    "desc": "研究生楼与逸夫楼相邻。楼里的多媒体教室除了承担教学活动，也供院系组织集体学习。信息学院曾在第四多媒体教室举办全院教职工学习活动。国际教育学院的校区指引还标出了106室的校园卡服务中心。"
  },
  {
    "id": "yifu",
    "name": "逸夫楼",
    "category": "教学空间",
    "photo": "assets/photos/yifu.jpg",
    "caption": "社会与公共管理学院研究生毕业典礼",
    "online": true,
    "sources": [
      [
        "社会与公共管理学院 · 毕业典礼",
        "https://cpsa.ecust.edu.cn/2026/0121/c12409a187416/page.htm"
      ],
      [
        "学校新闻 · 卓见讲堂",
        "https://www.ecust.edu.cn/2026/0601/c730a200487/page.htm"
      ]
    ],
    "desc": "逸夫楼的报告厅承载了不少学生在华理的重要时刻。2026年1月20日，社会与公共管理学院在这里举行研究生毕业典礼。面向工程人才的“卓见讲堂”也曾在逸夫楼举办，邀请嘉宾分享职业发展经验。"
  },
  {
    "id": "business",
    "name": "商学院",
    "category": "院系楼宇",
    "photo": "assets/photos/business.jpg",
    "caption": "商学院大楼外观",
    "online": true,
    "sources": [
      [
        "华理 MBA · 招生资讯",
        "https://mba.ecust.edu.cn/cms/mba/zsxx/zsdt/0-000c77k942005.html"
      ],
      [
        "商学院 · 报告厅介绍",
        "https://bs.ecust.edu.cn/cms/ecust/jyxm/emptyComponent/jzxm.html"
      ],
      [
        "商学院 · 学生工作联系方式",
        "https://bs.ecust.edu.cn/cms/ecust/xsgz/lxwm.html"
      ]
    ],
    "desc": "商学院大楼里有面向学生的办事空间，也有大型活动场地。学院公布的学生工作办公室位于704室。406报告厅设有266个座位，可用于学术演讲、会议和文艺演出。"
  },
  {
    "id": "info",
    "name": "信息学院",
    "category": "院系楼宇",
    "photo": "assets/photos/info.jpg",
    "caption": "实验十九楼一楼大厅的春季招聘会",
    "online": true,
    "sources": [
      [
        "华理新闻网 · 信息学院招聘会",
        "https://news.ecust.edu.cn/2024/0411/c7a179450/page.htm"
      ],
      [
        "信息科学与工程学院 · 联系方式",
        "https://cise.ecust.edu.cn/lxwm/list.htm"
      ]
    ],
    "desc": "信息科学与工程学院在徐汇校区的联系地址是实验十九楼104室。2024年4月9日，学院在这栋楼的一楼大厅举行春季专场招聘会，邀请了50余家企业与学生面对面交流。"
  },
  {
    "id": "post",
    "name": "驿站",
    "category": "校园生活",
    "photo": "assets/photos/post.jpg",
    "caption": "快递服务中心入口及取件指引",
    "online": true,
    "sources": [
      [
        "国际教育学院 · 常见问题第八问",
        "https://cie.ecust.edu.cn/life/41.html"
      ],
      [
        "采购信息网 · 快递服务中心",
        "https://czzx.ecust.edu.cn/pservices/6809.chtml"
      ]
    ],
    "desc": "在第七教学楼附近找快递时，可以认准照片中的门面。大家口中的“驿站”，在学校的服务指引中叫快递服务中心。国际教育学院的常见问题页面还配有取件步骤图。"
  },
  {
    "id": "pavilion",
    "name": "八角亭",
    "category": "校园文化",
    "photo": "assets/photos/pavilion.png",
    "caption": "八角亭二楼的迎新音乐会合影",
    "online": true,
    "sources": [
      [
        "党委统战部 · 同心讲堂第31期",
        "https://tzb.ecust.edu.cn/2024/1226/c11978a174696/page.htm"
      ],
      [
        "机关党委 · 迎新游园会",
        "https://jgdj.ecust.edu.cn/2024/0104/c8496a164165/page.htm"
      ]
    ],
    "desc": "八角亭是校工会开展活动的场所。2024年12月24日，二楼响起了迎新音乐会的歌声，节目有舞蹈、诗朗诵和合唱。这里还曾举办迎新游园会，参加者可以体验沙画签到和汉服。"
  },
  {
    "id": "archive",
    "name": "档案馆",
    "category": "校园历史",
    "photo": "assets/photos/archive.jpg",
    "caption": "档案利用服务窗口",
    "online": true,
    "sources": [
      [
        "华理档案馆 · 查档服务现场",
        "https://dag.ecust.edu.cn/2018/1127/c6864a83185/page.htm"
      ],
      [
        "档案馆 · 馆情介绍",
        "https://dag.ecust.edu.cn/6916/list.htm"
      ],
      [
        "档案馆 · 利用服务室",
        "https://dag.ecust.edu.cn/fwlys/list.htm"
      ]
    ],
    "desc": "华东理工大学档案馆成立于1986年4月，负责学校档案的收集指导、保管利用和校史研究宣传。馆内将办公、阅览与库房分开设置。需要查档的访客可先查看徐汇校区118室的利用服务说明。"
  },
  {
    "id": "library",
    "name": "图书馆",
    "category": "阅读空间",
    "photo": "assets/photos/library.jpg",
    "caption": "青春河畔的图书馆",
    "online": true,
    "sources": [
      [
        "上海徐汇 · 校园漫步",
        "https://www.ecust.edu.cn/2024/0412/c767a179482/page.htm"
      ],
      [
        "光明日报 · 华理图书馆",
        "https://news.ecust.edu.cn/2026/1106/c160a204758/page.htm"
      ]
    ],
    "desc": "徐汇校区图书馆坐落在青春河畔，1987年启用，2002年经历大规模改建，建筑面积约1.4万平方米。除了常规阅览空间，一楼还设有明德书房。"
  },
  {
    "id": "book",
    "name": "陇上书店",
    "category": "阅读空间",
    "photo": "assets/photos/book.jpg",
    "caption": "陇上书店晨园店外观",
    "online": true,
    "sources": [
      [
        "华理 · 一校三区",
        "https://www.ecust.edu.cn/2026/0706/c726a201768/page.htm"
      ],
      [
        "上观新闻 · 青春河畔，华理左岸",
        "https://news.ecust.edu.cn/2021/0424/c160a158784/pagem.htm"
      ],
      [
        "华理 · 上海设计100+",
        "https://news.ecust.edu.cn/2023/1101/c7a176521/page.htm"
      ]
    ],
    "desc": "晨园旁这幢白色小楼，原来是校园纪念品商店和咖啡厅。2021年4月21日，华东理工大学出版社的第二家陇上书店在这里开业。书店的建筑更新项目后来入选了2023上海设计100+。"
  },
  {
    "id": "art",
    "name": "晨园",
    "category": "院系楼宇",
    "photo": "assets/photos/art.jpg",
    "caption": "晨园庭院里的山石与树影",
    "online": true,
    "sources": [
      [
        "上海徐汇 · 校园漫步",
        "https://www.ecust.edu.cn/2024/0412/c767a179482/page.htm"
      ],
      [
        "上观新闻 · 青春河畔，华理左岸",
        "https://news.ecust.edu.cn/2021/0424/c160a158784/pagem.htm"
      ]
    ],
    "desc": "青春河畔的晨园是艺术设计与传媒学院所在的楼宇，隔壁就是陇上书店。走近楼间的庭院，能看到山石、树木和曲折的小径，与白色墙面、玻璃窗围合出一处小花园。"
  },
  {
    "id": "happy",
    "name": "快乐食间",
    "category": "校园生活",
    "photo": "assets/photos/happy.png",
    "caption": "快乐食间门面",
    "online": true,
    "sources": [
      [
        "搜狐 · 迎新季徐汇校区指南",
        "https://www.sohu.com/a/929836081_121106832"
      ],
      [
        "华理 · 后勤服务安排",
        "https://www.ecust.edu.cn/2025/0709/c740a191815/page.htm"
      ]
    ],
    "desc": "从西门附近的运动场向南走，教工食堂东侧就是快乐食间。2025年迎新指南介绍了这里两层的用餐选择，包括小碗菜、火锅米线和自选菜。具体供应以当天窗口为准。"
  },
  {
    "id": "staff",
    "name": "教工食堂",
    "category": "校园生活",
    "photo": "assets/photos/staff.jpg",
    "caption": "教工食堂用餐区",
    "online": true,
    "sources": [
      [
        "搜狐 · 迎新季徐汇校区指南",
        "https://www.sohu.com/a/929836081_121106832"
      ],
      [
        "国际教育学院 · 校区地图",
        "https://cie.ecust.edu.cn/life/39.html"
      ]
    ],
    "desc": "教工食堂紧挨快乐食间，在国际教育学院的徐汇校区地图上标为13号。迎新指南记录了几处用餐细节，进门后可以通过电子屏看菜单，靠窗的吧台还配有插座。"
  },
  {
    "id": "ox",
    "name": "孺子牛雕塑",
    "category": "公共艺术",
    "photo": "assets/photos/ox.jpg",
    "caption": "师生与孺子牛雕塑的合影",
    "online": true,
    "sources": [
      [
        "华理新闻网 · 校园文化地标选登",
        "https://news.ecust.edu.cn/99/list.psp"
      ],
      [
        "青春上海 · 校园地标人偶",
        "https://news.ecust.edu.cn/2020/1121/c160a157382/pagem.htm"
      ]
    ],
    "desc": "这头牛低下头，身体向前，像是正使劲拉着重物。华理新闻网曾将它收入校园文化地标选登。后来，华理学生潘佳浩在设计校园地标人偶时，用“奉献”来诠释孺子牛。"
  },
  {
    "id": "thinker",
    "name": "思想者雕塑",
    "category": "公共艺术",
    "photo": "assets/photos/thinker.jpg",
    "caption": "毕业生与花坛中的雕塑合影",
    "online": true,
    "sources": [
      [
        "新民晚报 · 冯晓丽的就业故事",
        "https://news.ecust.edu.cn/2023/0420/c160a172348/pagem.htm"
      ]
    ],
    "desc": "按这幅手绘地图的标注，思想者雕塑位于第二、第三教学楼之间。照片中，坐姿人物屈臂托腮，基座上写着“情系母校，感怀师恩”。这张合影出自一篇记录华理毕业生就业经历的报道。"
  },
  {
    "id": "hall",
    "name": "大礼堂",
    "category": "校园文化",
    "photo": "assets/photos/hall.jpg",
    "caption": "首届教职工文化艺术节文艺汇演",
    "online": true,
    "sources": [
      [
        "华理新闻网 · 文化艺术节",
        "https://news.ecust.edu.cn/2019/0107/c6a149419/page.htm"
      ],
      [
        "化工学院 · 校园歌手大赛",
        "https://hgxy.ecust.edu.cn/2018/1218/c1183a83985/page.htm"
      ]
    ],
    "desc": "大礼堂的舞台既见证过校园歌手大赛决赛，也迎来过教职工和孩子们同台表演。2019年1月4日，近200名教职工和“华二代”参与了学校首届教职工文化艺术节文艺汇演。"
  },
  {
    "id": "third",
    "name": "三食堂",
    "category": "校园生活",
    "photo": "assets/photos/third.jpg",
    "caption": "原第三食堂改造后的求实坊",
    "online": true,
    "sources": [
      [
        "华理 · 一校三区",
        "https://www.ecust.edu.cn/2026/0706/c726a201768/page.htm"
      ],
      [
        "学校新闻 · 求实坊启用",
        "https://www.ecust.edu.cn/2026/0706/c729a201766/page.htm"
      ],
      [
        "徐汇校区指南",
        "https://www.sohu.com/a/1069336254_121106832"
      ]
    ],
    "desc": "手绘地图沿用了“三食堂”这个旧名字。原第三食堂经过改造，于2026年6月6日以“求实坊”的新面貌开放。如今这里集合了餐饮、购物、社交和文化体验，找路时可以留意新招牌。"
  },
  {
    "id": "dorm",
    "name": "励志公寓",
    "category": "校园生活",
    "photo": "assets/photos/dorm.jpg",
    "caption": "国际教育学院展示的单人间样例",
    "online": true,
    "sources": [
      [
        "国际教育学院 · 住宿指南",
        "https://cie.ecust.edu.cn/life/89.html"
      ],
      [
        "国际教育学院 · 校区地图",
        "https://cie.ecust.edu.cn/life/39.html"
      ]
    ],
    "desc": "励志公寓在国际教育学院的校区地图上标为1号，英文名称是 Lizhi Building。楼内设有国际学生宿舍。按照学院住宿指南，入住和退房手续在一楼接待处办理，照片展示的是其中一种房型。"
  },
  {
    "id": "grove",
    "name": "读书林",
    "category": "校园景观",
    "photo": "assets/photos/grove.jpg",
    "caption": "林间的环形构筑物和花坛",
    "online": true,
    "sources": [
      [
        "华理 · 一校三区",
        "https://www.ecust.edu.cn/2026/0706/c726a201768/page.htm"
      ],
      [
        "采购信息网 · 读书林景观改造",
        "https://czzx.ecust.edu.cn/rprojects/6739.chtml"
      ]
    ],
    "desc": "在地图上，从大草坪往第一教学楼方向看，可以找到读书林。校方照片中，白色的环形构筑物从树木间穿过，脚下是一圈鲜花。学校于2025年2月公布了读书林景观改造施工项目的中标结果。"
  },
  {
    "id": "materials",
    "name": "先进材料大楼",
    "category": "科研空间",
    "photo": "assets/photos/materials.jpg",
    "caption": "先进材料大楼入口",
    "online": true,
    "sources": [
      [
        "材料学院 · 学院掠影",
        "https://clxy.ecust.edu.cn/xyly/list.htm"
      ],
      [
        "材料学院 · 周润培报告厅",
        "https://news.ecust.edu.cn/2026/1214/c448a205888/page.htm"
      ]
    ],
    "desc": "材料科学与工程学院在“学院掠影”中收录了这座大楼的入口照片。楼内的周润培报告厅与学院的捐赠故事有关，学院曾在先进材料大楼举行报告厅冠名捐赠仪式。"
  },
  {
    "id": "sensor",
    "name": "智能传感与仪器研究院",
    "category": "科研空间",
    "photo": "assets/photos/sensor.jpg",
    "caption": "智能传感与仪器研究院外观",
    "online": true,
    "sources": [
      [
        "华理 · 一校三区",
        "https://www.ecust.edu.cn/2026/0706/c726a201768/page.htm"
      ],
      [
        "研究院 · 机构介绍",
        "https://iisi.ecust.edu.cn/article/yjyjs"
      ]
    ],
    "desc": "怎样让仪器感知气体、溶液的酸碱度，或是力和声音的变化？这些都是研究院关注的问题。研究人员从化学和物理传感技术出发，进一步研究信号处理、成像和智能仪器。"
  },
  {
    "id": "teach7",
    "name": "第七教学楼"
  },
  {
    "id": "teach6",
    "name": "第六教学楼"
  },
  {
    "id": "teach8",
    "name": "第八教学楼"
  },
  {
    "id": "teach1",
    "name": "第一教学楼"
  },
  {
    "id": "teach2",
    "name": "第二教学楼"
  },
  {
    "id": "teach3",
    "name": "第三教学楼"
  },
  {
    "id": "lab4",
    "name": "实验四楼"
  },
  {
    "id": "lab2",
    "name": "实验二楼"
  },
  {
    "id": "lab6",
    "name": "实验六楼"
  },
  {
    "id": "lab10",
    "name": "实验十楼"
  },
  {
    "id": "lab5",
    "name": "实验五楼"
  },
  {
    "id": "lab16",
    "name": "实验十六楼"
  },
  {
    "id": "lab17",
    "name": "实验十七楼"
  },
  {
    "id": "aux1",
    "name": "科辅一楼"
  },
  {
    "id": "aux2",
    "name": "科辅二楼"
  },
  {
    "id": "courts",
    "name": "篮球场 / 网球场",
    "category": "运动场地",
    "online": true,
    "sources": [
      [
        "研究生秋韵节篮球赛",
        "https://fxy.ecust.edu.cn/2017/1107/c5871a70607/page.htm"
      ],
      [
        "2024年中美大学生网球友谊赛",
        "https://news.ecust.edu.cn/2024/0817/c7a183179/page.htm"
      ],
      [
        "体育科学与工程学院 · 体育场馆简介",
        "https://tyx.ecust.edu.cn/2020/1230/c12935a121833/page.htm"
      ]
    ],
    "desc": "图中蓝色区域包含篮球场和网球场。校方2020年的场馆介绍记录了徐汇校区当时的10片室外标准篮球场与4片室外网球场。这里的篮球赛场留下过研究生秋韵节的比赛瞬间，徐汇校区也迎来过2024年中美大学生网球友谊赛决赛。",
    "photo": "assets/photos/courts.jpg",
    "caption": "研究生秋韵节篮球赛 · 徐汇校区篮球场",
    "second": "assets/photos/tennis.jpg",
    "secondCaption": "2024年中美大学生网球友谊赛 · 徐汇校区"
  },
  {
    "id": "football",
    "name": "足球场",
    "category": "运动场地",
    "online": true,
    "sources": [
      [
        "药学院教职工趣味运动会",
        "https://pharmacy.ecust.edu.cn/2026/0527/c2588a190643/page.htm"
      ],
      [
        "体育科学与工程学院 · 体育场馆简介",
        "https://tyx.ecust.edu.cn/2020/1230/c12935a121833/page.htm"
      ]
    ],
    "desc": "在大礼堂与蓝色球场之间，可以找到人工草坪足球场。与西门旁田径场里的天然草坪相比，这块场地更靠近第一食堂。第四十届体育节期间，教职工趣味运动会在人工足球场和网球场举行，平时踢球的场地也成了团队协作的赛场。",
    "photo": "assets/photos/football.jpg",
    "caption": "药学院教职工趣味运动会 · 人工足球场活动现场"
  },
  {
    "id": "apt",
    "name": "一号学生公寓"
  },
  {
    "id": "four",
    "name": "四食堂"
  },
  {
    "id": "friend",
    "name": "友谊餐厅"
  },
  {
    "id": "track",
    "name": "田径场",
    "category": "运动场地",
    "online": true,
    "sources": [
      [
        "华理首届研究生趣味运动会",
        "https://news.ecust.edu.cn/2019/0513/c18a88722/page.htm"
      ],
      [
        "体育科学与工程学院 · 体育场馆简介",
        "https://tyx.ecust.edu.cn/2020/1230/c12935a121833/page.htm"
      ]
    ],
    "desc": "西门旁的田径场有一圈400米塑胶跑道，内侧是天然草坪足球场。华理首届研究生趣味运动会就在这里举行。照片里，平日用来跑步的红色跑道成了集体比赛的赛道。",
    "photo": "assets/photos/track.jpg",
    "caption": "华理首届研究生趣味运动会 · 徐汇校区田径场"
  },
  {
    "id": "l7",
    "name": "实验七楼"
  },
  {
    "id": "l8",
    "name": "实验八楼"
  },
  {
    "id": "l13",
    "name": "实验十三楼"
  },
  {
    "id": "l18",
    "name": "实验十八楼"
  },
  {
    "id": "l14",
    "name": "实验十四楼"
  },
  {
    "id": "l9",
    "name": "实验九楼"
  },
  {
    "id": "l12",
    "name": "实验十二楼"
  },
  {
    "id": "k3",
    "name": "科辅三楼"
  },
  {
    "id": "k7",
    "name": "科辅七楼"
  },
  {
    "id": "t4",
    "name": "第四教学楼"
  },
  {
    "id": "east",
    "name": "东门"
  },
  {
    "id": "park",
    "name": "停车场"
  },
  {
    "id": "hospital",
    "name": "校医院"
  },
  {
    "id": "stone",
    "name": "校名石"
  },
  {
    "id": "bus",
    "name": "车队"
  },
  {
    "id": "statue",
    "name": "大草坪雕像"
  },
  {
    "id": "baseb",
    "name": "基建楼"
  },
  {
    "id": "locker",
    "name": "外卖柜"
  },
  {
    "id": "locker2",
    "name": "外卖柜"
  },
  {
    "id": "shop",
    "name": "小店"
  },
  {
    "id": "side",
    "name": "篮球场"
  },
  {
    "id": "t12",
    "name": "团结一楼、二楼"
  },
  {
    "id": "t3",
    "name": "团结三楼"
  },
  {
    "id": "t4d",
    "name": "团结四楼"
  },
  {
    "id": "t7",
    "name": "团结七楼"
  },
  {
    "id": "d7",
    "name": "七舍"
  },
  {
    "id": "z1",
    "name": "综合一楼"
  },
  {
    "id": "z2",
    "name": "综合二楼"
  },
  {
    "id": "z3",
    "name": "综合三楼"
  },
  {
    "id": "z4",
    "name": "综合四楼"
  },
  {
    "id": "z5",
    "name": "综合五楼"
  },
  {
    "id": "z6",
    "name": "综合六楼"
  },
  {
    "id": "l1",
    "name": "实验一楼"
  },
  {
    "id": "l3",
    "name": "实验三楼"
  },
  {
    "id": "l11",
    "name": "实验十一楼"
  },
  {
    "id": "l15",
    "name": "实验十五楼"
  },
  {
    "id": "d2",
    "name": "二舍"
  },
  {
    "id": "d4",
    "name": "四舍"
  },
  {
    "id": "d5",
    "name": "五舍"
  },
  {
    "id": "d6",
    "name": "六舍"
  },
  {
    "id": "d8",
    "name": "八舍"
  },
  {
    "id": "d9",
    "name": "九舍"
  },
  {
    "id": "d10",
    "name": "十舍"
  },
  {
    "id": "d11",
    "name": "十一舍"
  },
  {
    "id": "d12",
    "name": "十二舍"
  },
  {
    "id": "d13",
    "name": "十三舍"
  },
  {
    "id": "d14",
    "name": "十四舍"
  },
  {
    "id": "d15",
    "name": "十五舍"
  },
  {
    "id": "d16",
    "name": "十六舍"
  },
  {
    "id": "d17",
    "name": "十七舍"
  },
  {
    "id": "d18",
    "name": "十八舍"
  },
  {
    "id": "d19",
    "name": "十九舍"
  },
  {
    "id": "d20",
    "name": "二十舍"
  },
  {
    "id": "d21",
    "name": "二十一舍"
  },
  {
    "id": "d22",
    "name": "二十二舍"
  },
  {
    "id": "d23",
    "name": "二十三舍"
  },
  {
    "id": "d24",
    "name": "二十四舍"
  },
  {
    "id": "d25",
    "name": "二十五舍"
  },
  {
    "id": "d3",
    "name": "三舍"
  },
  {
    "id": "t56",
    "name": "团结五楼、六楼"
  }
];