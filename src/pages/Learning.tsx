import { useEffect, useState } from 'react'
import {
  Search, Heart, Play, Clock, BookOpen, ChevronRight,
  FileText, Type, Plus, Trash2, Info, Network, Database, AlertCircle,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { courses, scriptureCategories, scriptures, graphNodes, graphLinks } from '../data/content'
import { apiGet, type ApiCourse } from '../api'
import { KEYS, useLocalStorage, useToast, todayStr } from '../store'
import { PageHeader, SectionTitle, Card, Toast } from '../components/common'

/* ---------------- 佛法课程 ---------------- */
const fallbackCourses: ApiCourse[] = courses.map(c => ({
  id: c.id, title: c.title, path: c.path, type: c.type, lessons: c.lessons,
  duration: c.duration, teacher: c.teacher, level: c.level, glyph: c.glyph,
  color: c.color, glyph_color: c.glyphColor, description: '', sort_order: 0,
}))

export function CoursesPage({ onNavigate }: { onNavigate: Navigate }) {
  const [tab, setTab] = useState('全部')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useLocalStorage<string[]>(KEYS.favorites, [])
  const [, setCurrent] = useLocalStorage(KEYS.currentCourse, 'c1')
  const [apiCourses, setApiCourses] = useState<ApiCourse[] | null>(null)
  const [apiError, setApiError] = useState('')
  const { msg, toast } = useToast()

  useEffect(() => {
    let alive = true
    apiGet<{ courses: ApiCourse[] }>('/courses')
      .then(r => { if (alive) setApiCourses(r.courses) })
      .catch(e => { if (alive) setApiError(e.message) })
    return () => { alive = false }
  }, [])

  const tabs = ['全部', '阿罗汉道', '菩萨道', '金刚乘', '天台宗', '净土宗', '法相宗', '禅宗', '华严宗', '心密', '中阴成就']
  const source = apiCourses ?? fallbackCourses
  const list = source.filter(c => (tab === '全部' || c.path === tab) &&
    (c.title.includes(query.trim()) || c.description.includes(query.trim())))

  const toggleFav = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    toast(favorites.includes(id) ? '已取消收藏' : '已加入我的课程')
  }
  const openCourse = (id: string, title: string) => {
    setCurrent(id)
    const url = new URL(window.location.href)
    url.searchParams.set('page', 'course-detail')
    url.searchParams.set('course', id)
    window.history.replaceState({}, '', url)
    toast(`正在打开：${title}`)
    onNavigate('course-detail')
  }

  return (
    <>
      <PageHeader kicker="佛法学院" title="佛法课程"
        desc="三乘主线、汉传诸宗、心密与中阴成就的系统课程，每门课均含完整章节正文。课程数据存储于 SQLite 数据库，可逐章学习并记录进度。"
        actions={<button className="btn btn-primary" onClick={() => onNavigate('routes')}>查看修行路线 <ChevronRight size={15} /></button>} />

      {apiError && <div className="disclaimer" style={{ marginBottom: 16 }}>
        <AlertCircle size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
        <span>API 服务未连接（{apiError}），当前显示本地课程目录。启动 API 服务后可阅读完整章节内容。</span>
      </div>}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <span className="tag tag-jade"><Database size={12} style={{ verticalAlign: -2 }} /> {apiCourses ? 'SQLite 数据库已连接' : '本地课程目录'}</span>
        <span className="tag">共 {source.length} 门课程 · 72 章内容</span>
      </div>

      <div className="tabs">
        {tabs.map(t => <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18, alignItems: 'center' }}>
        <div className="topbar-search" style={{ width: 260, background: 'var(--surface)' }}>
          <Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索课程名称或简介" />
        </div>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>筛选出 {list.length} 门课程 · 已收藏 {favorites.length} 门</span>
      </div>

      <div className="grid g3">
        {list.map(c => (
          <div className="card course-card" key={c.id}>
            <div className="course-cover" style={{ background: c.color, color: c.glyph_color, cursor: 'pointer' }} onClick={() => openCourse(c.id, c.title)}>
              <span className="cover-glyph">{c.glyph}</span>
              <button className="icon-btn" style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,.7)', border: 'none' }}
                onClick={(e) => { e.stopPropagation(); toggleFav(c.id) }} aria-label="收藏">
                <Heart size={16} fill={favorites.includes(c.id) ? c.glyph_color : 'none'} color={c.glyph_color} />
              </button>
            </div>
            <div className="course-body">
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <span className="tag tag-outline">{c.path}</span><span className="tag tag-jade">{c.level}</span>
                <span className="tag">{c.type}</span>
              </div>
              <h3 className="course-title" style={{ cursor: 'pointer' }} onClick={() => openCourse(c.id, c.title)}>{c.title}</h3>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.6 }}>{c.description || `授课：${c.teacher}`}</div>
              <div className="course-meta">
                <span><BookOpen size={12} style={{ verticalAlign: -2 }} /> {c.lessons} 课</span>
                <span><Clock size={12} style={{ verticalAlign: -2 }} /> {c.duration}</span>
              </div>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 14, width: '100%' }} onClick={() => openCourse(c.id, c.title)}>
                <Play size={13} /> 开始学习
              </button>
            </div>
          </div>
        ))}
      </div>
      {list.length === 0 && <div className="card empty">没有找到匹配的课程</div>}
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 经典图书馆 ---------------- */
export function LibraryPage({ onNavigate }: { onNavigate: Navigate }) {
  const [cat, setCat] = useState('全部')
  const [query, setQuery] = useState('')
  const [, setSelected] = useLocalStorage(KEYS.selectedScripture, 's1')
  const list = scriptures.filter(s => (cat === '全部' || s.category === cat) && (s.name.includes(query.trim()) || s.desc.includes(query.trim())))

  const open = (id: string) => { setSelected(id); onNavigate('reader') }

  return (
    <>
      <PageHeader kicker="佛教经典数字图书馆" title="经典图书馆"
        desc="经、律、论三藏与三乘主线、汉传诸宗、心密及中阴相关典籍。数据库应记录原文版本、译者、年代、出处、宗派解释和版权授权。" />

      <SectionTitle>经典分类</SectionTitle>
      <div className="grid g4">
        {scriptureCategories.map(c => (
          <button key={c.name} className="card card-pad" onClick={() => setCat(cat === c.name ? '全部' : c.name)}
            style={{ textAlign: 'left', borderColor: cat === c.name ? 'var(--gold)' : undefined, transition: '.18s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: c.color, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 16 }}>{c.name[0]}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 13 }}>{c.name}</div>
              <span className="tag" style={{ marginLeft: 'auto' }}>{c.count} 部</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{c.desc}</div>
          </button>
        ))}
      </div>

      <SectionTitle>经典书目 <span className="tag" style={{ marginLeft: 8 }}>{list.length} 部</span></SectionTitle>
      <div style={{ maxWidth: 320, marginBottom: 14 }} className="topbar-search">
        <Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索经典名称或简介" />
      </div>
      <Card bodyClass="">
        {list.map(s => (
          <div className="scripture-item" key={s.id} onClick={() => open(s.id)}>
            <div className="scripture-cover" style={{ background: s.cover }}>{s.glyph}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="scripture-name">{s.name}</div>
              <div className="scripture-info">{s.dynasty} · {s.translator} · {s.chapters} 品/卷</div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 5 }}>{s.desc}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="tag tag-outline">{s.category}</span>
              <button className="btn btn-sm btn-gold" onClick={e => { e.stopPropagation(); open(s.id) }}>阅读 <ChevronRight size={12} /></button>
            </div>
          </div>
        ))}
        {list.length === 0 && <div className="empty">没有找到匹配的经典</div>}
      </Card>
    </>
  )
}

/* ---------------- 经典阅读器 ---------------- */
const notesByCategory: Record<string, string[]> = {
  '阿含部': ['四圣谛与八正道是阿含经典的根本框架。', '阅读时注意经文的对机语境，避免脱离上下文作字面解。'],
  '巴利三藏': ['巴利语系与汉译系统各有传承，宜对照阅读。', '《清净道论》以戒定慧与七清净组织修行次第。'],
  '般若部': ['「色不异空，空不异色」—— 现象与空性不相离。', '般若重在破除执着，并非否定现象缘起的作用。'],
  '法华部': ['《法华经》以开权显实、会三归一为中心。', '迹门与本门的判释，是天台宗理解法华的关键。'],
  '华严部': ['华严以法界缘起、事事无碍为宗。', '「一即一切」须在缘起框架中理解，不是概念游戏。'],
  '净土部': ['信、愿、行是净土法门的三资粮。', '不同净土经典对往生条件有不同侧重，宜尊重原典语境。'],
  '天台典籍': ['天台以三谛圆融与一念三千立宗。', '止观双修是天台教义在身心上的落实处。'],
  '禅宗典籍': ['公案须结合机锋语境，不宜直接作字面解。', '禅宗不立文字，但并不否定经典的研读价值。'],
  '唯识论典': ['五位百法是理解心相的入门框架。', '三性三无性是唯识中道思想的核心。'],
  '中观论典': ['中观以缘起即空破除自性执。', '「八不」中道是破除戏论的方法，不是另一套主张。'],
  '密教典籍': ['密教典籍涉及授权与传承，宜依具德上师指导阅读。', '平台不提供任何具体仪轨的自行操作指导。'],
  '藏传论典': ['道次第以依止善知识为修道根本。', '菩提心与空性见，如鸟之双翼，缺一不可。'],
}

export function ReaderPage({ onNavigate }: { onNavigate: Navigate }) {
  const [selectedId] = useLocalStorage(KEYS.selectedScripture, 's1')
  const [notes, setNotes] = useLocalStorage<{ id: string; date: string; text: string }[]>(KEYS.notes, [])
  const [noteText, setNoteText] = useState('')
  const [fontSize, setFontSize] = useState(16)
  const { msg, toast } = useToast()
  const scripture = scriptures.find(s => s.id === selectedId) ?? scriptures[0]
  const [active, setActive] = useState(0)

  const scrollTo = (i: number) => {
    setActive(i)
    document.getElementById(`verse-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  const addNote = () => {
    if (!noteText.trim()) return
    setNotes(prev => [{ id: String(Date.now()), date: todayStr(), text: noteText.trim() }, ...prev])
    setNoteText(''); toast('笔记已保存到本地')
  }

  return (
    <>
      <PageHeader kicker="经典阅读器" title={scripture.name}
        desc={`${scripture.dynasty} · ${scripture.translator} · ${scripture.category}　|　${scripture.desc}`}
        actions={<button className="btn" onClick={() => onNavigate('ai-scripture')}>用 AI 辅助理解 <ChevronRight size={14} /></button>} />

      <div className="reader-grid">
        <Card title={<><FileText size={15} /> 目录</>} bodyClass="" >
          <div style={{ padding: '10px 8px', maxHeight: 520, overflowY: 'auto' }}>
            {scripture.text.map((t, i) => (
              <div key={i} className={`toc-item ${active === i ? 'active' : ''}`} onClick={() => scrollTo(i)}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {i + 1}. {t.slice(0, 12)}…
              </div>
            ))}
          </div>
        </Card>

        <Card bodyClass="card-pad" extra={<span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button className="icon-btn" onClick={() => setFontSize(v => Math.max(14, v - 1))} aria-label="缩小"><Type size={14} /></button>
          <span style={{ fontSize: 11 }}>{fontSize}px</span>
          <button className="icon-btn" onClick={() => setFontSize(v => Math.min(22, v + 1))} aria-label="放大"><Type size={18} /></button>
        </span>}>
          <div className="scripture-text" style={{ fontSize }}>
            {scripture.text.map((t, i) => (
              <p className="verse" id={`verse-${i}`} key={i}
                style={{ background: active === i ? 'var(--gold-bg)' : 'transparent', borderRadius: 8, padding: '4px 8px', transition: 'background .25s' }}>
                {t}
              </p>
            ))}
          </div>
          <div className="disclaimer" style={{ marginTop: 22 }}>
            <Info size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
            <span>数据库应记录原文版本、译者、年代、出处、宗派解释和版权授权。AI 辅助理解时不将不同版本与不同宗派观点混为一谈。</span>
          </div>
        </Card>

        <div className="grid" style={{ gap: 16 }}>
          <Card title="经文注释" bodyClass="card-pad">
            {(notesByCategory[scripture.category] ?? ['阅读时建议先了解译本背景，再对照不同宗派的解释。']).map(note =>
              <div className="note-card" key={note}>{note}</div>
            )}
            <div className="note-card">本馆收录 {scriptures.length} 部典籍节选，完整原文请参照权威版本。</div>
          </Card>
          <Card title="我的笔记" bodyClass="card-pad">
            <textarea className="textarea" value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="记录阅读心得…" />
            <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 8 }} onClick={addNote}><Plus size={13} /> 添加笔记</button>
            <div style={{ marginTop: 14, maxHeight: 220, overflowY: 'auto' }}>
              {notes.length === 0 && <div style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'center', padding: 12 }}>暂无笔记</div>}
              {notes.map(n => (
                <div key={n.id} style={{ padding: '9px 0', borderBottom: '1px solid var(--line)', fontSize: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-3)', fontSize: 10 }}>
                    <span>{n.date}</span>
                    <button style={{ border: 'none', background: 'none', color: 'var(--ink-3)' }} onClick={() => setNotes(prev => prev.filter(x => x.id !== n.id))}><Trash2 size={12} /></button>
                  </div>
                  <div style={{ marginTop: 4, lineHeight: 1.7 }}>{n.text}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 佛学知识图谱 ---------------- */
export function GraphPage({ onNavigate }: { onNavigate: Navigate }) {
  const [active, setActive] = useState<string | null>(null)
  const node = graphNodes.find(n => n.id === active)
  const related = active ? graphLinks.filter(l => l.includes(active)).map(l => l[0] === active ? l[1] : l[0]) : []
  const descMap: Record<string, string> = {
    buddha: '佛教的创始者，觉悟者。', dharma: '佛法，佛陀所说教法，三藏所摄。',
    four: '苦集灭道四圣谛，声闻乘根本教义。', eight: '正见等八支，通向苦灭之道。',
    six: '布施、持戒、忍辱、精进、禅定、般若。', zen: '直指人心、见性成佛的汉传宗派。',
    vajra: '依传承与灌顶次第修持的密乘传统。', precept: '戒学，行为与自律的训练。',
    samadhi: '定学，专注与正念的训练。', wisdom: '慧学，经典学习与观照。',
    sutra: '经藏，佛陀及其弟子所说经文。', vinaya: '律藏，戒律与僧团规范。',
    abhidhamma: '论藏，对法义的系统论述。',
    tiantai: '天台宗，依《法华经》建立三谛圆融与一念三千，以止观双修为行。',
    pureland: '净土宗，以信、愿、行为资粮，依阿弥陀佛本愿求生极乐。',
    faxiang: '法相宗，以五位百法、八识与三性阐明万法唯识。',
    huayan: '华严宗，以法界缘起、四法界与十玄门显示事事无碍。',
    madhyamaka: '中观学派，龙树菩萨所立，以缘起即空破除自性执。',
    xinmi: '心密（心中心法），近代印心宗法门，以禅为体、以密为用、以净土为归。',
    bardo: '中阴成就，依中有教义修持，重临终正念与中有观照，属密乘高阶内容。',
  }

  return (
    <>
      <PageHeader kicker="佛学知识图谱" title="经 · 律 · 论 · 宗派 · 教义"
        desc="将经、律、论、宗派、祖师、教义连接起来，辅助理解不同传统之间的关系。点击节点查看关联。"
        actions={<button className="btn" onClick={() => onNavigate('library')}>进入经典图书馆 <ChevronRight size={14} /></button>} />

      <div className="grid g-side">
        <div className="graph-wrap">
          <svg viewBox="0 0 680 760" style={{ width: '100%', height: 'auto' }}>
            {graphLinks.map(([a, b], i) => {
              const n1 = graphNodes.find(n => n.id === a)!, n2 = graphNodes.find(n => n.id === b)!
              const on = active === a || active === b
              return <line key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                stroke={on ? '#b2873b' : '#cfc7b4'} strokeWidth={on ? 2.2 : 1.2} opacity={on ? .9 : .55} />
            })}
            {graphNodes.map(n => (
              <g key={n.id} className="graph-node" onClick={() => setActive(n.id)}>
                <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} opacity={active === n.id ? 1 : .86}
                  stroke={active === n.id ? '#f5eedd' : 'none'} strokeWidth={active === n.id ? 4 : 0} />
                <text x={n.x} y={n.y + n.r + 18} textAnchor="middle" className="graph-label">{n.label}</text>
                <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize={n.r > 24 ? 16 : 13} fontFamily="var(--font-serif)">{n.label}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title={<><Network size={15} /> 节点详情</>} bodyClass="card-pad">
            {node ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: node.color, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 18 }}>{node.label[0]}</div>
                  <div><div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600 }}>{node.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{related.length} 个关联节点</div></div>
                </div>
                <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.8 }}>{descMap[node.id] ?? '佛学知识体系中的概念节点。'}</p>
                <div style={{ marginTop: 12 }}>{related.map(r => {
                  const n = graphNodes.find(x => x.id === r)
                  return n ? <span className="tag tag-outline" key={r} style={{ marginRight: 5, marginBottom: 5 }}>{n.label}</span> : null
                })}</div>
              </>
            ) : <div className="empty" style={{ padding: 24 }}>点击图中的节点查看详情</div>}
          </Card>
          <Card title="图例" bodyClass="card-pad">
            <div style={{ maxHeight: 220, overflowY: 'auto' }}>
              {graphNodes.map(n => (
                <div key={n.id} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '5px 0', fontSize: 12 }}>
                  <span style={{ width: 11, height: 11, borderRadius: '50%', background: n.color }} />{n.label}
                </div>
              ))}
            </div>
          </Card>
          <div className="disclaimer"><Info size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>图谱用于教学导航，不代表各宗派教义完全等同。</span></div>
        </div>
      </div>
    </>
  )
}
