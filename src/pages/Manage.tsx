import { useState } from 'react'
import {
  UserRound, Award, Flame, BookOpen, Timer, NotebookPen, CircleDot,
  BarChart3, Download, ShieldCheck, GitBranch, Check, Lock, ChevronRight, Info,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { paths, growthMetrics, masters, dailyPlan } from '../data/content'
import { KEYS, useLocalStorage, useToast, todayStr } from '../store'
import { PageHeader, SectionTitle, Card, StatCard, Progress, Ring, Toast } from '../components/common'

const levels = ['初学者', '学习者', '实践者', '深入学习者', '长期实践者', '共修服务者']

export function ProfilePage({ onNavigate }: { onNavigate: Navigate }) {
  const [profile, setProfile] = useLocalStorage(KEYS.profile + ':info', { name: '修行者', path: '菩萨道', goal: '稳定日课，系统闻思' })
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [completed] = useLocalStorage<string[]>(KEYS.completed, [])
  const [meditations] = useLocalStorage<{ id: string }[]>(KEYS.meditation, [])
  const [journals] = useLocalStorage<{ id: string }[]>(KEYS.journals, [])
  const [chants] = useLocalStorage<{ id: string }[]>(KEYS.chant, [])
  const { msg, toast } = useToast()

  const save = () => { setProfile(draft); setEditing(false); toast('个人档案已更新') }
  const clear = () => {
    if (!window.confirm('确定要清空所有本地修行数据吗？此操作不可恢复。')) return
    Object.values(KEYS).forEach(k => window.localStorage.removeItem(k))
    toast('本地数据已清空，页面即将刷新')
    window.setTimeout(() => window.location.reload(), 800)
  }

  return (
    <>
      <PageHeader kicker="个人档案" title="我的修行档案"
        desc="学习与功课记录、成长等级与个人设置。所有数据仅保存在当前浏览器。"
        actions={<button className="btn btn-primary" onClick={() => { setDraft(profile); setEditing(v => !v) }}><UserRound size={14} /> {editing ? '取消编辑' : '编辑档案'}</button>} />

      <div className="grid g-side">
        <div>
          <Card bodyClass="card-pad">
            <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div style={{ width: 72, height: 72, borderRadius: 18, background: 'linear-gradient(145deg,#e8dcc0,#cbb587)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 32, color: '#6b5324' }}>{profile.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600 }}>{profile.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>{profile.path} · 学习者 Lv.3</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>目标：{profile.goal}</div>
              </div>
              <div style={{ textAlign: 'center' }}><Flame size={22} color="var(--cinnabar)" /><div style={{ fontSize: 11, color: 'var(--ink-3)' }}>连续 12 天</div></div>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 7 }}><span>成长等级进度</span><span style={{ color: 'var(--ink-3)' }}>学习者 → 实践者 · 64%</span></div>
            <Progress value={64} gold />
          </Card>

          {editing && <Card title="编辑档案" bodyClass="card-pad" className="" >
            <div className="field"><label className="field-label">称呼</label><input className="input" value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></div>
            <div className="field"><label className="field-label">主修路线</label>
              <select className="select" value={draft.path} onChange={e => setDraft({ ...draft, path: e.target.value })}>{paths.map(p => <option key={p.key}>{p.name.split(' · ')[1] ?? p.name}</option>)}</select>
            </div>
            <div className="field"><label className="field-label">修行目标</label><input className="input" value={draft.goal} onChange={e => setDraft({ ...draft, goal: e.target.value })} /></div>
            <button className="btn btn-primary" onClick={save}>保存</button>
          </Card>}

          <SectionTitle>成长等级设计</SectionTitle>
          <Card bodyClass="card-pad">
            <div className="stage-list">
              {levels.map((l, i) => (
                <div className={`stage-item ${i < 2 ? 'done' : i === 2 ? 'active' : ''}`} key={l}>
                  <div className="stage-dot" />
                  <div className="stage-name">{l} {i === 2 && <span className="tag tag-gold">当前</span>}</div>
                  <div className="stage-desc">{['佛法入门', '基础经典', '稳定日课', '系统闻思', '持续修学', '参与公益与共修'][i]}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 12 }}>设计学习等级，而不设计虚构的佛教果位。</div>
          </Card>
        </div>

        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <div className="grid g2" style={{ gap: 10 }}>
            <StatCard icon={BookOpen} value={completed.length} label="今日功课" tone="jade" />
            <StatCard icon={Timer} value={meditations.length} label="禅坐次数" tone="gold" />
            <StatCard icon={NotebookPen} value={journals.length} label="修行日志" tone="jade" />
            <StatCard icon={CircleDot} value={chants.length} label="念诵记录" tone="gold" />
          </div>
          <Card title="成就徽章" bodyClass="card-pad">
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[{ n: '初入佛门', i: '🌱' }, { n: '七日坚持', i: '🔥' }, { n: '闻思者', i: '📖' }, { n: '静坐者', i: '🧘' }, { n: '每日一善', i: '🤝' }].map(b => (
                <div key={b.n} style={{ width: 68, textAlign: 'center', padding: '10px 4px', borderRadius: 10, background: 'var(--surface-2)', border: '1px solid var(--line)' }}>
                  <div style={{ fontSize: 22 }}>{b.i}</div><div style={{ fontSize: 10, color: 'var(--ink-2)', marginTop: 4 }}>{b.n}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card title="数据管理" bodyClass="card-pad">
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.8, marginBottom: 12 }}>
              功课、日志、计时与念诵记录均保存在浏览器本地存储中，不上传服务器。
            </div>
            <button className="btn" style={{ width: '100%', color: 'var(--cinnabar)' }} onClick={clear}>清空本地数据</button>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 10 }} onClick={() => onNavigate('reports')}>查看修行报告 <ChevronRight size={14} /></button>
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

export function ReportsPage({ onNavigate }: { onNavigate: Navigate }) {
  const [period, setPeriod] = useState<'周报' | '月报'>('周报')
  const [generated, setGenerated] = useState('')
  const { msg, toast } = useToast()
  const values = growthMetrics.map(m => m.value)
  const cx = 200, cy = 180, radius = 125
  const point = (i: number, v: number) => {
    const a = (-90 + i * 60) * Math.PI / 180
    return [cx + Math.cos(a) * radius * v / 100, cy + Math.sin(a) * radius * v / 100]
  }
  const poly = values.map((v, i) => point(i, v).join(',')).join(' ')
  const days = ['一', '二', '三', '四', '五', '六', '日']
  const bars = [83, 100, 67, 83, 100, 50, 67]

  const generate = () => {
    setGenerated(`【${period} · ${todayStr()}】\n\n一、功课完成：本周平均完成率 ${Math.round(bars.reduce((a, b) => a + b, 0) / bars.length)}%，静坐与闻思保持稳定。\n二、六项指标：悲（80）与愿（76）表现较好，慧（58）仍有提升空间。\n三、建议：将每日闻思时间增加 10 分钟；每周安排一次心得复盘。\n\n注：本报告仅用于个人学习反思，不作为修行证量评价。`)
    toast('报告已生成')
  }

  return (
    <>
      <PageHeader kicker="管理" title="修行报告"
        desc="周报、月报与学习成果报告。报告用于复盘与反思，不评价修行证量。"
        actions={<button className="btn btn-primary" onClick={generate}><Download size={14} /> 生成{period}</button>} />
      <div className="tabs">
        <button className={`tab ${period === '周报' ? 'active' : ''}`} onClick={() => setPeriod('周报')}>周报</button>
        <button className={`tab ${period === '月报' ? 'active' : ''}`} onClick={() => setPeriod('月报')}>月报</button>
      </div>

      <div className="grid g4" style={{ marginBottom: 18 }}>
        <StatCard icon={Check} value="83%" label="功课完成率" tone="jade" />
        <StatCard icon={Timer} value="186" label="静坐分钟" tone="gold" />
        <StatCard icon={BookOpen} value="12" label="经典学习" tone="jade" />
        <StatCard icon={Flame} value="12 天" label="连续修行" tone="red" />
      </div>

      <div className="grid g2">
        <Card title="六项成长指标雷达" bodyClass="card-pad">
          <div className="radar-wrap">
            <svg viewBox="0 0 400 370" style={{ width: '100%', maxWidth: 400 }}>
              {[25, 50, 75, 100].map(v => (
                <polygon key={v} points={growthMetrics.map((_, i) => point(i, v).join(',')).join(' ')} fill="none" stroke="#e6e0d2" strokeWidth="1" />
              ))}
              {growthMetrics.map((_, i) => { const [x, y] = point(i, 100); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e6e0d2" /> })}
              <polygon points={poly} fill="rgba(63,120,104,.22)" stroke="#3f7868" strokeWidth="2" />
              {values.map((v, i) => { const [x, y] = point(i, v); return <circle key={i} cx={x} cy={y} r="4" fill="#b2873b" /> })}
              {growthMetrics.map((m, i) => { const [x, y] = point(i, 128); return <text key={m.key} x={x} y={y + 5} textAnchor="middle" fontSize="14" fontFamily="var(--font-serif)" fill="#585d53">{m.name}</text> })}
            </svg>
          </div>
        </Card>
        <Card title="每日功课完成趋势" bodyClass="card-pad">
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 220, padding: '10px 8px 0', borderBottom: '1px solid var(--line)' }}>
            {bars.map((v, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ height: `${v * 1.8}px`, background: 'linear-gradient(180deg,#7bae9c,#3f7868)', borderRadius: '6px 6px 0 0', margin: '0 auto', maxWidth: 34 }} title={`${v}%`} />
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 8 }}>周{days[i]}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            {growthMetrics.map(m => <div className="report-row" key={m.key}><span>{m.name} · {m.desc}</span><span style={{ color: 'var(--gold)', fontWeight: 600 }}>{m.value}</span></div>)}
          </div>
        </Card>
      </div>

      {generated && <Card title={`${period} · 生成结果`} bodyClass="card-pad" className="" >
        <pre style={{ fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.9, whiteSpace: 'pre-wrap', margin: 0, color: 'var(--ink-2)' }}>{generated}</pre>
      </Card>}

      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>指标仅用于个人学习与行为反思，不作为修行证量或果位的量化标准。</span></div>
      <button className="btn" style={{ marginTop: 14 }} onClick={() => onNavigate('profile')}>返回个人档案</button>
      <Toast msg={msg} />
    </>
  )
}

export function LineagePage({ onNavigate }: { onNavigate: Navigate }) {
  const [checked, setChecked] = useLocalStorage<string[]>(KEYS.profile + ':samaya', [])
  const { msg, toast } = useToast()
  const reflections = ['是否依止具德上师？', '是否尊重传承与同修？', '是否守持三昧耶？', '是否将修法用于利益众生？']
  return (
    <>
      <PageHeader kicker="师承管理" title="导师与传承"
        desc="上师资料、传承体系、灌顶记录与修持权限管理。高阶指导由具备资格的人类导师负责。"
        actions={<button className="btn" onClick={() => onNavigate('vajrayana')}>查看金刚乘路线 <ChevronRight size={14} /></button>} />

      <SectionTitle>导师资料</SectionTitle>
      <div className="grid g2">
        {masters.map(m => (
          <div className="master-card" key={m.name}>
            <div className="master-avatar">{m.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600 }}>{m.name} <span className="tag tag-gold" style={{ marginLeft: 6 }}>{m.role}</span></div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', margin: '3px 0 7px' }}>{m.tradition} · 从教 {m.years}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>{m.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>传承体系</SectionTitle>
      <div className="grid g4">
        {paths.map(p => (
          <Card key={p.key} bodyClass="card-pad">
            <div style={{ width: 36, height: 36, borderRadius: 9, background: p.bg, color: p.color, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 10 }}>{p.glyph}</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 14 }}>{p.name}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 5, lineHeight: 1.7 }}>{p.basis}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>灌顶与修持权限记录</SectionTitle>
      <Card bodyClass="">
        <div className="practice-item"><Lock size={15} color="var(--gold)" /><div className="practice-main"><div className="practice-name">皈依与基础课程</div><div className="practice-desc">公开教学资料 · 已完成学习</div></div><span className="tag tag-jade">可访问</span></div>
        <div className="practice-item"><Lock size={15} color="var(--gold)" /><div className="practice-main"><div className="practice-name">金刚萨埵修法资料</div><div className="practice-desc">需上师授权与口传</div></div><span className="tag tag-gold">待授权</span></div>
        <div className="practice-item"><Lock size={15} color="var(--cinnabar)" /><div className="practice-main"><div className="practice-name">生起次第仪轨</div><div className="practice-desc">需灌顶资格与传承许可</div></div><span className="tag tag-red">未开放</span></div>
      </Card>

      <SectionTitle>三昧耶学习与自我反省</SectionTitle>
      <Card bodyClass="">
        {reflections.map(r => (
          <button className="practice-item" key={r} style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
            onClick={() => { setChecked(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]); toast('反省记录已更新') }}>
            <span className={`checkbox ${checked.includes(r) ? 'checked' : ''}`}><Check size={13} strokeWidth={3} /></span>
            <span style={{ fontSize: 13 }}>{r}</span>
          </button>
        ))}
      </Card>

      <div className="disclaimer" style={{ marginTop: 18 }}><Info size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>灌顶、密续仪轨、气脉明点、拙火、闭关等高阶内容，平台只提供经授权的教学资料与进度管理，不由 AI 生成高风险修法程序。</span></div>
      <Toast msg={msg} />
    </>
  )
}
