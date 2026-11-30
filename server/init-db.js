/* 初始化 SQLite 数据库：课程表 + 章节表
   运行：node server/init-db.js */

import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { courseContent } from './content/index.js'
import { courses } from './content/courses-meta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data', 'buddhist.db')
const db = new DatabaseSync(dbPath)

/* 课程元数据已提取到 content/courses-meta.js，供数据库与静态导出共用 */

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
