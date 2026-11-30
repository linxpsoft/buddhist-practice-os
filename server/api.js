/* 佛门修行工作台 · 课程 REST API
   基于 Node 原生 http + node:sqlite，无额外依赖
   启动：node --no-warnings server/api.js */

import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data', 'buddhist.db')
const db = new DatabaseSync(dbPath)
const PORT = process.env.PORT || 3001

const json = (res, code, data) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

const parsePoints = (row) => row ? { ...row, points: JSON.parse(row.points || '[]') } : null

const server = createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return }

  const url = new URL(req.url, `http://localhost:${PORT}`)
  const p = url.pathname

  try {
    // 课程列表：?path=菩萨道&q=心经
    if (p === '/api/courses' && req.method === 'GET') {
      const pathQ = url.searchParams.get('path')
      const q = url.searchParams.get('q')
      let sql = 'SELECT * FROM courses WHERE 1=1'
      const args = []
      if (pathQ && pathQ !== '全部') { sql += ' AND path = ?'; args.push(pathQ) }
      if (q) { sql += ' AND (title LIKE ? OR description LIKE ? OR teacher LIKE ?)'; args.push(`%${q}%`, `%${q}%`, `%${q}%`) }
      sql += ' ORDER BY sort_order'
      const rows = db.prepare(sql).all(...args)
      return json(res, 200, { total: rows.length, courses: rows })
    }

    // 课程详情 + 章节目录（不含正文，减小体积）
    const courseMatch = p.match(/^\/api\/courses\/([^/]+)$/)
    if (courseMatch && req.method === 'GET') {
      const id = decodeURIComponent(courseMatch[1])
      const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(id)
      if (!course) return json(res, 404, { error: '课程不存在' })
      const chapters = db.prepare(`
        SELECT id, course_id, chapter_no, title, duration, points, LENGTH(content) AS chars
        FROM chapters WHERE course_id = ? ORDER BY chapter_no
      `).all(id).map(parsePoints)
      return json(res, 200, { course, chapters })
    }

    // 单章正文：/api/chapters/:id
    const chapterMatch = p.match(/^\/api\/chapters\/(\d+)$/)
    if (chapterMatch && req.method === 'GET') {
      const chapter = db.prepare(`
        SELECT c.*, co.title AS course_title FROM chapters c
        JOIN courses co ON co.id = c.course_id WHERE c.id = ?
      `).get(Number(chapterMatch[1]))
      if (!chapter) return json(res, 404, { error: '章节不存在' })
      return json(res, 200, { chapter: parsePoints(chapter) })
    }

    // 按课程与序号取章节：/api/chapters?course=c1&no=2
    if (p === '/api/chapters' && req.method === 'GET') {
      const course = url.searchParams.get('course')
      const no = Number(url.searchParams.get('no'))
      const chapter = db.prepare(`
        SELECT c.*, co.title AS course_title FROM chapters c
        JOIN courses co ON co.id = c.course_id WHERE c.course_id = ? AND c.chapter_no = ?
      `).get(course, no)
      if (!chapter) return json(res, 404, { error: '章节不存在' })
      return json(res, 200, { chapter: parsePoints(chapter) })
    }

    // 统计
    if (p === '/api/stats' && req.method === 'GET') {
      const courses = db.prepare('SELECT COUNT(*) AS n FROM courses').get().n
      const chapters = db.prepare('SELECT COUNT(*) AS n FROM chapters').get().n
      const chars = db.prepare('SELECT SUM(LENGTH(content)) AS n FROM chapters').get().n
      const byPath = db.prepare('SELECT path, COUNT(*) AS n FROM courses GROUP BY path ORDER BY n DESC').all()
      return json(res, 200, { courses, chapters, chars, byPath })
    }

    // 全文检索章节内容
    if (p === '/api/search' && req.method === 'GET') {
      const q = url.searchParams.get('q') || ''
      if (!q.trim()) return json(res, 200, { total: 0, results: [] })
      const rows = db.prepare(`
        SELECT c.id, c.course_id, c.chapter_no, c.title, co.title AS course_title,
               SUBSTR(c.content, 1, 120) AS excerpt
        FROM chapters c JOIN courses co ON co.id = c.course_id
        WHERE c.content LIKE ? OR c.title LIKE ? LIMIT 50
      `).all(`%${q}%`, `%${q}%`)
      return json(res, 200, { total: rows.length, results: rows })
    }

    return json(res, 404, { error: '接口不存在' })
  } catch (e) {
    return json(res, 500, { error: e.message })
  }
})

server.listen(PORT, () => {
  console.log(`课程 API 已启动：http://localhost:${PORT}/api`)
  console.log('可用接口：/api/courses  /api/courses/:id  /api/chapters/:id  /api/stats  /api/search?q=')
})
