/* 初始化 SQLite 数据库：课程表 + 章节表
   运行：node server/init-db.js */

import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { courseContent } from './content/index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data', 'buddhist.db')
const db = new DatabaseSync(dbPath)

const courses = [
  { id: 'c1', title: '佛法入门：四圣谛', path: '阿罗汉道', type: '视频', lessons: 8, duration: '2h 10m', teacher: '慧明法师', level: '入门', glyph: '谛', color: '#e6f0eb', glyphColor: '#3f7868', description: '认识苦、断除烦恼、证悟涅槃。以四圣谛为纲，建立佛教的世界观与修行地图。' },
  { id: 'c2', title: '安般念与止禅基础', path: '阿罗汉道', type: '图文', lessons: 12, duration: '3h 05m', teacher: '觉真比丘', level: '入门', glyph: '止', color: '#e6f0eb', glyphColor: '#3f7868', description: '以呼吸为锚点，训练专注与正念，是止禅最基础、最安全的方法。' },
  { id: 'c3', title: '四念处修持指南', path: '阿罗汉道', type: '视频', lessons: 16, duration: '4h 30m', teacher: '慧明法师', level: '进阶', glyph: '念', color: '#e6f0eb', glyphColor: '#3f7868', description: '从身、受、心、法四个领域系统修习正念，培养如实观照的能力。' },
  { id: 'c4', title: '菩提心与四弘誓愿', path: '菩萨道', type: '视频', lessons: 10, duration: '2h 40m', teacher: '净慈法师', level: '入门', glyph: '愿', color: '#f5eedd', glyphColor: '#b2873b', description: '理解菩提心的内涵，以四弘誓愿确立修行的方向与利他的发心。' },
  { id: 'c5', title: '六度波罗蜜精讲', path: '菩萨道', type: '图文', lessons: 18, duration: '5h 20m', teacher: '净慈法师', level: '进阶', glyph: '度', color: '#f5eedd', glyphColor: '#b2873b', description: '布施、持戒、忍辱、精进、禅定、般若，六度是菩萨道的核心行持。' },
  { id: 'c6', title: '心经的空性智慧', path: '菩萨道', type: '视频', lessons: 6, duration: '1h 50m', teacher: '智圆法师', level: '入门', glyph: '空', color: '#f5eedd', glyphColor: '#b2873b', description: '二百六十字总摄般若精要，逐句理解「照见五蕴皆空」的深义。' },
  { id: 'c7', title: '坐禅入门与调息', path: '禅宗', type: '视频', lessons: 9, duration: '2h 15m', teacher: '明一禅师', level: '入门', glyph: '坐', color: '#eaf0f7', glyphColor: '#6b7f9e', description: '从调身、调息、调心入手，掌握禅宗坐禅的基础方法。' },
  { id: 'c8', title: '观心：觉察念头', path: '禅宗', type: '图文', lessons: 11, duration: '2h 50m', teacher: '明一禅师', level: '进阶', glyph: '观', color: '#eaf0f7', glyphColor: '#6b7f9e', description: '通过观察念头的生灭，培养不认同、不追逐的觉照能力。' },
  { id: 'c9', title: '公案选读与参究', path: '禅宗', type: '视频', lessons: 14, duration: '3h 40m', teacher: '宗源法师', level: '高级', glyph: '案', color: '#eaf0f7', glyphColor: '#6b7f9e', description: '读懂禅宗公案的文本语境，了解参话头的方法与印证边界。' },
  { id: 'c10', title: '金刚乘前行导论', path: '金刚乘', type: '图文', lessons: 12, duration: '3h 00m', teacher: '授权上师', level: '入门', glyph: '行', color: '#f4eaf3', glyphColor: '#9a5b8c', description: '认识金刚乘的定位、显教基础与学习路径，建立正确的知见。' },
  { id: 'c11', title: '四共加行与出离心', path: '金刚乘', type: '视频', lessons: 8, duration: '2h 20m', teacher: '授权上师', level: '入门', glyph: '加', color: '#f4eaf3', glyphColor: '#9a5b8c', description: '人身难得、寿命无常、轮回过患、因果不虚，四共加行的系统学习。' },
  { id: 'c12', title: '生起次第理论概要', path: '金刚乘', type: '图文', lessons: 15, duration: '4h 10m', teacher: '授权上师', level: '高级', glyph: '生', color: '#f4eaf3', glyphColor: '#9a5b8c', description: '生起次第的理论框架、本尊与坛城的象征体系，以及安全修学边界。' },
  { id: 'c13', title: '中论与缘起性空', path: '菩萨道', type: '图文', lessons: 6, duration: '1h 50m', teacher: '智圆法师', level: '进阶', glyph: '中', color: '#f5eedd', glyphColor: '#b2873b', description: '依龙树《中论》理解缘起即空、八不中道与二谛，建立中观正见。' },
  { id: 'c14', title: '法华经与一乘思想', path: '菩萨道', type: '视频', lessons: 6, duration: '1h 55m', teacher: '净慈法师', level: '进阶', glyph: '华', color: '#f5eedd', glyphColor: '#b2873b', description: '开权显实、会三归一，理解《法华经》的一乘思想与菩萨道实践。' },
  { id: 'c15', title: '禅宗法脉与祖师思想', path: '禅宗', type: '图文', lessons: 6, duration: '1h 45m', teacher: '宗源法师', level: '进阶', glyph: '脉', color: '#eaf0f7', glyphColor: '#6b7f9e', description: '从达摩到六祖，梳理禅宗传承、五家七宗与祖师教学方法。' },
  { id: 'c16', title: '默照禅与看话禅', path: '禅宗', type: '图文', lessons: 6, duration: '2h 05m', teacher: '明一禅师', level: '高级', glyph: '照', color: '#eaf0f7', glyphColor: '#6b7f9e', description: '比较宋代默照禅与看话禅的义理与用功方法，辨析常见误区。' },
  { id: 'c17', title: '皈依发心与上师瑜伽', path: '金刚乘', type: '图文', lessons: 6, duration: '1h 50m', teacher: '授权上师', level: '入门', glyph: '皈', color: '#f4eaf3', glyphColor: '#9a5b8c', description: '皈依三宝与三根本、发心次第、传承授权与安全学习边界。' },
  { id: 'c18', title: '大手印与大圆满概要', path: '金刚乘', type: '图文', lessons: 6, duration: '2h 00m', teacher: '授权上师', level: '高级', glyph: '印', color: '#f4eaf3', glyphColor: '#9a5b8c', description: '大手印与大圆满的见地框架、授权次第及高阶修学边界。' },
  { id: 'c19', title: '天台宗：三谛圆融与一念三千', path: '天台宗', type: '视频', lessons: 6, duration: '2h 10m', teacher: '慧台法师', level: '进阶', glyph: '台', color: '#f5ecdf', glyphColor: '#a2703c', description: '依智顗大师教观体系，理解三谛圆融、一念三千与五时八教。' },
  { id: 'c20', title: '摩诃止观与四种三昧', path: '天台宗', type: '图文', lessons: 6, duration: '2h 20m', teacher: '慧台法师', level: '高级', glyph: '观', color: '#f5ecdf', glyphColor: '#a2703c', description: '《摩诃止观》的结构、十乘观法、四种三昧与六即佛次第。' },
  { id: 'c21', title: '净土宗：信愿行三资粮', path: '净土宗', type: '视频', lessons: 6, duration: '1h 45m', teacher: '念西法师', level: '入门', glyph: '净', color: '#f8ebe4', glyphColor: '#c07a55', description: '以信、愿、行三资粮为纲，理解净土法门的定位与实践。' },
  { id: 'c22', title: '无量寿经与十六观经', path: '净土宗', type: '图文', lessons: 6, duration: '2h 05m', teacher: '念西法师', level: '进阶', glyph: '寿', color: '#f8ebe4', glyphColor: '#c07a55', description: '四十八愿、十六观法与善导大师净土思想的系统学习。' },
  { id: 'c23', title: '唯识基础：五位百法', path: '法相宗', type: '图文', lessons: 6, duration: '1h 55m', teacher: '识如法师', level: '入门', glyph: '识', color: '#e6eef2', glyphColor: '#5e7a8c', description: '以五位百法统摄诸法，认识心王、心所与法相宗的基本架构。' },
  { id: 'c24', title: '阿赖耶识与转识成智', path: '法相宗', type: '图文', lessons: 6, duration: '2h 15m', teacher: '识如法师', level: '进阶', glyph: '藏', color: '#e6eef2', glyphColor: '#5e7a8c', description: '八识结构、种子熏习、三性三无性与转识成智的义理。' },
  { id: 'c25', title: '华严宗：四法界与十玄门', path: '华严宗', type: '视频', lessons: 6, duration: '2h 10m', teacher: '圆音法师', level: '进阶', glyph: '严', color: '#f4ecdd', glyphColor: '#9c7a4b', description: '法藏大师的法界缘起、四法界、十玄门与六相圆融。' },
  { id: 'c26', title: '法界缘起与普贤行愿', path: '华严宗', type: '图文', lessons: 6, duration: '2h 00m', teacher: '圆音法师', level: '高级', glyph: '界', color: '#f4ecdd', glyphColor: '#9c7a4b', description: '一即一切的圆融思想、普贤十大行愿与善财童子五十三参。' },
  { id: 'c27', title: '心密概论：印心宗的传承与定位', path: '心密', type: '视频', lessons: 6, duration: '2h 05m', teacher: '心密导师', level: '入门', glyph: '心', color: '#f2eaf2', glyphColor: '#8a6b8e', description: '心密的源流、大愚阿阇黎与王骧陆居士、元音老人的弘传，以及以禅为体、以密为用、以净土为归的定位。' },
  { id: 'c28', title: '心中心法的见地与修学次第', path: '心密', type: '图文', lessons: 6, duration: '2h 20m', teacher: '心密导师', level: '进阶', glyph: '中', color: '#f2eaf2', glyphColor: '#8a6b8e', description: '心中心法的名义、见地与功夫的关系、禅密相应与修学安全边界。仅提供理论框架，具体修法须依具德上师。' },
  { id: 'c29', title: '心密与禅净的融通', path: '心密', type: '图文', lessons: 6, duration: '2h 00m', teacher: '心密导师', level: '进阶', glyph: '通', color: '#f2eaf2', glyphColor: '#8a6b8e', description: '禅、净、密三法的关系，心密的净土归趣、日常行持与依止上师的重要性。' },
  { id: 'c30', title: '中阴成就概论：中有教义与生命转换', path: '中阴成就', type: '视频', lessons: 6, duration: '2h 10m', teacher: '传承导师', level: '进阶', glyph: '阴', color: '#eceff6', glyphColor: '#6a6f8c', description: '认识中有的教义基础、生命转换过程与临终修持的定位，属密乘高阶内容。' },
  { id: 'c31', title: '临终正念与中有闻教得度', path: '中阴成就', type: '图文', lessons: 6, duration: '2h 15m', teacher: '传承导师', level: '高级', glyph: '终', color: '#eceff6', glyphColor: '#6a6f8c', description: '临终正念、助念原则与闻教得度的原理，只讲理论框架与临终关怀边界。' },
  { id: 'c32', title: '中有观修理论与安全边界', path: '中阴成就', type: '图文', lessons: 6, duration: '2h 00m', teacher: '传承导师', level: '高级', glyph: '观', color: '#eceff6', glyphColor: '#6a6f8c', description: '中有观想的理论框架、仪轨授权与修学安全边界，须依具德上师亲自指导。' },
]

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    path TEXT NOT NULL,
    type TEXT NOT NULL,
    lessons INTEGER NOT NULL,
    duration TEXT NOT NULL,
    teacher TEXT NOT NULL,
    level TEXT NOT NULL,
    glyph TEXT,
    color TEXT,
    glyph_color TEXT,
    description TEXT,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS chapters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id TEXT NOT NULL,
    chapter_no INTEGER NOT NULL,
    title TEXT NOT NULL,
    duration TEXT,
    points TEXT,
    content TEXT NOT NULL,
    UNIQUE(course_id, chapter_no),
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_chapters_course ON chapters(course_id);
  CREATE INDEX IF NOT EXISTS idx_courses_path ON courses(path);
`)

// 幂等：清空后重建
db.exec('DELETE FROM chapters; DELETE FROM courses;')

const insertCourse = db.prepare(`
  INSERT INTO courses (id, title, path, type, lessons, duration, teacher, level, glyph, color, glyph_color, description, sort_order)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)
const insertChapter = db.prepare(`
  INSERT INTO chapters (course_id, chapter_no, title, duration, points, content)
  VALUES (?, ?, ?, ?, ?, ?)
`)

courses.forEach((c, i) => {
  insertCourse.run(c.id, c.title, c.path, c.type, c.lessons, c.duration, c.teacher, c.level,
    c.glyph, c.color, c.glyphColor, c.description, i)
})

let chapterCount = 0
for (const c of courseContent) {
  c.chapters.forEach((ch, i) => {
    const raw = String(ch.title).replace(/^\d+\s+/, '')
    const title = /^第[一二三四五六七八九十百\d]+课/.test(raw) ? raw : `第${i + 1}课 · ${raw}`
    insertChapter.run(c.id, i + 1, title, ch.duration, JSON.stringify(ch.points), ch.text ?? ch.content)
    chapterCount++
  })
}

const stats = {
  courses: db.prepare('SELECT COUNT(*) AS n FROM courses').get().n,
  chapters: db.prepare('SELECT COUNT(*) AS n FROM chapters').get().n,
  chars: db.prepare('SELECT SUM(LENGTH(content)) AS n FROM chapters').get().n,
}
db.close()
console.log(`数据库已初始化：${dbPath}`)
console.log(`课程 ${stats.courses} 门，章节 ${stats.chapters} 章，正文 ${stats.chars} 字`)
