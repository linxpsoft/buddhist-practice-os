/* 课程 API 客户端
   生产环境（Vercel 等静态托管）：从 public/data/catalog.json 快照本地查询
   本地开发：优先尝试真实 SQLite API（/api），不可用时自动回退到静态快照
   对外接口签名保持不变，页面代码无需改动 */

export interface ApiCourse {
  id: string
  title: string
  path: string
  type: string
  lessons: number
  duration: string
  teacher: string
  level: string
  glyph: string
  color: string
  glyph_color: string
  description: string
  sort_order: number
}

export interface ApiChapter {
  id: number
  course_id: string
  chapter_no: number
  title: string
  duration: string
  points: string[]
  content?: string
  chars?: number
  course_title?: string
}

export interface CourseDetail { course: ApiCourse; chapters: ApiChapter[] }
export interface ChapterDetail { chapter: ApiChapter }
export interface ApiStats { courses: number; chapters: number; chars: number; byPath: { path: string; n: number }[] }

interface Catalog {
  version: number
  courses: ApiCourse[]
  chapters: ApiChapter[]
}

let catalogPromise: Promise<Catalog> | null = null
function getCatalog(): Promise<Catalog> {
  if (!catalogPromise) {
    catalogPromise = fetch(`${import.meta.env.BASE_URL}data/catalog.json`)
      .then(r => { if (!r.ok) throw new Error(`静态数据加载失败：${r.status}`); return r.json() as Promise<Catalog> })
      .catch(e => { catalogPromise = null; throw e })
  }
  return catalogPromise
}

/* 在静态快照上实现与 server/api.js 相同的查询语义 */
async function fromCatalog<T>(path: string): Promise<T> {
  const cat = await getCatalog()
  const [pathname, query = ''] = path.split('?')
  const params = new URLSearchParams(query)
  const courseTitle = (id: string) => cat.courses.find(c => c.id === id)?.title || ''

  // 课程列表：?path=菩萨道&q=心经
  if (pathname === '/courses') {
    const pathQ = params.get('path')
    const q = params.get('q')
    let rows = cat.courses.slice().sort((a, b) => a.sort_order - b.sort_order)
    if (pathQ && pathQ !== '全部') rows = rows.filter(c => c.path === pathQ)
    if (q) rows = rows.filter(c => [c.title, c.description, c.teacher].some(v => (v || '').includes(q!)))
    return { total: rows.length, courses: rows } as T
  }

  // 课程详情 + 章节目录（不含正文）
  const courseMatch = pathname.match(/^\/courses\/([^/]+)$/)
  if (courseMatch) {
    const id = decodeURIComponent(courseMatch[1])
    const course = cat.courses.find(c => c.id === id)
    if (!course) throw new Error('课程不存在')
    const chapters = cat.chapters.filter(ch => ch.course_id === id).map(({ content, ...rest }) => ({ ...rest, chars: (content || '').length }))
    return { course, chapters } as T
  }

  // 单章正文：/chapters/:id
  const chapterMatch = pathname.match(/^\/chapters\/(\d+)$/)
  if (chapterMatch) {
    const id = Number(chapterMatch[1])
    const ch = cat.chapters.find(c => c.id === id)
    if (!ch) throw new Error('章节不存在')
    return { chapter: { ...ch, course_title: courseTitle(ch.course_id) } } as T
  }

  // 按课程与序号取章节：/chapters?course=c1&no=2
  if (pathname === '/chapters') {
    const course = params.get('course')
    const no = Number(params.get('no'))
    const ch = cat.chapters.find(c => c.course_id === course && c.chapter_no === no)
    if (!ch) throw new Error('章节不存在')
    return { chapter: { ...ch, course_title: courseTitle(ch.course_id) } } as T
  }

  // 统计
  if (pathname === '/stats') {
    const counts: Record<string, number> = {}
    cat.courses.forEach(c => { counts[c.path] = (counts[c.path] || 0) + 1 })
    return {
      courses: cat.courses.length,
      chapters: cat.chapters.length,
      chars: cat.chapters.reduce((n, ch) => n + (ch.chars || 0), 0),
      byPath: Object.entries(counts).map(([path, n]) => ({ path, n })).sort((a, b) => b.n - a.n),
    } as T
  }

  // 全文检索章节内容
  if (pathname === '/search') {
    const q = (params.get('q') || '').trim()
    if (!q) return { total: 0, results: [] } as T
    const results = cat.chapters.filter(ch => (ch.content || '').includes(q) || (ch.title || '').includes(q)).slice(0, 50)
      .map(ch => ({
        id: ch.id, course_id: ch.course_id, chapter_no: ch.chapter_no, title: ch.title,
        course_title: courseTitle(ch.course_id), excerpt: (ch.content || '').slice(0, 120),
      }))
    return { total: results.length, results } as T
  }

  throw new Error(`接口不存在：${pathname}`)
}

export async function apiGet<T>(path: string): Promise<T> {
  // 静态部署环境：BASE_URL 下无 /api 服务，直接用快照
  // 本地开发：先探测真实 API（短超时），失败则回退快照
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 1500)
    let res: Response
    try {
      res = await fetch(`/api${path}`, { signal: ctrl.signal })
    } finally {
      clearTimeout(timer)
    }
    if (!res.ok) throw new Error(`API 请求失败：${res.status}`)
    return await res.json() as T
  } catch {
    return fromCatalog<T>(path)
  }
}
