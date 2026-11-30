/* 导出静态数据快照：把讲义源数据写成 public/data/catalog.json
   供 Vercel 等纯静态托管使用（无需 Node 运行时 / SQLite）
   运行：node server/export-static.js */

import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { courseContent } from './content/index.js'
import { courses } from './content/courses-meta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'data')
const outFile = path.join(outDir, 'catalog.json')

// 章节 ID 规则与 init-db.js 保持一致：按课程顺序从 1 自增
let chapterId = 0
const chapters = []
for (const c of courseContent) {
  c.chapters.forEach((ch, i) => {
    const raw = String(ch.title).replace(/^\d+\s+/, '')
    const title = /^第[一二三四五六七八九十百\d]+课/.test(raw) ? raw : `第${i + 1}课 · ${raw}`
    chapters.push({
      id: ++chapterId,
      course_id: c.id,
      chapter_no: i + 1,
      title,
      duration: ch.duration || '',
      points: ch.points || [],
      content: ch.text ?? ch.content ?? '',
      chars: (ch.text ?? ch.content ?? '').length,
    })
  })
}

const courseRows = courses.map((c, i) => ({
  id: c.id,
  title: c.title,
  path: c.path,
  type: c.type,
  lessons: c.lessons,
  duration: c.duration,
  teacher: c.teacher,
  level: c.level,
  glyph: c.glyph,
  color: c.color,
  glyph_color: c.glyphColor,
  description: c.description,
  sort_order: i,
}))

const catalog = {
  version: 1,
  courses: courseRows,
  chapters,
}

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, JSON.stringify(catalog), 'utf8')

const chars = chapters.reduce((n, ch) => n + ch.chars, 0)
const size = (Buffer.byteLength(JSON.stringify(catalog)) / 1024).toFixed(0)
console.log(`静态数据已导出：${outFile}`)
console.log(`课程 ${courseRows.length} 门，章节 ${chapters.length} 章，正文 ${chars} 字，文件 ${size} KB`)
