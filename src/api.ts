/* 课程 API 客户端 —— 数据来自 SQLite 服务端 */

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

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`/api${path}`)
  if (!res.ok) throw new Error(`API 请求失败：${res.status}`)
  return res.json() as Promise<T>
}
