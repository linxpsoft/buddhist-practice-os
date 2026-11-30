/**
 * 深度研究报告元数据
 * 12 份完整 HTML 报告存放于 public/reports/，阅读器以 iframe 内嵌原文档，
 * 保留各报告自带的禅意主题版式与目录导航。
 */

export interface ResearchReport {
  id: string
  title: string
  subtitle: string
  sanskrit: string
  category: string
  abstract: string
  file: string
  chapters: number
  glyph: string
  color: string
  ink: string
  tradition: string
}

export const researchCategories = [
  '显宗与禅宗',
  '心密 · 心中心',
  '中阴成就',
  '大圆满 · 大手印',
  '无上瑜伽密续',
] as const

export const researchReports: ResearchReport[] = [
  {
    id: 'r1',
    title: '禅宗修行深度研究报告',
    subtitle: '教外别传 · 直指人心 · 顿悟成佛的思想与实践',
    sanskrit: 'Chan / Zen · 禪 · Dhyāna · The Zen School',
    category: '显宗与禅宗',
    abstract: '禅宗是中国佛教最具代表性的宗派，自称「教外别传，不立文字，直指人心，见性成佛」。溯源自印度禅那静虑传统，以菩提达摩为东土初祖，经五传至六祖惠能大成，其后演出五家七宗。报告梳理其见地、坐禅与公案教学，并厘清开印证须由具格禅师负责的边界。',
    file: 'chan.html', chapters: 9,
    glyph: '禅', color: '#e6f0eb', ink: '#3f7868', tradition: '汉传 · 禅宗',
  },
  {
    id: 'r2',
    title: '唯识宗修行深度研究报告',
    subtitle: '万法唯识 · 转识成智的心识解构与实践',
    sanskrit: 'Yogācāra · Vijñaptimātratā · 瑜伽行派 · 法相唯识宗',
    category: '显宗与禅宗',
    abstract: '唯识宗是印度大乘瑜伽行派在汉地结出的宗派果实，与中观空宗并称大乘二大车轮。以「万法唯识，唯识无境」为总纲，以《解深密经》《瑜伽师地论》《成唯识论》为根本经典，由玄奘、窥基在唐代创立。报告系统梳理八识三能变、五位百法、三性三无性与转识成智的义理结构。',
    file: 'yogacara.html', chapters: 9,
    glyph: '识', color: '#f5eedd', ink: '#a97d34', tradition: '汉传 · 法相宗',
  },
  {
    id: 'r3',
    title: '佛心经·心中心修行深度研究报告',
    subtitle: '以禅为体 · 以密为用 · 以净土为归',
    sanskrit: '无相密心中心法 · 印心宗 · The Heart-Essence',
    category: '心密 · 心中心',
    abstract: '聚焦汉传佛教近代最具影响力的法门之一——以《佛心经》为法本、以「六印一咒」为核心、由大愚阿阇黎重新开启的无相密心中心法。报告考证其法本源流、宗风定位与判教思想，并说明依止具德上师与修行安全的基本原则。',
    file: 'heart-essence.html', chapters: 9,
    glyph: '心', color: '#f2eaf2', ink: '#8a6b8e', tradition: '汉传 · 印心宗',
  },
  {
    id: 'r4',
    title: '中阴修行深度研究报告',
    subtitle: '从死亡之镜反观生命的见 · 修 · 行 · 果',
    sanskrit: 'Bardo · བར་དོ་ · Antarābhava · The Intermediate State',
    category: '中阴成就',
    abstract: '中阴指一状态已结束而另一状态尚未确立的过渡间隙。狭义指死亡与再生之间的「中有」，广义则是贯穿生命全程的转化窗口。藏传佛教（尤其宁玛派）将其展开为六中阴——生处、睡梦、禅定、临终、法性、受生，每一中阴皆是可证解脱的契机。报告重在教义辨析与临终关怀的正确认知。',
    file: 'bardo.html', chapters: 9,
    glyph: '中', color: '#eaf0f7', ink: '#5b7291', tradition: '藏传 · 中有教义',
  },
  {
    id: 'r5',
    title: '大圆满修行深度研究报告',
    subtitle: '藏传佛教宁玛派阿底瑜伽的见 · 修 · 行 · 果',
    sanskrit: 'Dzogchen · རྫོགས་ཆེན་ · Atiyoga · The Great Perfection',
    category: '大圆满 · 大手印',
    abstract: '大圆满是藏传佛教宁玛派九乘次第之巅——阿底瑜伽，被尊为「九乘之顶」「密中之密」。以「本觉」为宗，主张心性本来清净、任运圆满，轮回与涅槃只是对同一「基」的觉与迷两种认知状态。报告梳理见地框架与传承制度，强调须依具德上师授权。',
    file: 'dzogchen.html', chapters: 9,
    glyph: '圆', color: '#f5eedd', ink: '#a97d34', tradition: '藏传 · 宁玛派',
  },
  {
    id: 'r6',
    title: '大手印修行深度研究报告',
    subtitle: '藏传佛教噶举派心髓的见 · 修 · 行 · 果',
    sanskrit: 'Mahāmudrā · ཕྱག་རྒྱ་ཆེན་པོ · The Great Seal',
    category: '大圆满 · 大手印',
    abstract: '大手印是藏传佛教噶举派的核心法门与心髓教授，萨迦、格鲁诸派亦并行传承。以「俱生智见」为宗，直指心性本自无生、明空不二。教授有实住、空乐、光明三种方便之别，证道有专一、离戏、一味、无修四次第。报告梳理其见修体系与师承关系。',
    file: 'mahamudra.html', chapters: 9,
    glyph: '印', color: '#e6f0eb', ink: '#3f7868', tradition: '藏传 · 噶举派',
  },
  {
    id: 'r7',
    title: '无上瑜伽修行深度研究报告',
    subtitle: '以果为因 · 密法之巅的判教与次第',
    sanskrit: 'Anuttarayoga · rnal \'byor bla na med pa · 无上瑜伽',
    category: '无上瑜伽密续',
    abstract: '无上瑜伽是藏传佛教金刚乘四部密法中的最高部类，被誉为「密法之巅」。以「以果为因」为根本方法论——行者从修行之初即观自身为本尊，直接以佛的身、语、意三密作为修持内容。报告系统梳理其判教定位、生起与圆满次第的理论架构及授权边界。',
    file: 'anuttarayoga.html', chapters: 9,
    glyph: '密', color: '#f8ebe7', ink: '#a24736', tradition: '藏传 · 金刚乘',
  },
  {
    id: 'r8',
    title: '喜金刚本续深度研究报告',
    subtitle: '母续之王 · 道果法的直接所依',
    sanskrit: 'Hevajra Tantra · 吉祥喜金刚本续王',
    category: '无上瑜伽密续',
    abstract: '《喜金刚本续》是无上瑜伽部母续最重要的经典之一，既是最早成形的母续之一，又是萨迦派立派根本大法「道果」的直接所依，被誉为「母续之王」。报告梳理其汉藏译本、萨迦与玛尔巴传承、道果法的义理结构，属学术性文献研究。',
    file: 'hevajra.html', chapters: 9,
    glyph: '喜', color: '#f8ebe7', ink: '#a24736', tradition: '藏传 · 萨迦派',
  },
  {
    id: 'r9',
    title: '密集金刚续深度研究报告',
    subtitle: '父续之王 · 幻身与方便的根本经典',
    sanskrit: 'Guhyasamāja Tantra · gsang \'dus rtsa rgyud',
    category: '无上瑜伽密续',
    abstract: '《密集金刚续》是无上瑜伽部父续的根本经典，被各注释传统誉为「密续之王」。它与《喜金刚本续》恰成双璧：喜金刚为母续之王，以俱生喜与智慧为轴；密集金刚为父续之王，以方便与幻身为核心。报告梳理其文本结构、诠释传统与格鲁派重视的缘由。',
    file: 'guhyasamaja.html', chapters: 9,
    glyph: '集', color: '#eaf0f7', ink: '#5b7291', tradition: '藏传 · 格鲁派',
  },
  {
    id: 'r10',
    title: '胜乐金刚续深度研究报告',
    subtitle: '智慧母续的集大成 · 乐空不二',
    sanskrit: 'Cakrasaṃvara Tantra · Khor lo bde mchog gi rgyud',
    category: '无上瑜伽密续',
    abstract: '《胜乐金刚续》是无上瑜伽部智慧母续的根本经典，与喜金刚、密集金刚、时轮金刚、大威德金刚同列无上瑜伽五大本尊法门。以「乐空不二」为见地核心，集印度八十四成就者的共法与新译各派的交集。报告梳理其文本层次、传承与教义定位。',
    file: 'chakrasamvara.html', chapters: 9,
    glyph: '乐', color: '#f2eaf2', ink: '#8a6b8e', tradition: '藏传 · 新译诸派',
  },
  {
    id: 'r11',
    title: '时轮经修行深度研究报告',
    subtitle: '三时轮宇宙观与六支瑜伽的解脱之道',
    sanskrit: 'Kālacakra Tantra · 吉祥时轮本续 · 无上瑜伽部之王',
    category: '无上瑜伽密续',
    abstract: '《时轮经》是无上瑜伽续中体系最宏大、显密融贯最深的密法经典之一，被誉为「密法之王」。依传统叙事，佛陀于南印度吉祥米聚塔示现时轮金刚法相，为香巴拉月贤王宣说《本续》，后传入西藏。报告梳理其三时轮宇宙观与六支瑜伽的解脱论框架。',
    file: 'kalacakra.html', chapters: 9,
    glyph: '时', color: '#f5eedd', ink: '#a97d34', tradition: '藏传 · 时轮传承',
  },
  {
    id: 'r12',
    title: '那洛六法修行深度研究报告',
    subtitle: '圆满次第 · 金鬘耳传 · 气脉明点与生命全周期',
    sanskrit: 'Ṣaḍdharma · na ro\'i chos drug · 那洛巴六法',
    category: '无上瑜伽密续',
    abstract: '那洛六法是无上瑜伽部圆满次第流传最广的修法体系之一，由印度大成就者那洛巴综合帝洛巴所传诸续教授而成，经玛尔巴译师传入西藏，成为噶举派「金鬘耳传」的核心。报告梳理其历史源流、六法名义与理论框架，强调须依传承授权。',
    file: 'naropa-six.html', chapters: 10,
    glyph: '那', color: '#f8ebe7', ink: '#a24736', tradition: '藏传 · 噶举派',
  },
]

/** 根据 URL 参数或 id 找到报告 */
export function findReport(id: string | null): ResearchReport | undefined {
  if (!id) return undefined
  return researchReports.find(r => r.id === id || r.file === id || r.title.includes(id))
}
