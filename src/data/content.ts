/* 佛门修行工作台 · 内容数据层
   数据用于界面演示，涵盖三乘主线、汉传诸宗、心密、中阴成就、课程、经典、功课、图谱等 */

export type PathKey = 'arhat' | 'bodhisattva' | 'vajrayana' | 'tiantai' | 'pureland' | 'faxiang' | 'zen' | 'huayan' | 'xinmi' | 'bardo'

export interface Stage { name: string; desc: string; courses: string[] }
export interface PathInfo {
  key: PathKey
  group: 'main' | 'school' | 'syncretic' | 'esoteric'
  name: string
  en: string
  slogan: string
  desc: string
  glyph: string
  color: string
  bg: string
  basis: string
  goal: string
  stages: Stage[]
}

export const paths: PathInfo[] = [
  {
    key: 'arhat', group: 'main', name: '声闻乘 · 阿罗汉道', en: 'Śrāvakayāna · Arhat Path',
    slogan: '解脱生死 · 断除烦恼 · 涅槃寂静',
    desc: '认识苦、断除烦恼、证悟涅槃。以四圣谛为纲，依戒定慧三学次第修持。',
    glyph: '寂', color: '#3f7868', bg: '#e6f0eb',
    basis: '巴利三藏 · 阿含经 · 四部尼柯耶 · 清净道论',
    goal: '认识苦 · 断除烦恼 · 证悟涅槃',
    stages: [
      { name: '建立正见', desc: '理解四圣谛与十二因缘，建立佛教世界观', courses: ['四圣谛', '十二因缘', '三法印'] },
      { name: '戒学', desc: '五戒、八戒、十善，建立行为基础', courses: ['五戒', '八关斋戒', '十善业道'] },
      { name: '定学', desc: '安般念与止禅，训练专注与稳定', courses: ['安般念', '止禅入门'] },
      { name: '慧学', desc: '四念处，观身受心法', courses: ['身念处', '受念处', '心念处', '法念处'] },
      { name: '观智', desc: '观察无常、苦、无我三相', courses: ['三相观', '观智次第'] },
      { name: '解脱道', desc: '七觉支与八正道的系统修习', courses: ['七觉支', '八正道', '四果教义'] },
    ],
  },
  {
    key: 'bodhisattva', group: 'main', name: '大乘 · 菩萨道', en: 'Mahāyāna · Bodhisattva Path',
    slogan: '发菩提心 · 六度万行 · 利益众生',
    desc: '上求佛道，下化众生。以菩提心为因，六度波罗蜜为行，趋向佛果。',
    glyph: '悲', color: '#b2873b', bg: '#f5eedd',
    basis: '华严经 · 法华经 · 金刚经 · 心经 · 瑜伽师地论',
    goal: '上求佛道 · 下化众生',
    stages: [
      { name: '发菩提心', desc: '四弘誓愿，建立利益众生的根本愿力', courses: ['四弘誓愿', '菩提心修法'] },
      { name: '建立正见', desc: '缘起性空，理解大乘中道思想', courses: ['缘起', '性空', '中论选读'] },
      { name: '布施波罗蜜', desc: '财施、法施、无畏施', courses: ['三种布施', '每日一善'] },
      { name: '持戒波罗蜜', desc: '菩萨戒与十善行持', courses: ['菩萨戒', '十善业'] },
      { name: '忍辱波罗蜜', desc: '情绪觉察与慈悲训练', courses: ['忍辱', '慈悲观'] },
      { name: '精进波罗蜜', desc: '勤修善法，长期坚持', courses: ['四正勤', '精进'] },
      { name: '禅定波罗蜜', desc: '止观双运，禅定训练', courses: ['止观', '禅定'] },
      { name: '般若波罗蜜', desc: '空性智慧，闻思经典', courses: ['心经', '金刚经', '空性观'] },
      { name: '菩萨十地', desc: '十地教义与修学路线', courses: ['十地经'] },
      { name: '成就佛果', desc: '四智与佛果教义', courses: ['佛地经', '四智'] },
    ],
  },
  {
    key: 'zen', group: 'school', name: '禅宗 · 明心见性', en: 'Zen · Seeing Nature',
    slogan: '参禅观心 · 直指人心 · 见性成佛',
    desc: '以心传心，教外别传。借坐禅、观心、参话头与公案，直指本心。',
    glyph: '禅', color: '#6b7f9e', bg: '#eaf0f7',
    basis: '六祖坛经 · 金刚经 · 楞伽经 · 碧岩录 · 无门关 · 景德传灯录 · 禅苑清规',
    goal: '直指人心 · 见性成佛',
    stages: [
      { name: '认识禅宗', desc: '禅宗历史与祖师思想', courses: ['禅宗简史', '祖师思想', '禅宗法脉'] },
      { name: '身心安住', desc: '坐禅、调身、调息', courses: ['坐禅入门', '调息'] },
      { name: '观心', desc: '觉察念头，返观自心', courses: ['念头觉察', '无常观'] },
      { name: '参话头', desc: '参究与疑情的训练', courses: ['话头入门', '疑情', '默照禅与看话禅'] },
      { name: '公案参究', desc: '祖师公案与经典研习', courses: ['公案选读', '碧岩录'] },
      { name: '明心见性', desc: '见性思想与师承印证', courses: ['见性思想'] },
      { name: '悟后修行', desc: '保任、生活禅、慈悲行', courses: ['保任', '生活禅'] },
    ],
  },
  {
    key: 'vajrayana', group: 'main', name: '金刚乘 · 即身成佛', en: 'Vajrayāna · Diamond Vehicle',
    slogan: '上师传承 · 本尊瑜伽 · 生圆次第',
    desc: '依止具德上师与清净传承，依密乘次第修持，迅速圆满福慧资粮。',
    glyph: '密', color: '#9a5b8c', bg: '#f4eaf3',
    basis: '大日经 · 金刚顶经 · 密集金刚 · 时轮金刚 · 各传承论典仪轨',
    goal: '依清净传承圆满福慧资粮',
    stages: [
      { name: '显教基础', desc: '出离心、菩提心、空性正见', courses: ['出离心', '菩提心', '空性正见'] },
      { name: '共同前行', desc: '四共加行：人身难得等', courses: ['四共加行'] },
      { name: '不共前行', desc: '皈依、发心、金刚萨埵、曼扎、上师瑜伽', courses: ['皈依', '金刚萨埵', '供曼扎', '上师瑜伽'] },
      { name: '上师依止', desc: '传承、灌顶、口传、教授', courses: ['传承入门', '灌顶须知'] },
      { name: '生起次第', desc: '本尊观修与坛城观想', courses: ['本尊观修', '坛城'] },
      { name: '圆满次第', desc: '依具体传承修习相关瑜伽', courses: ['圆满次第理论'] },
      { name: '大圆满等法门', desc: '依各自传承与具格上师指导', courses: ['大圆满', '大手印'] },
    ],
  },
  {
    key: 'tiantai', group: 'school', name: '天台宗 · 一念三千', en: 'Tiantai · Three Thousand Realms',
    slogan: '三谛圆融 · 一念三千 · 止观双修',
    desc: '以《法华经》为根本，依智顗大师的教观体系，建立三谛圆融与一念三千的见地，以止观双修落实于身心。',
    glyph: '台', color: '#a2703c', bg: '#f5ecdf',
    basis: '妙法莲华经 · 摩诃止观 · 法华玄义 · 法华文句 · 修习止观坐禅法要',
    goal: '三谛圆融 · 止观双修',
    stages: [
      { name: '教义基础', desc: '天台宗沿革与法华经立场', courses: ['天台宗', '法华经'] },
      { name: '五时八教', desc: '判释如来说法次第与根机', courses: ['五时八教'] },
      { name: '三谛圆融', desc: '空、假、中三谛互融', courses: ['三谛圆融'] },
      { name: '一念三千', desc: '十法界与百界千如', courses: ['一念三千'] },
      { name: '止观入门', desc: '小止观与调身调息', courses: ['小止观', '止观'] },
      { name: '摩诃止观', desc: '十乘观法与四种三昧', courses: ['十乘观法', '四种三昧'] },
      { name: '六即佛', desc: '从名字即到究竟即的次第', courses: ['六即佛'] },
    ],
  },
  {
    key: 'pureland', group: 'school', name: '净土宗 · 信愿往生', en: 'Pure Land · Faith and Vow',
    slogan: '信愿持名 · 求生净土 · 回向菩提',
    desc: '以阿弥陀佛本愿为依凭，以信、愿、行三资粮为纲，称名念佛，求生西方极乐世界。',
    glyph: '净', color: '#c07a55', bg: '#f8ebe4',
    basis: '无量寿经 · 观无量寿经 · 阿弥陀经 · 往生论 · 善导大师疏',
    goal: '信愿持名 · 往生极乐',
    stages: [
      { name: '净土定位', desc: '净土法门的教义与特色', courses: ['净土宗'] },
      { name: '信', desc: '信靠阿弥陀佛本愿与经典', courses: ['信愿行'] },
      { name: '愿', desc: '发愿往生与回向菩提', courses: ['发愿回向'] },
      { name: '行', desc: '称名念佛与定心工夫', courses: ['念诵计数器', '信愿行'] },
      { name: '十六观', desc: '依报正报的观想次第', courses: ['十六观'] },
      { name: '九品往生', desc: '品位与往生条件的经典说明', courses: ['无量寿经'] },
      { name: '人间净土', desc: '净土信仰在日常生活中的落实', courses: ['净土生活'] },
    ],
  },
  {
    key: 'faxiang', group: 'school', name: '法相宗 · 唯识观心', en: 'Yogācāra · Consciousness-Only',
    slogan: '万法唯识 · 转识成智 · 如实知心',
    desc: '依瑜伽行派的唯识典籍，以五位百法与八识理论认识心相，进而转识成智。',
    glyph: '识', color: '#5e7a8c', bg: '#e6eef2',
    basis: '解深密经 · 瑜伽师地论 · 成唯识论 · 百法明门论 · 八识规矩颂',
    goal: '如实知心 · 转识成智',
    stages: [
      { name: '唯识基础', desc: '瑜伽行派与法相宗沿革', courses: ['法相宗'] },
      { name: '五位百法', desc: '心法、心所、色法、不相应行、无为法', courses: ['五位百法'] },
      { name: '八识结构', desc: '眼耳鼻舌身意与末那、阿赖耶', courses: ['八识'] },
      { name: '种子与现行', desc: '阿赖耶识与业种熏习', courses: ['阿赖耶识'] },
      { name: '三性三无性', desc: '遍计所执、依他起、圆成实', courses: ['三性'] },
      { name: '转识成智', desc: '四智相应与修学次第', courses: ['转识成智'] },
      { name: '唯识观行', desc: '观心与生活中的唯识应用', courses: ['唯识观'] },
    ],
  },
  {
    key: 'huayan', group: 'school', name: '华严宗 · 法界圆融', en: 'Huayan · Dharmadhatu Interpenetration',
    slogan: '法界缘起 · 事事无碍 · 一即一切',
    desc: '以《华严经》为依归，依法藏大师的法界缘起思想，体认事理无碍、事事无碍的圆融境界。',
    glyph: '严', color: '#9c7a4b', bg: '#f4ecdd',
    basis: '大方广佛华严经 · 十地经 · 华严五教章 · 华严金狮子章 · 法界观门',
    goal: '法界圆融 · 事事无碍',
    stages: [
      { name: '华严经教', desc: '华严宗成立与经典结构', courses: ['华严宗', '华严经'] },
      { name: '法界缘起', desc: '一切法互为缘起的总体视图', courses: ['法界缘起'] },
      { name: '四法界', desc: '事、理、理事无碍、事事无碍', courses: ['四法界'] },
      { name: '十玄门', desc: '十种圆融无碍的观法', courses: ['十玄门'] },
      { name: '六相圆融', desc: '总别、同异、成坏', courses: ['六相圆融'] },
      { name: '普贤行愿', desc: '十大行愿与菩萨实践', courses: ['普贤行愿'] },
      { name: '五十三参', desc: '善财童子的参学精神', courses: ['善财童子'] },
    ],
  },
  {
    key: 'xinmi', group: 'syncretic', name: '心密 · 心中心法', en: 'Xinmi · Mind-Center Esoteric Path',
    slogan: '以禅为体 · 以密为用 · 以净土为归',
    desc: '近代汉传法门，由大愚阿阇黎传出，王骧陆居士弘传，元音老人发扬。以心中心法为用，归于禅宗心性与净土行愿。',
    glyph: '心', color: '#8a6b8e', bg: '#f2eaf2',
    basis: '般若心经 · 金刚经 · 楞伽经 · 大乘起信论 · 印心宗祖师开示',
    goal: '以密显心 · 禅净融通',
    stages: [
      { name: '认识心密', desc: '印心宗源流与传承脉络', courses: ['心密概论'] },
      { name: '建立正见', desc: '以禅为体的见地基础', courses: ['心密见地', '心经'] },
      { name: '修学态度', desc: '发心、皈依与依止上师', courses: ['皈依', '修学态度'] },
      { name: '心中心法要义', desc: '名义、原理与安全边界', courses: ['心中心法'] },
      { name: '禅净融通', desc: '与禅宗、净土的会通', courses: ['禅净融通'] },
      { name: '日常行持', desc: '生活中的观照与发愿', courses: ['日常行持', '发愿回向'] },
      { name: '回归心性', desc: '从密法作用到心性体认', courses: ['回归心性'] },
    ],
  },
  {
    key: 'bardo', group: 'esoteric', name: '中阴成就 · 中有修持', en: 'Bardo · Intermediate State Practice',
    slogan: '认识中有 · 临终正念 · 趋入解脱',
    desc: '依藏传中有教义与《中有闻教得度》等典籍，认识死亡与中有的过程，训练临终正念与中有观照。属密乘高阶内容，须依具德上师指导。',
    glyph: '中', color: '#6a6f8c', bg: '#eceff6',
    basis: '中有闻教得度 · 瑜伽师地论 · 俱舍论 · 菩提道次第广论 · 各传承中有论典',
    goal: '临终正念 · 中有解脱',
    stages: [
      { name: '认识中有', desc: '中有教义与生命转换', courses: ['中阴成就'] },
      { name: '基础正见', desc: '无常、业力与心相续', courses: ['无常观', '因果'] },
      { name: '临终准备', desc: '临终正念与助念原则', courses: ['临终正念'] },
      { name: '中有闻教', desc: '闻教得度的原理与仪轨边界', courses: ['中有闻教'] },
      { name: '观修原则', desc: '中有观想的理论框架', courses: ['中有观修'] },
      { name: '发愿与回向', desc: '为自他祈愿与善行回向', courses: ['发愿回向'] },
      { name: '安全与边界', desc: '须依上师，不作自行修习', courses: ['修学边界'] },
    ],
  },
]

export const fourFruits = [
  { name: '须陀洹', en: 'Sotāpanna', desc: '初果 · 入流', note: '断三结，入于圣流' },
  { name: '斯陀含', en: 'Sakadāgāmin', desc: '二果 · 一来', note: '贪嗔痴减弱' },
  { name: '阿那含', en: 'Anāgāmin', desc: '三果 · 不还', note: '断五下分结' },
  { name: '阿罗汉', en: 'Arahaṃ', desc: '四果 · 烦恼断尽', note: '究竟解脱' },
]

export const sixVirtues = [
  { char: '布施', title: '布施波罗蜜', desc: '每日善行、分享、帮助他人', progress: 72 },
  { char: '持戒', title: '持戒波罗蜜', desc: '行为规范、诚信、自律', progress: 68 },
  { char: '忍辱', title: '忍辱波罗蜜', desc: '情绪觉察、慈悲训练', progress: 45 },
  { char: '精进', title: '精进波罗蜜', desc: '每日功课、长期坚持', progress: 81 },
  { char: '禅定', title: '禅定波罗蜜', desc: '静坐、止观、专注训练', progress: 60 },
  { char: '般若', title: '般若波罗蜜', desc: '闻思经典、空性观照', progress: 53 },
]

export const growthMetrics = [
  { key: '戒', name: '戒', desc: '行为规范 · 自律', value: 72, color: '#3f7868' },
  { key: '定', name: '定', desc: '禅坐 · 专注 · 正念', value: 65, color: '#5b8fa8' },
  { key: '慧', name: '慧', desc: '经典学习 · 佛法理解', value: 58, color: '#b2873b' },
  { key: '悲', name: '悲', desc: '慈悲实践 · 助人行为', value: 80, color: '#b5523f' },
  { key: '愿', name: '愿', desc: '发愿 · 回向 · 长期目标', value: 76, color: '#9a5b8c' },
  { key: '行', name: '行', desc: '每日功课 · 善行实践', value: 69, color: '#7b8f4a' },
]

export const dailyPlan = [
  { id: 'p1', name: '晨间发愿', desc: '发菩提心或建立当日善行目标', time: '5 分钟', metric: '愿' },
  { id: 'p2', name: '佛法闻思', desc: '阅读佛教基础经典', time: '20 分钟', metric: '慧' },
  { id: 'p3', name: '静坐观照', desc: '安般念或适合自己的基础禅修', time: '20 分钟', metric: '定' },
  { id: 'p4', name: '慈悲实践', desc: '完成一项实际助人行为', time: '不限', metric: '悲' },
  { id: 'p5', name: '晚间反省', desc: '观察身口意，记录心得', time: '10 分钟', metric: '戒' },
  { id: 'p6', name: '回向', desc: '回向善行，利益众生', time: '5 分钟', metric: '行' },
]

export const courses = [
  { id: 'c1', title: '佛法入门：四圣谛', path: '阿罗汉道', type: '视频', lessons: 8, duration: '2h 10m', teacher: '慧明法师', level: '入门', glyph: '谛', color: '#e6f0eb', glyphColor: '#3f7868' },
  { id: 'c2', title: '安般念与止禅基础', path: '阿罗汉道', type: '图文', lessons: 12, duration: '3h 05m', teacher: '觉真比丘', level: '入门', glyph: '止', color: '#e6f0eb', glyphColor: '#3f7868' },
  { id: 'c3', title: '四念处修持指南', path: '阿罗汉道', type: '视频', lessons: 16, duration: '4h 30m', teacher: '慧明法师', level: '进阶', glyph: '念', color: '#e6f0eb', glyphColor: '#3f7868' },
  { id: 'c4', title: '菩提心与四弘誓愿', path: '菩萨道', type: '视频', lessons: 10, duration: '2h 40m', teacher: '净慈法师', level: '入门', glyph: '愿', color: '#f5eedd', glyphColor: '#b2873b' },
  { id: 'c5', title: '六度波罗蜜精讲', path: '菩萨道', type: '图文', lessons: 18, duration: '5h 20m', teacher: '净慈法师', level: '进阶', glyph: '度', color: '#f5eedd', glyphColor: '#b2873b' },
  { id: 'c6', title: '心经的空性智慧', path: '菩萨道', type: '视频', lessons: 6, duration: '1h 50m', teacher: '智圆法师', level: '入门', glyph: '空', color: '#f5eedd', glyphColor: '#b2873b' },
  { id: 'c7', title: '坐禅入门与调息', path: '禅宗', type: '视频', lessons: 9, duration: '2h 15m', teacher: '明一禅师', level: '入门', glyph: '坐', color: '#eaf0f7', glyphColor: '#6b7f9e' },
  { id: 'c8', title: '观心：觉察念头', path: '禅宗', type: '图文', lessons: 11, duration: '2h 50m', teacher: '明一禅师', level: '进阶', glyph: '观', color: '#eaf0f7', glyphColor: '#6b7f9e' },
  { id: 'c9', title: '公案选读与参究', path: '禅宗', type: '视频', lessons: 14, duration: '3h 40m', teacher: '宗源法师', level: '高级', glyph: '案', color: '#eaf0f7', glyphColor: '#6b7f9e' },
  { id: 'c10', title: '金刚乘前行导论', path: '金刚乘', type: '图文', lessons: 12, duration: '3h 00m', teacher: '授权上师', level: '入门', glyph: '行', color: '#f4eaf3', glyphColor: '#9a5b8c' },
  { id: 'c11', title: '四共加行与出离心', path: '金刚乘', type: '视频', lessons: 8, duration: '2h 20m', teacher: '授权上师', level: '入门', glyph: '加', color: '#f4eaf3', glyphColor: '#9a5b8c' },
  { id: 'c12', title: '生起次第理论概要', path: '金刚乘', type: '图文', lessons: 15, duration: '4h 10m', teacher: '授权上师', level: '高级', glyph: '生', color: '#f4eaf3', glyphColor: '#9a5b8c' },
  { id: 'c13', title: '中论与缘起性空', path: '菩萨道', type: '图文', lessons: 6, duration: '1h 50m', teacher: '智圆法师', level: '进阶', glyph: '中', color: '#f5eedd', glyphColor: '#b2873b' },
  { id: 'c14', title: '法华经与一乘思想', path: '菩萨道', type: '视频', lessons: 6, duration: '1h 55m', teacher: '净慈法师', level: '进阶', glyph: '华', color: '#f5eedd', glyphColor: '#b2873b' },
  { id: 'c15', title: '禅宗法脉与祖师思想', path: '禅宗', type: '图文', lessons: 6, duration: '1h 45m', teacher: '宗源法师', level: '进阶', glyph: '脉', color: '#eaf0f7', glyphColor: '#6b7f9e' },
  { id: 'c16', title: '默照禅与看话禅', path: '禅宗', type: '图文', lessons: 6, duration: '2h 05m', teacher: '明一禅师', level: '高级', glyph: '照', color: '#eaf0f7', glyphColor: '#6b7f9e' },
  { id: 'c17', title: '皈依发心与上师瑜伽', path: '金刚乘', type: '图文', lessons: 6, duration: '1h 50m', teacher: '授权上师', level: '入门', glyph: '皈', color: '#f4eaf3', glyphColor: '#9a5b8c' },
  { id: 'c18', title: '大手印与大圆满概要', path: '金刚乘', type: '图文', lessons: 6, duration: '2h 00m', teacher: '授权上师', level: '高级', glyph: '印', color: '#f4eaf3', glyphColor: '#9a5b8c' },
  { id: 'c19', title: '天台宗：三谛圆融与一念三千', path: '天台宗', type: '视频', lessons: 6, duration: '2h 10m', teacher: '慧台法师', level: '进阶', glyph: '台', color: '#f5ecdf', glyphColor: '#a2703c' },
  { id: 'c20', title: '摩诃止观与四种三昧', path: '天台宗', type: '图文', lessons: 6, duration: '2h 20m', teacher: '慧台法师', level: '高级', glyph: '观', color: '#f5ecdf', glyphColor: '#a2703c' },
  { id: 'c21', title: '净土宗：信愿行三资粮', path: '净土宗', type: '视频', lessons: 6, duration: '1h 45m', teacher: '念西法师', level: '入门', glyph: '净', color: '#f8ebe4', glyphColor: '#c07a55' },
  { id: 'c22', title: '无量寿经与十六观经', path: '净土宗', type: '图文', lessons: 6, duration: '2h 05m', teacher: '念西法师', level: '进阶', glyph: '寿', color: '#f8ebe4', glyphColor: '#c07a55' },
  { id: 'c23', title: '唯识基础：五位百法', path: '法相宗', type: '图文', lessons: 6, duration: '1h 55m', teacher: '识如法师', level: '入门', glyph: '识', color: '#e6eef2', glyphColor: '#5e7a8c' },
  { id: 'c24', title: '阿赖耶识与转识成智', path: '法相宗', type: '图文', lessons: 6, duration: '2h 15m', teacher: '识如法师', level: '进阶', glyph: '藏', color: '#e6eef2', glyphColor: '#5e7a8c' },
  { id: 'c25', title: '华严宗：四法界与十玄门', path: '华严宗', type: '视频', lessons: 6, duration: '2h 10m', teacher: '圆音法师', level: '进阶', glyph: '严', color: '#f4ecdd', glyphColor: '#9c7a4b' },
  { id: 'c26', title: '法界缘起与普贤行愿', path: '华严宗', type: '图文', lessons: 6, duration: '2h 00m', teacher: '圆音法师', level: '高级', glyph: '界', color: '#f4ecdd', glyphColor: '#9c7a4b' },
  { id: 'c27', title: '心密概论：印心宗的传承与定位', path: '心密', type: '视频', lessons: 6, duration: '2h 05m', teacher: '心密导师', level: '入门', glyph: '心', color: '#f2eaf2', glyphColor: '#8a6b8e' },
  { id: 'c28', title: '心中心法的见地与修学次第', path: '心密', type: '图文', lessons: 6, duration: '2h 20m', teacher: '心密导师', level: '进阶', glyph: '中', color: '#f2eaf2', glyphColor: '#8a6b8e' },
  { id: 'c29', title: '心密与禅净的融通', path: '心密', type: '图文', lessons: 6, duration: '2h 00m', teacher: '心密导师', level: '进阶', glyph: '通', color: '#f2eaf2', glyphColor: '#8a6b8e' },
  { id: 'c30', title: '中阴成就概论：中有教义与生命转换', path: '中阴成就', type: '视频', lessons: 6, duration: '2h 10m', teacher: '传承导师', level: '进阶', glyph: '阴', color: '#eceff6', glyphColor: '#6a6f8c' },
  { id: 'c31', title: '临终正念与中有闻教得度', path: '中阴成就', type: '图文', lessons: 6, duration: '2h 15m', teacher: '传承导师', level: '高级', glyph: '终', color: '#eceff6', glyphColor: '#6a6f8c' },
  { id: 'c32', title: '中有观修理论与安全边界', path: '中阴成就', type: '图文', lessons: 6, duration: '2h 00m', teacher: '传承导师', level: '高级', glyph: '观', color: '#eceff6', glyphColor: '#6a6f8c' },
]

export const scriptureCategories = [
  { name: '阿含部', count: 12, desc: '长阿含、中阿含、杂阿含、增一阿含', color: '#e6f0eb' },
  { name: '巴利三藏', count: 45, desc: '经藏、律藏、论藏与清净道论', color: '#eaf0f7' },
  { name: '般若部', count: 23, desc: '金刚经、心经、大般若经、大智度论', color: '#f5eedd' },
  { name: '法华部', count: 16, desc: '妙法莲华经与法华疏释', color: '#efe4d8' },
  { name: '华严部', count: 18, desc: '华严经、十地经、华严五教章', color: '#f0e6dd' },
  { name: '净土部', count: 15, desc: '无量寿经、观经、阿弥陀经、往生论', color: '#f8ebe7' },
  { name: '天台典籍', count: 12, desc: '法华玄义、法华文句、摩诃止观', color: '#f5ecdf' },
  { name: '禅宗典籍', count: 31, desc: '六祖坛经、碧岩录、无门关', color: '#eaf0f7' },
  { name: '唯识论典', count: 19, desc: '瑜伽师地论、成唯识论、百法明门论', color: '#e6eef2' },
  { name: '中观论典', count: 14, desc: '中论、十二门论、入中论', color: '#f5eedd' },
  { name: '密教典籍', count: 27, desc: '大日经、金刚顶经等', color: '#f4eaf3' },
  { name: '藏传论典', count: 36, desc: '各传承授权经典与论著', color: '#f8ebe7' },
]

export const scriptures = [
  { id: 's1', name: '般若波罗蜜多心经', category: '般若部', dynasty: '唐', translator: '玄奘 译', chapters: 1, desc: '般若经典之精要，二百六十字总摄空性义理。', cover: '#e8dcc0', glyph: '心', text: [
    '观自在菩萨，行深般若波罗蜜多时，照见五蕴皆空，度一切苦厄。',
    '舍利子，色不异空，空不异色；色即是空，空即是色。受想行识，亦复如是。',
    '舍利子，是诸法空相，不生不灭，不垢不净，不增不减。',
    '是故空中无色，无受想行识，无眼耳鼻舌身意，无色声香味触法。',
    '无眼界，乃至无意识界；无无明，亦无无明尽，乃至无老死，亦无老死尽。',
    '无苦集灭道，无智亦无得。以无所得故，菩提萨埵，依般若波罗蜜多故，心无挂碍。',
    '无挂碍故，无有恐怖，远离颠倒梦想，究竟涅槃。',
    '三世诸佛，依般若波罗蜜多故，得阿耨多罗三藐三菩提。',
    '故知般若波罗蜜多，是大神咒，是大明咒，是无上咒，是无等等咒，能除一切苦，真实不虚。',
    '故说般若波罗蜜多咒，即说咒曰：揭谛揭谛，波罗揭谛，波罗僧揭谛，菩提萨婆诃。',
  ] },
  { id: 's2', name: '金刚般若波罗蜜经', category: '般若部', dynasty: '后秦', translator: '鸠摩罗什 译', chapters: 32, desc: '宣说无住生心，破除外相执着。', cover: '#e5dbc4', glyph: '金', text: [
    '如是我闻。一时佛在舍卫国祇树给孤独园，与大比丘众千二百五十人俱。',
    '尔时世尊，食时，著衣持钵，入舍卫大城乞食。于其城中，次第乞已，还至本处。饭食讫，收衣钵，洗足已，敷座而坐。',
    '佛告须菩提：诸菩萨摩诃萨，应如是降伏其心：所有一切众生之类，若卵生、若胎生、若湿生、若化生，我皆令入无余涅槃而灭度之。',
    '菩萨无我相、无人相、无众生相、无寿者相。',
    '须菩提，菩萨于法，应无所住，行于布施。',
    '一切有为法，如梦幻泡影，如露亦如电，应作如是观。',
  ] },
  { id: 's3', name: '六祖大师法宝坛经', category: '禅宗典籍', dynasty: '唐', translator: '惠能 说 · 法海 集', chapters: 10, desc: '禅宗根本典籍，直指人心、见性成佛。', cover: '#dfe6ef', glyph: '坛', text: [
    '慧能大师者，俗姓卢氏，其先范阳人。',
    '身是菩提树，心如明镜台，时时勤拂拭，勿使惹尘埃。——神秀偈',
    '菩提本无树，明镜亦非台，本来无一物，何处惹尘埃。——惠能偈',
    '不是风动，不是幡动，仁者心动。',
    '佛法在世间，不离世间觉；离世觅菩提，恰如求兔角。',
  ] },
  { id: 's4', name: '杂阿含经（选）', category: '阿含部', dynasty: '南朝宋', translator: '求那跋陀罗 译', chapters: 50, desc: '四圣谛、八正道等根本教义的集结。', cover: '#dceae2', glyph: '含', text: [
    '如是我闻。一时佛住舍卫国祇树给孤独园。',
    '尔时世尊告诸比丘：有四圣谛。何等为四？谓苦圣谛、苦集圣谛、苦灭圣谛、苦灭道迹圣谛。',
    '云何苦圣谛？谓生苦、老苦、病苦、死苦、爱别离苦、怨憎会苦、求不得苦、五盛阴苦。',
    '云何苦灭道迹圣谛？谓八圣道分：正见、正志、正语、正业、正命、正精进、正念、正定。',
  ] },
  { id: 's5', name: '妙法莲华经（选）', category: '法华部', dynasty: '后秦', translator: '鸠摩罗什 译', chapters: 28, desc: '开权显实，会三归一。', cover: '#efe4d8', glyph: '法', text: [
    '如是我闻。一时佛住王舍城耆阇崛山中，与大比丘众万二千人俱。',
    '诸佛世尊，唯以一大事因缘故，出现于世。',
    '欲令众生开佛知见、示佛知见、悟佛知见、入佛知见故，出现于世。',
  ] },
  { id: 's6', name: '大方广佛华严经（选）', category: '华严部', dynasty: '唐', translator: '实叉难陀 译', chapters: 81, desc: '法界圆融，事事无碍。', cover: '#f0e6dd', glyph: '严', text: [
    '如是我闻。一时佛在舍卫国祇树给孤独园，与大比丘众千二百五十人俱。',
    '佛于初会菩提场，成正觉已，与十方诸佛，同证法界。',
    '一花一世界，一叶一如来。',
    '心、佛、众生，三无差别。',
  ] },
  { id: 's7', name: '中论（选）', category: '中观论典', dynasty: '后秦', translator: '龙树 造 · 鸠摩罗什 译', chapters: 27, desc: '以缘起即空破除自性执，中观学派的根本论典。', cover: '#efe6d2', glyph: '论', text: [
    '不生亦不灭，不常亦不断，不一亦不异，不来亦不出。',
    '能说是因缘，善灭诸戏论；我稽首礼佛，诸说中第一。',
    '诸法不自生，亦不从他生，不共不无因，是故知无生。',
    '以有空义故，一切法得成；若无空义者，一切则不成。',
    '涅槃与世间，无有少分别；世间与涅槃，亦无少分别。',
  ] },
  { id: 's8', name: '十二门论', category: '中观论典', dynasty: '后秦', translator: '龙树 造 · 鸠摩罗什 译', chapters: 12, desc: '以十二门观法阐明诸法无自性。', cover: '#f0e7d6', glyph: '门', text: [
    '十二门论者，以十二种观门，破诸法自性执。',
    '众缘所生法，即是无自性；若无自性者，云何有是法？',
    '若法因缘生，是法无自性；若无自性者，云何能生法？',
    '观因缘门第一：因缘不生法，自因缘不生，他因缘不生，共因缘不生。',
  ] },
  { id: 's9', name: '大智度论（选）', category: '般若部', dynasty: '后秦', translator: '龙树 造 · 鸠摩罗什 译', chapters: 100, desc: '解释《大般若经》的巨型论著，含大量佛教义理与故事。', cover: '#e8dcc0', glyph: '智', text: [
    '般若波罗蜜，是诸佛母，诸佛所师。',
    '菩萨以般若波罗蜜，观一切法，不见一法实有。',
    '一切诸法，无生无灭，无垢无净，无增无减。',
    '佛法不异世间，世间不异佛法；世间之法即是佛法。',
  ] },
  { id: 's10', name: '法华玄义（选）', category: '天台典籍', dynasty: '隋', translator: '智顗 大师 述', chapters: 10, desc: '天台宗三大部之一，释《法华经》玄旨与一乘教义。', cover: '#f1e5d4', glyph: '玄', text: [
    '法华玄义者，释妙法莲华经之玄旨也。',
    '妙者，不可思议之谓；法者，十法界之法。',
    '迹门开权显实，本门久远成佛，二门互融。',
    '一乘实相，为法华之核心；三乘皆归一乘。',
  ] },
  { id: 's11', name: '摩诃止观（选）', category: '天台典籍', dynasty: '隋', translator: '智顗 大师 述', chapters: 10, desc: '天台宗止观学说的核心论著，详述十乘观法。', cover: '#efe3d1', glyph: '止', text: [
    '止观者，定慧之异名也。法性寂然名止，寂而常照名观。',
    '一念心起，即空即假即中，三谛圆融。',
    '十乘观法，为修观之轨范：观境、发心、安心、破法遍等。',
    '止观双修，定慧等持，是名大乘之道。',
  ] },
  { id: 's12', name: '修习止观坐禅法要', category: '天台典籍', dynasty: '隋', translator: '智顗 大师 述', chapters: 10, desc: '又称「小止观」，天台止观的入门手册。', cover: '#eee2cf', glyph: '禅', text: [
    '若夫泥洹之法，入乃多途，论其急要，不出止观二法。',
    '止乃伏结之初门，观是断惑之正要。',
    '调身、调息、调心，为入坐之要务。',
    '觉知心念，不随不逐，是名正观。',
    '坐禅之中，若觉昏沉，当起观照；若觉散乱，当摄心归止。',
  ] },
  { id: 's13', name: '无量寿经（选）', category: '净土部', dynasty: '三国魏', translator: '康僧铠 译', chapters: 48, desc: '净土宗根本经典，详述阿弥陀佛四十八愿。', cover: '#f5e5dc', glyph: '寿', text: [
    '如是我闻。一时佛在王舍城耆阇崛山中，与大比丘众万二千人俱。',
    '法藏比丘，于世自在王佛前，发四十八愿，愿生者得无量寿。',
    '设我得佛，十方众生，至心信乐，欲生我国，乃至十念，若不生者，不取正觉。',
    '其佛国土，七宝庄严，黄金为地，宝树行列。',
    '众生往生彼国者，皆悉住于正定之聚。',
  ] },
  { id: 's14', name: '观无量寿经（选）', category: '净土部', dynasty: '南朝宋', translator: '畺良耶舍 译', chapters: 16, desc: '以十六观法观想极乐依正庄严。', cover: '#f6e8df', glyph: '观', text: [
    '如是我闻。一时佛在王舍城耆阇崛山中。',
    '韦提希夫人，愿生西方极乐世界，佛为说十六观法。',
    '日想观、水想观、地想观、宝树观、宝池观，次第而观。',
    '诸佛如来，是法界身，入一切众生心想中。',
    '是心作佛，是心是佛；是心是佛，是心作佛。',
  ] },
  { id: 's15', name: '阿弥陀经', category: '净土部', dynasty: '后秦', translator: '鸠摩罗什 译', chapters: 1, desc: '佛陀无问自说，劝众生信愿持名。', cover: '#f4e3d9', glyph: '弥', text: [
    '如是我闻。一时佛在舍卫国祇树给孤独园，与大比丘僧千二百五十人俱。',
    '从是西方，过十万亿佛土，有世界名曰极乐；其土有佛，号阿弥陀，今现在说法。',
    '彼佛国土，常作天乐，黄金为地，昼夜六时，雨天曼陀罗华。',
    '若有善男子善女人，闻说阿弥陀佛，执持名号，若一日乃至若七日，一心不乱。',
    '其人临命终时，阿弥陀佛与诸圣众现在其前，是人终时心不颠倒，即得往生。',
  ] },
  { id: 's16', name: '往生论注（选）', category: '净土部', dynasty: '北魏', translator: '昙鸾 大师 注', chapters: 2, desc: '依世亲《往生论》作注，阐明乘佛愿力往生。', cover: '#f2e1d7', glyph: '往', text: [
    '无量寿佛，是法界身，遍入一切众生心想中。',
    '往生者，乘佛愿力，非是自力。',
    '信佛因缘，愿生净土，是名信愿行。',
    '凡夫往生，全仗阿弥陀佛本愿摄受。',
  ] },
  { id: 's17', name: '成唯识论（选）', category: '唯识论典', dynasty: '唐', translator: '玄奘 译 · 窥基 集成', chapters: 10, desc: '法相宗的根本论典，系统阐述唯识义理。', cover: '#e2ebf0', glyph: '唯', text: [
    '诸法无我，唯有识故；离识之外，无别实法。',
    '识有八种：眼识、耳识、鼻识、舌识、身识、意识、末那识、阿赖耶识。',
    '阿赖耶识，含藏一切种子，为诸法所依。',
    '遍计所执性、依他起性、圆成实性，是名三性。',
    '转阿赖耶识为大圆镜智，转末那识为平等性智。',
  ] },
  { id: 's18', name: '瑜伽师地论（选）', category: '唯识论典', dynasty: '唐', translator: '弥勒 说 · 玄奘 译', chapters: 100, desc: '瑜伽行派的根本大论，涵盖境行果全体。', cover: '#e4edf1', glyph: '瑜', text: [
    '瑜伽师地论者，弥勒菩萨所说，玄奘法师所译。',
    '本地分中，广说五识身相应地、意地、有寻有伺地等。',
    '诸法种子，依阿赖耶识而住；熏习成立，因果不虚。',
    '修瑜伽者，当观察五蕴、十二处、十八界。',
  ] },
  { id: 's19', name: '百法明门论', category: '唯识论典', dynasty: '唐', translator: '世亲 造 · 玄奘 译', chapters: 1, desc: '以五位百法统摄一切法，法相宗入门论典。', cover: '#e6eff3', glyph: '法', text: [
    '如世尊言：一切法无我。',
    '一切法者，略有五种：一者心法，二者心所法，三者色法，四者心不相应行法，五者无为法。',
    '心法有八，心所法有五十一，色法有十一，心不相应行法有二十四。',
    '无为法有六：虚空、择灭、非择灭、不动、灭尽定、真如。',
  ] },
  { id: 's20', name: '华严五教章（选）', category: '华严部', dynasty: '唐', translator: '法藏 大师 述', chapters: 10, desc: '华严宗的教义纲要，建立五教判释体系。', cover: '#f0e5d8', glyph: '教', text: [
    '华严一乘教义分齐章，法藏大师造，为大乘圆教之指南。',
    '五教者：小乘教、大乘始教、大乘终教、顿教、圆教。',
    '华严宗以圆教为究竟，一乘圆融，事事无碍。',
    '法界缘起，诸法相即相入，重重无尽。',
  ] },
  { id: 's21', name: '华严金狮子章', category: '华严部', dynasty: '唐', translator: '法藏 大师 述', chapters: 1, desc: '以金狮子为喻，善巧说明华严圆融义理。', cover: '#f1e7da', glyph: '狮', text: [
    '法藏大师为武则天说金狮子喻，以明华严六相圆融。',
    '狮子是金，金是狮子；金与狮子，互融而无碍。',
    '一一毛中，皆有无量狮子；一一狮子，复有无量毛。',
    '理与事互相融通，一即一切，一切即一。',
  ] },
  { id: 's22', name: '法界观门', category: '华严部', dynasty: '唐', translator: '杜顺 大师 述', chapters: 3, desc: '华严初祖杜顺所立三重观法。', cover: '#f2e8dc', glyph: '界', text: [
    '法界观门者，华严初祖杜顺和尚所立，为入法界之要门。',
    '一、真空观；二、理事无碍观；三、周遍含容观。',
    '色即是空，空即是色，色空无碍，名真空观。',
    '一即一切，一切即一，重重无尽，名周遍含容观。',
  ] },
  { id: 's23', name: '大日经（选）', category: '密教典籍', dynasty: '唐', translator: '善无畏 译', chapters: 36, desc: '密教根本经典之一，阐述菩提心与真言乘。', cover: '#efe2f0', glyph: '日', text: [
    '如是我闻。一时薄伽梵，住如来加持广大金刚法界宫。',
    '菩提心为因，大悲为根本，方便为究竟。',
    '一切众生，皆具如来智慧德相，但以妄想执着不能证得。',
    '真言者，如实语也，能令众生入如来境界。',
  ] },
  { id: 's24', name: '菩提道次第广论（选）', category: '藏传论典', dynasty: '明', translator: '宗喀巴 大师 造', chapters: 24, desc: '藏传格鲁派道次第巨著，统摄下中上士道。', cover: '#f7ebe5', glyph: '道', text: [
    '菩提道次第广论者，宗喀巴大师所造。',
    '道次第有三：下士道、中士道、上士道。',
    '依止善知识，为道之根本；暇满人身，为修法之基。',
    '菩提心与空性见，如鸟之双翼，缺一不可。',
  ] },
  { id: 's25', name: '清净道论（选）', category: '巴利三藏', dynasty: '公元五世纪', translator: '觉音 论师 造', chapters: 23, desc: '南传佛教最完整的修行纲要，详述戒定慧。', cover: '#e2eee7', glyph: '净', text: [
    '清净道论者，觉音论师依巴利三藏而造。',
    '戒、定、慧，为清净之道；由戒生定，由定发慧。',
    '以安般念修定，以观照修慧，次第分明。',
    '七清净：戒清净、心清净、见清净、度疑清净、道非道智见清净、行道智见清净、智见清净。',
  ] },
  { id: 's26', name: '碧岩录（选）', category: '禅宗典籍', dynasty: '宋', translator: '圜悟克勤 评唱', chapters: 100, desc: '禅宗公案评唱名著，雪窦颂古、圜悟垂示。', cover: '#e5ecf4', glyph: '碧', text: [
    '碧岩录者，圜悟克勤禅师评唱雪窦重显颂古之作。',
    '僧问赵州：狗子还有佛性也无？州云：无。',
    '参禅须透祖师关，妙悟要穷心路绝。',
    '公案不是文字游戏，乃是用来截断意识分别的方便。',
  ] },
  { id: 's27', name: '中有闻教得度（选）', category: '藏传论典', dynasty: '近代译', translator: '据藏传中有法类典籍整理', chapters: 8, desc: '中有教义的代表典籍，说明临终与中有时期的闻教得度原理。', cover: '#eceff6', glyph: '度', text: [
    '中有者，谓死已之后、生有之前，于其间所受之身。',
    '临终之时，若能忆念正法，心不散乱，则于中有得闻教法。',
    '闻教得度，非谓替代个人修行，乃种因缘，令其忆念生前所习。',
    '亲友宜以温和言语提醒正念，避免哭泣牵动其心。',
    '此属密乘高阶教义，具体修持须依具德上师指导。',
  ] },
  { id: 's28', name: '大乘起信论（选）', category: '藏传论典', dynasty: '梁', translator: '马鸣 造 · 真谛 译', chapters: 2, desc: '心密与中阴见地常引用之大乘论典，阐明一心二门。', cover: '#f2eaf2', glyph: '信', text: [
    '大乘起信论者，马鸣菩萨所造，真谛法师所译。',
    '一心有二门：一者心真如门，二者心生灭门。',
    '心真如者，即是一法界大总相法门体。',
    '心生灭者，依如来藏故有生灭心。',
    '修行者当信自心本净，以熏习力渐次圆满。',
  ] },
]

export const gongans = [
  { title: '赵州从谂：狗子还有佛性也无', text: '僧问赵州：狗子还有佛性也无？州云：无。僧云：一切众生皆有佛性，狗子为什么却无？州云：为伊有业识在。', hint: '参究"无"字，不在文字上求解。' },
  { title: '达摩祖师：安心', text: '二祖慧可问：诸法空故，我心不安，请师安心。达摩云：将心来，与汝安。慧可良久曰：觅心了不可得。达摩云：我与汝安心竟。', hint: '返观自心，觅心了不可得。' },
  { title: '六祖惠能：风动幡动', text: '时有风吹幡动。一僧曰风动，一僧曰幡动，议论不已。惠能进曰：不是风动，不是幡动，仁者心动。', hint: '境界与真心，如何分别？' },
  { title: '临济义玄：棒喝', text: '临济问僧：近代有行者，事人否？僧云：某甲曾事人。济便喝。僧亦喝。济云：汝等不是如是无道理汉。', hint: '机锋棒喝，直截根源。' },
  { title: '百丈怀海：野鸭子', text: '百丈随马祖行次，见一群野鸭飞过。祖问：是甚么？师云：野鸭子。祖云：飞过去也。师遂以手捏祖鼻。', hint: '当下承接，不落往事。' },
  { title: '无门慧开：无门关', text: '佛性有无，话头一个"无"字。透得此关，乾坤独步。', hint: '疑情成片，方能相应。' },
]

export const mantras = [
  { name: '南无阿弥陀佛', count: 1080, type: '净土' },
  { name: '嗡嘛呢叭咪吽', count: 1080, type: '藏传' },
  { name: '南无观世音菩萨', count: 1080, type: '大乘' },
  { name: '般若波罗蜜多咒', count: 21, type: '般若' },
  { name: '安般念（呼吸）', count: 10, type: '南传' },
]

export const aiAgents = [
  { id: 'ag1', name: '佛法智慧中枢', desc: '知识路由 · 意图识别', color: '#3f7868', glyph: '枢', greeting: '我是佛法智慧中枢，会根据你的问题路由到合适的领域助手。请问你想了解什么？' },
  { id: 'ag2', name: '阿含经 AI', desc: '四圣谛 · 八正道', color: '#5b8fa8', glyph: '含', greeting: '我是阿含经助手，可依据阿含与尼柯耶资料解释四圣谛、八正道与四念处。' },
  { id: 'ag3', name: '大乘佛法 AI', desc: '般若 · 唯识 · 华严', color: '#b2873b', glyph: '乘', greeting: '我是大乘佛法助手，可讲解般若、唯识、华严等义理。' },
  { id: 'ag4', name: '禅宗 AI', desc: '公案 · 观心 · 禅学', color: '#6b7f9e', glyph: '禅', greeting: '我是禅宗助手，可以解释公案文本、整理参究笔记，但不替代禅师印证。' },
  { id: 'ag5', name: '金刚乘 AI', desc: '密乘教义 · 传承资料', color: '#9a5b8c', glyph: '密', greeting: '我是金刚乘助手，仅提供已授权的教学资料说明，不生成高风险修法程序。' },
  { id: 'ag6', name: '经典研究 AI', desc: '经文检索 · 版本对照', color: '#8a7048', glyph: '典', greeting: '我是经典研究助手，可协助检索经文、比对版本与译者。' },
  { id: 'ag7', name: '修行规划 AI', desc: '课程 · 日课 · 复盘', color: '#7b8f4a', glyph: '划', greeting: '我是修行规划助手，可根据你选择的路线安排学习与日课计划。' },
  { id: 'ag8', name: '汉传宗派 AI', desc: '天台 · 净土 · 唯识 · 华严', color: '#a2703c', glyph: '宗', greeting: '我是汉传宗派助手，可依据经典与论典介绍天台、净土、法相、华严各宗的教义框架与修行特色。' },
  { id: 'ag9', name: '心密与中阴 AI', desc: '印心宗 · 中有教义', color: '#6a6f8c', glyph: '密', greeting: '我可介绍心密源流与中阴教义的理论框架、临终关怀原则。具体修法须依具德上师，我不提供自行修习程序，也不作成就判断。' },
]

export const communityPosts = [
  { id: 'n1', author: '明心', level: '实践者', time: '2 小时前', title: '三十天静坐打卡：从散乱到安住的一点体会', content: '刚开始坐不住，五分钟就腿麻心乱。坚持到第三周，才慢慢体会到"觉察呼吸"的意义。分享给同样起步的朋友：不必追求境界，先把每天十分钟坐稳。', likes: 42, comments: 12, tag: '禅修心得' },
  { id: 'n2', author: '净芸', level: '学习者', time: '5 小时前', title: '读《金刚经》"应无所住而生其心"的疑问', content: '无所住是否等于不努力？反而觉得心更自在了。想听听大家怎么理解这句经文在生活中的应用。', likes: 28, comments: 19, tag: '经典研讨' },
  { id: 'n3', author: '觉航', level: '初学者', time: '昨天', title: '第一次参加线上共修，共修的氛围很受用', content: '以前都是自己做功课，昨天第一次和同修们一起诵经回向，感受到一种不一样的力量。感恩平台提供这样的空间。', likes: 56, comments: 8, tag: '共修分享' },
]

export const events = [
  { id: 'e1', title: '周末共修 · 心经诵持', date: '11 月 22 日 09:30', type: '线上共修', people: 128, host: '慧明法师' },
  { id: 'e2', title: '禅修入门讲座', date: '11 月 24 日 20:00', type: '课程直播', people: 86, host: '明一禅师' },
  { id: 'e3', title: '菩萨道六度共修营', date: '11 月 28 日 19:30', type: '主题共修', people: 64, host: '净慈法师' },
]

export const masters = [
  { name: '慧明法师', tradition: '南传 · 阿罗汉道', role: '佛法导师', years: '20 年', desc: '长期教授四圣谛与四念处，注重戒定慧基础。' },
  { name: '净慈法师', tradition: '大乘 · 菩萨道', role: '课程导师', years: '16 年', desc: '专研般若与六度，引导菩提心与菩萨行。' },
  { name: '明一禅师', tradition: '禅宗', role: '禅修导师', years: '25 年', desc: '临济宗法脉，指导坐禅与观心。' },
  { name: '授权上师', tradition: '金刚乘', role: '传承导师', years: '—', desc: '仅提供经授权的教学资料与传承指导。' },
  { name: '慧台法师', tradition: '天台宗', role: '课程导师', years: '18 年', desc: '专研法华玄义与摩诃止观，讲授三谛圆融与一念三千。' },
  { name: '念西法师', tradition: '净土宗', role: '课程导师', years: '22 年', desc: '依净土三经与祖师论注，引导信愿行三资粮。' },
  { name: '识如法师', tradition: '法相宗', role: '课程导师', years: '15 年', desc: '研习瑜伽师地论与成唯识论，讲授五位百法与转识成智。' },
  { name: '圆音法师', tradition: '华严宗', role: '课程导师', years: '19 年', desc: '专攻华严法界缘起、四法界与普贤行愿。' },
  { name: '心密导师', tradition: '心密 · 印心宗', role: '传承导师', years: '—', desc: '仅提供心密源流、见地与行持原则的教学资料，具体修法须依具德上师。' },
  { name: '传承导师', tradition: '中阴成就', role: '传承导师', years: '—', desc: '仅提供中有教义、临终关怀与理论框架的整理，具体修持须依具德上师。' },
]

export const graphNodes = [
  { id: 'buddha', label: '佛陀', x: 340, y: 60, r: 30, color: '#b2873b' },
  { id: 'dharma', label: '佛法', x: 340, y: 165, r: 26, color: '#3f7868' },
  { id: 'four', label: '四圣谛', x: 150, y: 260, r: 24, color: '#5b8fa8' },
  { id: 'eight', label: '八正道', x: 300, y: 275, r: 24, color: '#5b8fa8' },
  { id: 'six', label: '六度', x: 480, y: 270, r: 24, color: '#b2873b' },
  { id: 'zen', label: '禅宗', x: 170, y: 380, r: 26, color: '#6b7f9e' },
  { id: 'vajra', label: '金刚乘', x: 490, y: 380, r: 26, color: '#9a5b8c' },
  { id: 'precept', label: '戒', x: 75, y: 160, r: 20, color: '#3f7868' },
  { id: 'samadhi', label: '定', x: 600, y: 165, r: 20, color: '#3f7868' },
  { id: 'wisdom', label: '慧', x: 340, y: 390, r: 20, color: '#3f7868' },
  { id: 'sutra', label: '经藏', x: 65, y: 330, r: 18, color: '#8a7048' },
  { id: 'vinaya', label: '律藏', x: 610, y: 320, r: 18, color: '#8a7048' },
  { id: 'abhidhamma', label: '论藏', x: 340, y: 480, r: 18, color: '#8a7048' },
  { id: 'tiantai', label: '天台宗', x: 85, y: 595, r: 22, color: '#a2703c' },
  { id: 'pureland', label: '净土宗', x: 215, y: 595, r: 22, color: '#c07a55' },
  { id: 'faxiang', label: '法相宗', x: 345, y: 595, r: 22, color: '#5e7a8c' },
  { id: 'huayan', label: '华严宗', x: 475, y: 595, r: 22, color: '#9c7a4b' },
  { id: 'madhyamaka', label: '中观', x: 605, y: 595, r: 20, color: '#b2873b' },
  { id: 'xinmi', label: '心密', x: 245, y: 700, r: 22, color: '#8a6b8e' },
  { id: 'bardo', label: '中阴成就', x: 435, y: 700, r: 22, color: '#6a6f8c' },
]

export const graphLinks: [string, string][] = [
  ['buddha', 'dharma'], ['dharma', 'four'], ['dharma', 'eight'], ['dharma', 'six'],
  ['four', 'eight'], ['eight', 'zen'], ['six', 'vajra'], ['dharma', 'precept'],
  ['dharma', 'samadhi'], ['dharma', 'wisdom'], ['four', 'sutra'], ['precept', 'vinaya'],
  ['six', 'abhidhamma'], ['zen', 'wisdom'], ['vajra', 'samadhi'], ['eight', 'six'],
  ['dharma', 'tiantai'], ['dharma', 'pureland'], ['dharma', 'faxiang'], ['dharma', 'huayan'],
  ['tiantai', 'wisdom'], ['tiantai', 'samadhi'], ['pureland', 'six'], ['faxiang', 'abhidhamma'],
  ['faxiang', 'wisdom'], ['huayan', 'six'], ['huayan', 'zen'], ['huayan', 'madhyamaka'],
  ['madhyamaka', 'wisdom'], ['madhyamaka', 'six'], ['pureland', 'sutra'],
  ['dharma', 'xinmi'], ['xinmi', 'zen'], ['xinmi', 'pureland'], ['xinmi', 'samadhi'],
  ['dharma', 'bardo'], ['bardo', 'vajra'], ['bardo', 'wisdom'], ['bardo', 'abhidhamma'],
]
