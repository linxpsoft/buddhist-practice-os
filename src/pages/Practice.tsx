import { useEffect, useRef, useState } from 'react'
import {
  Check, RotateCcw, Play, Pause, Timer, Volume2, VolumeX, Plus,
  Trash2, Search, NotebookPen, HeartHandshake, ChevronRight, Sparkles,
  Sunrise, Moon, CircleDot, Info, Clock,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { dailyPlan, mantras } from '../data/content'
import {
  KEYS, useLocalStorage, useToast, todayStr, dateKey,
  type MeditationRecord, type JournalEntry, type VowEntry, type ChantRecord,
} from '../store'
import { PageHeader, SectionTitle, Card, Ring, Progress, Toast } from '../components/common'

/* ---------------- 每日功课 ---------------- */
export function DailyPage({ onNavigate }: { onNavigate: Navigate }) {
  const [completed, setCompleted] = useLocalStorage<string[]>(KEYS.completed, ['p1', 'p2'])
  const { msg, toast } = useToast()
  const done = completed.length
  const toggle = (id: string) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }
  return (
    <>
      <PageHeader kicker="修行工作台" title="每日功课"
        desc="适合一般初学者的综合学习安排，可根据所学传统调整。勾选状态保存在本地浏览器中。"
        actions={<>
          <button className="btn" onClick={() => { setCompleted([]); toast('今日进度已重置') }}><RotateCcw size={14} /> 重置今日</button>
          <button className="btn btn-primary" onClick={() => onNavigate('meditation')}><Timer size={14} /> 开始静坐</button>
        </>} />

      <div className="grid g-side">
        <div>
          <SectionTitle>今日完成进度</SectionTitle>
          <Card bodyClass="card-pad" extra={<span style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--jade)' }}>{done}/6</span>}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Ring value={(done / 6) * 100} size={92} stroke={8} center={`${Math.round(done / 6 * 100)}%`} />
              <div style={{ flex: 1 }}>
                <Progress value={(done / 6) * 100} />
                <p style={{ fontSize: 12, color: 'var(--ink-2)', margin: '12px 0 0' }}>
                  {done === 6 ? '今日功课圆满，随喜。' : '一日一修，一念一觉。不必求多，贵在持续。'}
                </p>
              </div>
            </div>
          </Card>

          <Card title="功课清单" extra="点击圆圈标记完成" bodyClass="">
            {dailyPlan.map((p, i) => {
              const isDone = completed.includes(p.id)
              return (
                <div className={`practice-item ${isDone ? 'done' : ''}`} key={p.id}>
                  <button className={`checkbox ${isDone ? 'checked' : ''}`} onClick={() => toggle(p.id)}><Check size={13} strokeWidth={3} /></button>
                  <div className="practice-main">
                    <div className="practice-name">{i + 1}. {p.name}</div>
                    <div className="practice-desc">{p.desc}</div>
                  </div>
                  <span className="tag tag-gold">{p.metric}</span>
                  <span className="practice-time">{p.time}</span>
                </div>
              )
            })}
          </Card>
        </div>
        <div>
          <SectionTitle>六项成长指标</SectionTitle>
          <Card bodyClass="card-pad">
            {['戒', '定', '慧', '悲', '愿', '行'].map((m, i) => (
              <div key={m} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 14 }}>{m}</span>
                  <span style={{ color: 'var(--ink-3)' }}>{[72, 65, 58, 80, 76, 69][i]}%</span>
                </div>
                <Progress value={[72, 65, 58, 80, 76, 69][i]} gold={i % 2 === 0} />
              </div>
            ))}
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 14, lineHeight: 1.7 }}>
              仅用于个人学习与行为反思，不作为修行证量或果位标准。
            </div>
          </Card>
          <SectionTitle>快捷工具</SectionTitle>
          <Card bodyClass="">
            {[
              { t: '早晚课诵', p: 'morning' as const, i: <Sunrise size={16} /> },
              { t: '禅修计时器', p: 'meditation' as const, i: <Timer size={16} /> },
              { t: '念诵计数器', p: 'chant' as const, i: <CircleDot size={16} /> },
              { t: '发愿与回向', p: 'vows' as const, i: <HeartHandshake size={16} /> },
            ].map(x => (
              <button key={x.p} className="practice-item" style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }} onClick={() => onNavigate(x.p)}>
                <span style={{ color: 'var(--gold)' }}>{x.i}</span>
                <span style={{ flex: 1, fontSize: 13 }}>{x.t}</span>
                <ChevronRight size={14} color="#b0a893" />
              </button>
            ))}
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 早晚课 ---------------- */
export function MorningPage({ onNavigate }: { onNavigate: Navigate }) {
  const [tab, setTab] = useState<'早课' | '晚课'>('早课')
  const [steps, setSteps] = useLocalStorage<string[]>(KEYS.completed + ':morning', [])
  const { msg, toast } = useToast()
  const isMorning = tab === '早课'
  const items = isMorning
    ? ['礼佛三拜', '诵《般若心经》一遍', '发菩提心', '诵念佛号', '回向']
    : ['静坐反省', '观察今日身口意', '忏悔过错', '诵《心经》', '回向众生']
  const key = (s: string) => `${tab}:${s}`
  return (
    <>
      <PageHeader kicker="修行工作台" title="早晚课"
        desc="诵经、发愿与反省。早晚课内容可依个人所学传统调整。"
        actions={<button className="btn btn-primary" onClick={() => onNavigate('chant')}><CircleDot size={14} /> 打开念诵计数器</button>} />
      <div className="tabs">
        <button className={`tab ${isMorning ? 'active' : ''}`} onClick={() => setTab('早课')}><Sunrise size={14} style={{ verticalAlign: -2, marginRight: 6 }} />早课</button>
        <button className={`tab ${!isMorning ? 'active' : ''}`} onClick={() => setTab('晚课')}><Moon size={14} style={{ verticalAlign: -2, marginRight: 6 }} />晚课</button>
      </div>

      <div className="grid g-side">
        <Card title={`${tab}流程`} extra={`${items.filter(s => steps.includes(key(s))).length}/${items.length} 完成`} bodyClass="">
          {items.map((s, i) => {
            const k = key(s), done = steps.includes(k)
            return (
              <div className={`practice-item ${done ? 'done' : ''}`} key={k}>
                <button className={`checkbox ${done ? 'checked' : ''}`} onClick={() => {
                  setSteps(prev => prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k])
                  if (!done) toast(`${s} · 完成`)
                }}><Check size={13} strokeWidth={3} /></button>
                <div className="practice-main"><div className="practice-name">{i + 1}. {s}</div></div>
              </div>
            )
          })}
        </Card>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="今日诵经" bodyClass="card-pad">
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, lineHeight: 2, color: 'var(--ink-2)' }}>
              观自在菩萨，行深般若波罗蜜多时，照见五蕴皆空，度一切苦厄。<br />
              舍利子，色不异空，空不异色；色即是空，空即是色。
            </div>
            <button className="btn btn-sm" style={{ marginTop: 14 }} onClick={() => onNavigate('reader')}>阅读完整经文 <ChevronRight size={13} /></button>
          </Card>
          <Card title="发愿文" bodyClass="card-pad">
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 13, lineHeight: 1.9, margin: 0 }}>
              愿我以此功德，普及于一切，<br />我等与众生，皆共成佛道。
            </p>
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 禅修计时器 ---------------- */
export function MeditationPage({ onNavigate }: { onNavigate: Navigate }) {
  const [mode, setMode] = useState('安般念')
  const [minutes, setMinutes] = useState(10)
  const [left, setLeft] = useState(10 * 60)
  const [running, setRunning] = useState(false)
  const [sound, setSound] = useState(false)
  const [note, setNote] = useState('')
  const [records, setRecords] = useLocalStorage<MeditationRecord[]>(KEYS.meditation, [])
  const { msg, toast } = useToast()
  const saved = useRef(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setLeft(v => Math.max(0, v - 1)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (left === 0 && running && !saved.current) {
      saved.current = true
      setRunning(false)
      setRecords(prev => [{ id: String(Date.now()), date: dateKey(), mode, minutes, note: note.trim() }, ...prev])
      toast(`禅坐圆满 · ${minutes} 分钟`)
    }
  }, [left, running, minutes, mode, note, setRecords, toast])

  const chooseMinutes = (m: number) => { setMinutes(m); setLeft(m * 60); setRunning(false); saved.current = false }
  const reset = () => { setLeft(minutes * 60); setRunning(false); saved.current = false }
  const total = minutes * 60
  const progress = total ? ((total - left) / total) * 100 : 0
  const time = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
  const r = 124, c = 2 * Math.PI * r

  return (
    <>
      <PageHeader kicker="修行工作台" title="禅修计时器"
        desc="坐禅、止观、专注训练。选择方式与时长，开始一段安静的练习。"
        actions={<button className="btn" onClick={() => onNavigate('journal')}><NotebookPen size={14} /> 记录心得</button>} />
      <div className="grid g-side">
        <Card bodyClass="card-pad">
          <div className="timer-wrap">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 8 }}>
              {['安般念', '止禅', '观心', '慈悲禅', '静默'].map(m => (
                <button key={m} className={`btn btn-sm ${mode === m ? 'btn-gold' : ''}`} onClick={() => { if (!running) setMode(m) }} disabled={running}>{m}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
              {[5, 10, 20, 30, 45].map(m => (
                <button key={m} className={`btn btn-sm ${minutes === m ? 'btn-primary' : ''}`} onClick={() => chooseMinutes(m)} disabled={running}>{m} 分钟</button>
              ))}
            </div>
            <div className="timer-ring">
              <svg width="280" height="280">
                <circle cx="140" cy="140" r={r} fill="none" stroke="var(--bg-deep)" strokeWidth="12" />
                <circle cx="140" cy="140" r={r} fill="none" stroke="#3f7868" strokeWidth="12" strokeLinecap="round"
                  strokeDasharray={c} strokeDashoffset={c * (1 - progress / 100)} style={{ transition: 'stroke-dashoffset .5s linear' }} />
              </svg>
              <div className="timer-center">
                <div className="timer-time">{time}</div>
                <div className="timer-mode">{mode} · {minutes} 分钟</div>
              </div>
            </div>
            <div className="timer-controls">
              <button className="btn btn-primary btn-lg" onClick={() => { if (left === 0) reset(); setRunning(v => !v) }}>
                {running ? <><Pause size={17} /> 暂停</> : <><Play size={17} /> 开始</>}
              </button>
              <button className="btn btn-lg" onClick={reset}><RotateCcw size={16} /> 重置</button>
              <button className={`btn btn-lg ${sound ? 'btn-gold' : ''}`} onClick={() => { setSound(v => !v); toast(sound ? '已关闭提示音' : '已开启提示音（模拟）') }}>
                {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
            </div>
          </div>
        </Card>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="坐姿指导" bodyClass="card-pad">
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 2 }}>
              1. 找一个安稳的坐处，脊背自然挺直<br />
              2. 双手轻放膝上，肩颈放松<br />
              3. 舌尖轻抵上腭，闭目或垂目<br />
              4. 将注意力放在呼吸上，不刻意控制<br />
              5. 念头来时觉察，轻轻回到呼吸
            </div>
          </Card>
          <Card title="冥想后心得" bodyClass="card-pad">
            <textarea className="textarea" value={note} onChange={e => setNote(e.target.value)} placeholder="记录这次禅坐的觉察…" />
          </Card>
          <Card title="禅坐记录" extra={`共 ${records.length} 次`} bodyClass="">
            {records.length === 0 && <div className="empty" style={{ padding: 20 }}>尚无记录，完成一次计时后自动保存</div>}
            {records.slice(0, 8).map(r => (
              <div className="practice-item" key={r.id}>
                <div className="stat-icon jade" style={{ width: 32, height: 32, flexBasis: 32 }}><Timer size={15} /></div>
                <div className="practice-main"><div className="practice-name">{r.mode} · {r.minutes} 分钟</div><div className="practice-desc">{r.date}{r.note ? ' · ' + r.note : ''}</div></div>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 念诵计数器 ---------------- */
export function ChantPage({ onNavigate }: { onNavigate: Navigate }) {
  const [name, setName] = useState(mantras[0].name)
  const [target, setTarget] = useState(1080)
  const [count, setCount] = useState(0)
  const [records, setRecords] = useLocalStorage<ChantRecord[]>(KEYS.chant, [])
  const { msg, toast } = useToast()
  const beadCount = 54
  const lit = Math.floor((count % target) / (target / beadCount))

  const doCount = () => setCount(c => c + 1)
  const save = () => {
    if (count === 0) { toast('请先计数'); return }
    setRecords(prev => [{ id: String(Date.now()), date: dateKey(), name, count }, ...prev])
    toast(`已保存 ${name} · ${count} 遍`); setCount(0)
  }

  return (
    <>
      <PageHeader kicker="修行工作台" title="念诵计数器"
        desc="念诵记录与计数。可设定目标，完成后保存到本地记录。"
        actions={<button className="btn" onClick={() => onNavigate('morning')}>返回早晚课 <ChevronRight size={14} /></button>} />
      <div className="grid g-side">
        <Card bodyClass="card-pad">
          <div className="counter-wrap">
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 20 }}>
              {mantras.map(m => (
                <button key={m.name} className={`btn btn-sm ${name === m.name ? 'btn-gold' : ''}`} onClick={() => { setName(m.name); setTarget(m.count); setCount(0) }}>{m.name}</button>
              ))}
            </div>
            <div className="counter-label">{name}</div>
            <div className="counter-num">{count}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>目标 {target} 遍 · 完成 {Math.min(100, Math.round(count / target * 100))}%</div>
            <div style={{ maxWidth: 400, margin: '12px auto 0' }}><Progress value={Math.min(100, count / target * 100)} gold /></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
              <button className="btn btn-primary btn-lg" onClick={doCount}><Plus size={17} /> 计数一次</button>
              <button className="btn btn-lg" onClick={() => setCount(c => c + 10)}>+10</button>
              <button className="btn btn-lg" onClick={() => setCount(c => c + 108)}>+108</button>
            </div>
            <div className="counter-beads">
              {Array.from({ length: beadCount }, (_, i) => <span className={`bead ${i < lit ? 'on' : ''}`} key={i} />)}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
              <button className="btn" onClick={save}><Check size={15} /> 保存本次记录</button>
              <button className="btn" onClick={() => { setCount(0); toast('计数已清零') }}><RotateCcw size={15} /> 清零</button>
            </div>
          </div>
        </Card>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="念诵提示" bodyClass="card-pad">
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 2 }}>
              · 选择念诵对象与目标遍数<br />
              · 每念一遍点击「计数一次」<br />
              · 也可用 +10 / +108 快速计数<br />
              · 完成后保存，记录将进入个人档案
            </div>
          </Card>
          <Card title="历史记录" extra={`${records.length} 条`} bodyClass="">
            {records.length === 0 && <div className="empty" style={{ padding: 20 }}>暂无记录</div>}
            {records.slice(0, 10).map(r => (
              <div className="practice-item" key={r.id}>
                <div className="stat-icon gold" style={{ width: 32, height: 32, flexBasis: 32 }}><CircleDot size={15} /></div>
                <div className="practice-main"><div className="practice-name">{r.name}</div><div className="practice-desc">{r.date}</div></div>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{r.count}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 修行日志 ---------------- */
export function JournalPage({ onNavigate }: { onNavigate: Navigate }) {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>(KEYS.journals, [
    { id: 'demo1', date: '2026-11-20', title: '初学静坐的体会', content: '今天第一次尝试安般念十分钟。念头很多，但能觉察到呼吸的进出。慢慢来。', mood: '平静' },
  ])
  const [title, setTitle] = useState(''), [content, setContent] = useState(''), [mood, setMood] = useState('平静')
  const [query, setQuery] = useState('')
  const { msg, toast } = useToast()
  const add = () => {
    if (!title.trim() || !content.trim()) { toast('请填写标题与内容'); return }
    setEntries(prev => [{ id: String(Date.now()), date: todayStr(), title: title.trim(), content: content.trim(), mood }, ...prev])
    setTitle(''); setContent(''); toast('日志已保存')
  }
  const list = entries.filter(e => (e.title + e.content).includes(query.trim()))
  return (
    <>
      <PageHeader kicker="修行工作台" title="修行日志"
        desc="心得、反省与起心动念记录。AI 可辅助整理与反思，但不替代法师或禅师的指导。"
        actions={<button className="btn btn-primary" onClick={() => onNavigate('ai-assistant')}><Sparkles size={14} /> AI 辅助复盘</button>} />
      <div className="grid g-side">
        <Card title="写一篇日志" bodyClass="card-pad">
          <div className="field"><label className="field-label">标题</label><input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="今天修行的主题…" /></div>
          <div className="field"><label className="field-label">心得 / 反省</label><textarea className="textarea" style={{ minHeight: 150 }} value={content} onChange={e => setContent(e.target.value)} placeholder="记录今天的修行、烦恼、执着与行为…" /></div>
          <div className="field"><label className="field-label">当下心情</label>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
              {['平静', '清明', '散乱', '烦躁', '感恩', '惭愧'].map(m => <button key={m} className={`btn btn-sm ${mood === m ? 'btn-gold' : ''}`} onClick={() => setMood(m)}>{m}</button>)}
            </div>
          </div>
          <button className="btn btn-primary" onClick={add}><Plus size={15} /> 保存日志</button>
        </Card>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <div className="topbar-search" style={{ width: '100%', background: 'var(--surface)' }}><Search size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索日志" /></div>
          <Card title="历史日志" extra={`${list.length} 篇`} bodyClass="">
            {list.length === 0 && <div className="empty" style={{ padding: 20 }}>暂无匹配的日志</div>}
            {list.map(e => (
              <div className="journal-item" key={e.id}>
                <div className="journal-head"><span className="journal-title">{e.title}</span><span className="tag">{e.mood}</span></div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>{e.date}</div>
                <div className="journal-body">{e.content}</div>
                <button className="btn btn-sm btn-ghost" style={{ marginTop: 8, paddingLeft: 0, color: 'var(--cinnabar)' }} onClick={() => { setEntries(prev => prev.filter(x => x.id !== e.id)); toast('日志已删除') }}><Trash2 size={12} /> 删除</button>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

/* ---------------- 发愿回向 ---------------- */
export function VowsPage({ onNavigate }: { onNavigate: Navigate }) {
  const templates = [
    { name: '四弘誓愿', text: '众生无边誓愿度，烦恼无尽誓愿断，法门无量誓愿学，佛道无上誓愿成。' },
    { name: '菩提心愿文', text: '愿我速疾成就菩提，为利益一切众生，修习六度波罗蜜。' },
    { name: '每日善行愿', text: '愿我今日所言所行，利益他人，不伤害众生。' },
  ]
  const dedications = [
    '愿以此功德，庄严佛净土，上报四重恩，下济三途苦。',
    '若有见闻者，悉发菩提心，尽此一报身，同生极乐国。',
    '愿我等与众生，皆共成佛道。',
  ]
  const [text, setText] = useState(templates[0].text)
  const [vows, setVows] = useLocalStorage<VowEntry[]>(KEYS.vows, [])
  const { msg, toast } = useToast()
  const save = () => {
    if (!text.trim()) return
    setVows(prev => [{ id: String(Date.now()), date: todayStr(), type: '发愿', content: text.trim() }, ...prev])
    toast('发愿已保存，愿力不忘')
  }
  return (
    <>
      <PageHeader kicker="修行工作台" title="发愿回向"
        desc="愿文与回向。发愿是修行的方向，回向将善行利益一切众生。"
        actions={<button className="btn" onClick={() => onNavigate('daily')}>返回每日功课 <ChevronRight size={14} /></button>} />
      <div className="grid g2">
        <Card title="发愿" bodyClass="card-pad">
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 14 }}>
            {templates.map(t => <button key={t.name} className={`btn btn-sm ${text === t.text ? 'btn-gold' : ''}`} onClick={() => setText(t.text)}>{t.name}</button>)}
          </div>
          <textarea className="textarea" style={{ minHeight: 130 }} value={text} onChange={e => setText(e.target.value)} />
          <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={save}><HeartHandshake size={15} /> 保存今日发愿</button>
        </Card>
        <Card title="回向文" bodyClass="card-pad">
          {dedications.map((d, i) => (
            <div className="note-card" key={i} style={{ fontSize: 13 }}>{d}</div>
          ))}
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 12, lineHeight: 1.7 }}>
            回向不是交易，而是将所修善根普遍施予众生的发心。
          </div>
        </Card>
      </div>
      <SectionTitle>发愿记录</SectionTitle>
      <Card bodyClass="">
        {vows.length === 0 && <div className="empty">尚无发愿记录</div>}
        {vows.map(v => (
          <div className="journal-item" key={v.id}>
            <div className="journal-head"><span className="tag tag-gold">{v.type}</span><span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{v.date}</span></div>
            <div className="journal-body">{v.content}</div>
          </div>
        ))}
      </Card>
      <div className="disclaimer" style={{ marginTop: 18 }}><Info size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>发愿与回向属于个人修持记录，平台不将功德、布施金额与修行等级挂钩。</span></div>
      <Toast msg={msg} />
    </>
  )
}
