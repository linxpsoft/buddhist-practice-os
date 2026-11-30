import { useEffect, useState } from 'react'
import {
  ArrowLeft, ChevronLeft, ChevronRight, Check, BookOpen, Clock,
  GraduationCap, Database, AlertCircle, Type, ListChecks, CircleDot,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { apiGet, type CourseDetail as Detail, type ApiChapter } from '../api'
import { KEYS, useLocalStorage, useToast } from '../store'
import { PageHeader, Card, Progress, Toast, SectionTitle } from '../components/common'

export function CourseDetailPage({ onNavigate }: { onNavigate: Navigate }) {
  const [savedCourse] = useLocalStorage(KEYS.currentCourse, 'c1')
  const courseId = new URLSearchParams(window.location.search).get('course') || savedCourse
  const [detail, setDetail] = useState<Detail | null>(null)
  const [chapter, setChapter] = useState<ApiChapter | null>(null)
  const [error, setError] = useState('')
  const [fontSize, setFontSize] = useState(17)
  const [done, setDone] = useLocalStorage<string[]>(`bpo:course-progress:${courseId}`, [])
  const { msg, toast } = useToast()

  useEffect(() => {
    let alive = true
    apiGet<Detail>(`/courses/${courseId}`)
      .then(d => { if (alive) { setDetail(d); setError('') } })
      .catch(e => { if (alive) setError(e.message) })
    return () => { alive = false }
  }, [courseId])

  const openChapter = (id: number) => {
    apiGet<{ chapter: ApiChapter }>(`/chapters/${id}`)
      .then(r => setChapter(r.chapter))
      .catch(e => setError(e.message))
  }

  useEffect(() => {
    if (detail?.chapters.length) openChapter(detail.chapters[0].id)
  }, [detail])

  if (error) {
    return (
      <>
        <PageHeader kicker="课程学习" title="无法加载课程内容" desc={error} />
        <Card bodyClass="card-pad">
          <div className="disclaimer"><AlertCircle size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
            <span>课程数据来自 SQLite 服务。请确认 API 服务已启动（默认端口 3001），然后刷新页面。</span></div>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate('courses')}><ArrowLeft size={15} /> 返回课程列表</button>
        </Card>
      </>
    )
  }

  if (!detail || !chapter) {
    return <div className="empty" style={{ paddingTop: 100 }}>正在从数据库读取课程内容…</div>
  }

  const { course, chapters } = detail
  const idx = chapters.findIndex(c => c.id === chapter.id)
  const isDone = done.includes(String(chapter.id))
  const percent = chapters.length ? Math.round(done.length / chapters.length * 100) : 0

  const toggleDone = () => {
    setDone(prev => prev.includes(String(chapter.id)) ? prev.filter(x => x !== String(chapter.id)) : [...prev, String(chapter.id)])
    toast(isDone ? '已取消完成标记' : '本章已完成，继续精进')
  }
  const goto = (i: number) => {
    if (i < 0 || i >= chapters.length) return
    openChapter(chapters[i].id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader kicker={`${course.path} · ${course.level}`} title={course.title}
        desc={course.description}
        actions={<>
          <button className="btn" onClick={() => onNavigate('courses')}><ArrowLeft size={14} /> 返回课程列表</button>
          <button className="btn btn-primary" onClick={() => onNavigate('daily')}><ListChecks size={14} /> 记录今日功课</button>
        </>} />

      <Card bodyClass="card-pad" className="" >
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 52, height: 52, borderRadius: 12, background: course.color, color: course.glyph_color, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 25 }}>{course.glyph}</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="tag tag-jade">{course.type}</span><span className="tag tag-gold">{course.level}</span>
              <span className="tag"><GraduationCap size={11} style={{ verticalAlign: -2 }} /> {course.teacher}</span>
              <span className="tag"><Database size={11} style={{ verticalAlign: -2 }} /> SQLite</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{chapters.length} 章可读内容 · 已完成 {done.length} 章 · {percent}%</div>
          </div>
          <div style={{ width: 180 }}><Progress value={percent} /></div>
        </div>
      </Card>

      <div className="grid g-side-left" style={{ marginTop: 18 }}>
        <Card title={<><BookOpen size={15} /> 章节目录</>} bodyClass="">
          <div style={{ maxHeight: 620, overflowY: 'auto', padding: '8px' }}>
            {chapters.map((c, i) => {
              const active = c.id === chapter.id
              const complete = done.includes(String(c.id))
              return (
                <button key={c.id} className={`toc-item ${active ? 'active' : ''}`}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left', border: 'none', background: active ? undefined : 'transparent' }}
                  onClick={() => goto(i)}>
                  <span style={{ width: 18, height: 18, borderRadius: 5, flex: '0 0 18px', display: 'grid', placeItems: 'center',
                    background: complete ? 'var(--jade)' : 'var(--bg-deep)', color: complete ? '#fff' : 'var(--ink-3)', fontSize: 10 }}>
                    {complete ? <Check size={11} strokeWidth={3} /> : i + 1}
                  </span>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title.replace(/^第.{1,3}课 · /, '')}</span>
                </button>
              )
            })}
          </div>
        </Card>

        <Card bodyClass="card-pad" extra={
          <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button className="icon-btn" onClick={() => setFontSize(v => Math.max(14, v - 1))}><Type size={14} /></button>
            <span style={{ fontSize: 11 }}>{fontSize}px</span>
            <button className="icon-btn" onClick={() => setFontSize(v => Math.min(24, v + 1))}><Type size={18} /></button>
          </span>
        }>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, margin: 0 }}>{chapter.title}</h2>
            <span className="tag tag-gold"><Clock size={12} style={{ verticalAlign: -2 }} /> {chapter.duration || '约 20 分钟'}</span>
          </div>

          <SectionTitle>本课要点</SectionTitle>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(chapter.points || []).map((p, i) => <span className="tag tag-jade" key={i} style={{ fontSize: 12, padding: '6px 12px' }}>{i + 1}. {p}</span>)}
          </div>

          <SectionTitle>正文</SectionTitle>
          <div className="scripture-text" style={{ fontSize, lineHeight: 2.05 }}>
            {(chapter.content || '').split('\n\n').filter(Boolean).map((para, i) => <p className="verse" key={i}>{para}</p>)}
          </div>

          <div className="divider" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => goto(idx - 1)} disabled={idx <= 0}><ChevronLeft size={15} /> 上一章</button>
            <button className={`btn ${isDone ? 'btn-gold' : 'btn-primary'}`} onClick={toggleDone}>
              <Check size={15} /> {isDone ? '已完成本章' : '标记为已完成'}
            </button>
            <button className="btn" onClick={() => goto(idx + 1)} disabled={idx >= chapters.length - 1}>下一章 <ChevronRight size={15} /></button>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CircleDot size={13} /> 第 {idx + 1} / {chapters.length} 章
            </div>
          </div>
        </Card>
      </div>

      <div className="disclaimer" style={{ marginTop: 18 }}>
        <Database size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>课程内容存储于本地 SQLite 数据库（server/data/buddhist.db），共 {detail.chapters.length} 章。阅读进度保存在浏览器中。AI 不替代法师、禅师或上师的宗教指导。</span>
      </div>
      <Toast msg={msg} />
    </>
  )
}
