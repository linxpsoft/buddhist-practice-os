import { useRef, useState } from 'react'
import {
  Search, ArrowLeft, ExternalLink, Maximize2, FileText, Layers, BookOpen,
  ShieldCheck, Library, ChevronRight,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { PageHeader, StatCard, Toast } from '../components/common'
import { useToast } from '../store'
import {
  researchReports, researchCategories, findReport, type ResearchReport,
} from '../data/research'

const reportUrl = (file: string) => `reports/${file}`

export function ResearchPage({ onNavigate }: { onNavigate: Navigate }) {
  const { msg, toast } = useToast()
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [category, setCategory] = useState('全部')
  const [query, setQuery] = useState('')
  const [reading, setReading] = useState<ResearchReport | null>(() =>
    findReport(new URLSearchParams(window.location.search).get('report')) ?? null)

  const totalChapters = researchReports.reduce((s, r) => s + r.chapters, 0)

  const openReport = (r: ResearchReport) => {
    setReading(r)
    const url = new URL(window.location.href)
    url.searchParams.set('page', 'research')
    url.searchParams.set('report', r.id)
    window.history.replaceState({}, '', url)
    window.scrollTo({ top: 0 })
  }

  const closeReport = () => {
    setReading(null)
    const url = new URL(window.location.href)
    url.searchParams.delete('report')
    window.history.replaceState({}, '', url)
  }

  const fullscreen = () => {
    const el = frameRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen()
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => toast('当前浏览器不支持全屏阅读'))
    else toast('当前浏览器不支持全屏阅读')
  }

  const tabs = ['全部', ...researchCategories]
  const list = researchReports.filter(r =>
    (category === '全部' || r.category === category) &&
    (r.title + r.subtitle + r.abstract + r.tradition + r.sanskrit)
      .toLowerCase().includes(query.trim().toLowerCase()))

  /* ---------------- 阅读视图 ---------------- */
  if (reading) {
    return (
      <>
        <PageHeader
          kicker={`深度研究 · ${reading.tradition}`}
          title={reading.title}
          desc={reading.subtitle}
          actions={
            <>
              <button className="btn btn-sm" onClick={closeReport}><ArrowLeft size={14} /> 返回报告库</button>
              <button className="btn btn-sm" onClick={() => window.open(reportUrl(reading.file), '_blank')}>
                <ExternalLink size={14} /> 新窗口打开
              </button>
              <button className="btn btn-primary btn-sm" onClick={fullscreen}><Maximize2 size={14} /> 全屏阅读</button>
            </>
          }
        />
        <div className="research-notice">
          <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            本报告为教义、历史与文献层面的学术整理，<strong>不构成实修指导</strong>。
            涉及密乘高阶内容须依具德上师灌顶传承与亲自指导，平台不提供任何自行修习程序；
            亦不借由课程或人工智能判定成就、印证证果或承诺特定结果。
          </span>
        </div>
        <iframe
          ref={frameRef}
          className="research-frame"
          src={reportUrl(reading.file)}
          title={reading.title}
        />
        <Toast msg={msg} />
      </>
    )
  }

  /* ---------------- 索引视图 ---------------- */
  return (
    <>
      <PageHeader
        kicker="深度研究 · 专题报告库"
        title="深度研究报告"
        desc="围绕显宗、禅宗、心密与藏传密乘的十二份专题研究，逐章梳理见、修、行、果的义理结构、传承脉络与文献依据。报告以独立文档呈现，可内嵌阅读或全屏细读。"
        actions={<button className="btn btn-sm" onClick={() => onNavigate('library')}>
          <Library size={14} /> 经典图书馆 <ChevronRight size={13} />
        </button>}
      />

      <div className="grid g3" style={{ marginBottom: 18 }}>
        <StatCard icon={FileText} value={researchReports.length} label="专题研究报告" tone="gold" />
        <StatCard icon={Layers} value={researchCategories.length} label="研究专题分类" tone="jade" />
        <StatCard icon={BookOpen} value={totalChapters} label="章节条目" tone="gold" />
      </div>

      <div className="tabs">
        {tabs.map(t => <button key={t} className={`tab ${category === t ? 'active' : ''}`} onClick={() => setCategory(t)}>{t}</button>)}
      </div>

      <div className="research-toolbar">
        <div className="topbar-search" style={{ width: 280, background: 'var(--surface)' }}>
          <Search size={15} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索报告标题、主题或传承" />
        </div>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>
          共 {list.length} 份报告 · 点击卡片进入阅读
        </span>
      </div>

      <div className="grid g3">
        {list.map(r => (
          <div className="card research-card" key={r.id} onClick={() => openReport(r)}>
            <div className="research-cover" style={{ background: r.color }}>
              <span className="research-glyph" style={{ color: r.ink }}>{r.glyph}</span>
              <span className="tag tag-outline" style={{ background: 'rgba(255,255,255,.65)', borderColor: 'transparent', color: r.ink }}>
                {r.category}
              </span>
            </div>
            <div className="research-body">
              <div className="research-title">{r.title}</div>
              <div className="research-sub">{r.subtitle}</div>
              <div className="research-sanskrit">{r.sanskrit}</div>
              <div className="research-abstract">{r.abstract}</div>
              <div className="research-foot">
                <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                  {r.tradition} · {r.chapters} 章
                </span>
                <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); openReport(r) }}>
                  <BookOpen size={13} /> 研读
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <div className="empty">没有找到匹配的深度研究报告</div>}

      <div className="research-notice" style={{ marginTop: 20 }}>
        <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          专题报告用于教义研究与文化学习。涉及金刚乘、密续及中有等高阶主题时，
          请依止具德上师与相应传承，勿据文献自行修习。
        </span>
      </div>
      <Toast msg={msg} />
    </>
  )
}
