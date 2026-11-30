import { useEffect, useRef, useState } from 'react'
import { Send, Bot, ShieldCheck, Sparkles, CalendarDays, BookOpen, ChevronRight, Info } from 'lucide-react'
import type { Navigate } from '../nav'
import { aiAgents, paths, scriptures } from '../data/content'
import { PageHeader, SectionTitle, Card, Toast } from '../components/common'
import { useToast } from '../store'

interface Msg { role: 'user' | 'ai'; text: string; agent: string }

const answer = (agent: string, q: string): string => {
  const has = (...ks: string[]) => ks.some(k => q.includes(k))
  if (has('开悟', '证果', '果位', '成佛', '印证')) {
    return '依据平台原则：AI 不宣称自己具有佛法证量，不代替上师、法师或禅师，也不认定用户已经证果、开悟或获得某种密乘成就。真正的宗教指导与证量印证，请依止具备资格的人类导师。'
  }
  if (has('四圣谛')) return '四圣谛是佛陀初转法轮所说：苦谛（生老病死等苦）、集谛（苦的根源是渴爱与执着）、灭谛（苦的止息）、道谛（通向苦灭的八正道）。它们是声闻乘的根本框架，也是理解佛教的重要入口。'
  if (has('八正道')) return '八正道：正见、正思惟、正语、正业、正命、正精进、正念、正定。它属于道谛，是导向苦灭的实践路径，可归纳为戒、定、慧三学。'
  if (has('六度')) return '六度波罗蜜：布施、持戒、忍辱、精进、禅定、般若。是大乘菩萨道的核心行持，以菩提心为因，以利益众生为方向。平台将其组织为可记录、可反思的功课系统。'
  if (has('中论', '缘起性空', '八不')) return '《中论》为龙树菩萨所造，核心是「缘起即空」：诸法依缘而生，没有独立不变的自性。「八不」是不生不灭、不常不断、不一不异、不来不出，用以破除对生灭、常断等二边的执着。空并非虚无，而是说明一切法可因缘成立。'
  if (has('天台', '三谛', '一念三千', '止观')) return '天台宗依智顗大师的教观体系，以《法华经》为根本。三谛圆融指空、假、中三谛互融；一念三千说明一念心中具足十法界与百界千如。修行上主张止观双修，可参考《摩诃止观》与《小止观》。'
  if (has('净土', '往生', '念佛', '四十八愿')) return '净土宗以信、愿、行三资粮为纲：信靠阿弥陀佛本愿，发愿往生极乐，称名念佛。经典依据为《无量寿经》《观无量寿经》《阿弥陀经》。不同传承对往生条件有不同表述，应依经典与具德法师开示理解。'
  if (has('唯识', '阿赖耶', '百法', '转识成智')) return '法相宗（唯识宗）以五位百法统摄诸法：心法、心所法、色法、不相应行法、无为法。八识中阿赖耶识含藏种子，末那识执我。三性为遍计所执、依他起、圆成实，修行的归趣是转识成智。'
  if (has('心密', '心中心', '印心宗', '大愚', '元音老人')) return '心密（印心宗）是近代汉传法门，由大愚阿阇黎传出，王骧陆居士弘传，元音老人发扬，以禅为体、以密为用、以净土为归。平台只整理源流与见地框架，不提供手印、咒语等自行修习程序；具体修法须依具德上师灌顶传承。'
  if (has('中阴', '中有', '临终', '度亡')) return '中阴成就依藏传中有教义与《中有闻教得度》等典籍，重点在认识中有、临终正念与闻教得度的原理。平台只提供教义与临终关怀的资料整理，不提供观想或仪轨的自行修习程序，也不保证任何解脱结果。临终事务应尊重医疗建议与家属意愿，避免制造恐惧。'
  if (has('华严', '法界', '十玄', '事事无碍')) return '华严宗以法界缘起为核心，法藏大师立四法界：事法界、理法界、理事无碍法界、事事无碍法界。十玄门与六相圆融说明诸法相即相入、一即一切的圆融关系，落实于普贤十大行愿。'
  if (has('空性', '般若', '心经')) return '「色不异空，空不异色」出自《般若心经》。般若传统中的「空」指诸法无自性、缘起如幻，并非虚无。不同宗派对空性有不同阐释，建议结合原文与传承解释对照阅读。'
  if (has('公案', '话头')) return '公案与话头是禅宗参究的方法。AI 可以解释公案文本、整理参究笔记、提供经典对照，但不能替代禅师印证见性，更不能将短暂的特殊体验认定为开悟。'
  if (has('灌顶', '仪轨', '拙火', '闭关', '密乘')) return '涉及灌顶、密续仪轨、气脉明点、拙火、闭关等高阶内容，平台只提供经授权的教学资料与进度管理，不会由 AI 生成指导用户进行高风险身心操作的修法程序。请依止具德上师。'
  if (has('四念处')) return '四念处：身念处、受念处、心念处、法念处。是《念处经》所系统阐述的修法，通过观察身、受、心、法，培养正念与观照。'
  if (has('戒', '定', '慧')) return '戒定慧三学是佛教修行的共同基础：戒是行为规范与自律，定是专注与正念的训练，慧是经典学习与观照所生的理解。平台将三者作为各路线共通的根基。'
  if (agent === '经典研究 AI') return '我可以协助检索经文、比对版本与译者、整理不同宗派的解释。请在问题中注明经典名称或章节，我会优先依据本地经典数据库回答。'
  if (agent === '修行规划 AI') return '我可以根据你选择的路线、每日可投入时间与当前阶段，安排课程与日课计划。请在右侧填写信息并点击「生成学习计划」。'
  return `我是「${agent}」。${aiAgents.find(a => a.name === agent)?.desc ?? ''}。我会依据经典与授权资料回答，不会代替法师、禅师或上师作出宗教判断。你可以问我："四圣谛是什么？"、"如何理解空性？"或"AI 能判断开悟吗？"`
}

function ChatPanel({ agents, initial, quick, extra }: {
  agents: typeof aiAgents; initial: string; quick: string[]; extra?: React.ReactNode
}) {
  const [active, setActive] = useState(initial)
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottom = useRef<HTMLDivElement>(null)
  const agent = agents.find(a => a.name === active) ?? agents[0]

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, thinking])

  const send = (text: string) => {
    if (!text.trim() || thinking) return
    const q = text.trim()
    setMessages(prev => [...prev, { role: 'user', text: q, agent: active }])
    setInput(''); setThinking(true)
    window.setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: answer(active, q), agent: active }])
      setThinking(false)
    }, 620)
  }

  return (
    <div className="chat-layout">
      <Card title={<><Bot size={15} /> AI 智能体</>} bodyClass="">
        <div style={{ padding: '10px 8px' }}>
          {agents.map(a => (
            <div className={`agent-item ${active === a.name ? 'active' : ''}`} key={a.name} onClick={() => {
              setActive(a.name); setMessages(prev => [...prev, { role: 'ai', text: a.greeting, agent: a.name }])
            }}>
              <div className="agent-avatar" style={{ background: a.color }}>{a.glyph}</div>
              <div style={{ minWidth: 0 }}><div className="agent-name">{a.name}</div><div className="agent-desc">{a.desc}</div></div>
            </div>
          ))}
        </div>
      </Card>
      <div className="grid" style={{ gap: 16 }}>
        <Card bodyClass="" className="chat-box">
          <div className="chat-messages">
            <div className="chat-msg ai">
              <div className="msg-avatar" style={{ background: agent.color }}>{agent.glyph}</div>
              <div className="msg-bubble">{agent.greeting}</div>
            </div>
            {messages.map((m, i) => (
              <div className={`chat-msg ${m.role}`} key={i}>
                <div className="msg-avatar" style={{ background: m.role === 'user' ? '#b2873b' : (agents.find(a => a.name === m.agent)?.color ?? '#3f7868') }}>
                  {m.role === 'user' ? '修' : (agents.find(a => a.name === m.agent)?.glyph ?? '佛')}
                </div>
                <div className="msg-bubble">{m.text}</div>
              </div>
            ))}
            {thinking && <div className="chat-msg ai"><div className="msg-avatar" style={{ background: agent.color }}>{agent.glyph}</div><div className="msg-bubble">正在依据资料整理回答…</div></div>}
            <div ref={bottom} />
          </div>
          <div style={{ padding: '10px 18px 0', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {quick.map(q => <button key={q} className="tag tag-outline" style={{ cursor: 'pointer' }} onClick={() => send(q)}>{q}</button>)}
          </div>
          <div className="chat-input-row">
            <input className="input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send(input)} placeholder="输入你的问题，按 Enter 发送…" />
            <button className="btn btn-primary" onClick={() => send(input)}><Send size={15} /> 发送</button>
          </div>
        </Card>
        <div className="disclaimer"><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} />
          <span><strong>AI 的边界：</strong>不宣称自己具有佛法证量，不代替上师、法师或禅师，不认定用户已经证果、开悟或获得某种密乘成就。此处为本地模拟对话演示。</span></div>
        {extra}
      </div>
    </div>
  )
}

export function AIMentorPage({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <PageHeader kicker="AI 佛学智慧系统" title="AI 佛学导师"
        desc="多 Agent 架构：不同智能体负责不同佛学领域，由佛法智慧中枢进行知识路由与意图识别。"
        actions={<button className="btn" onClick={() => onNavigate('graph')}><BookOpen size={14} /> 查看知识图谱</button>} />
      <ChatPanel agents={aiAgents} initial="佛法智慧中枢"
        quick={['四圣谛是什么？', '如何理解空性？', 'AI 能判断开悟吗？', '六度波罗蜜有哪些？']} />
    </>
  )
}

export function AIAssistantPage({ onNavigate }: { onNavigate: Navigate }) {
  const [path, setPath] = useState(paths[1].name)
  const [time, setTime] = useState('30 分钟')
  const [level, setLevel] = useState('初学者')
  const [plan, setPlan] = useState<string[]>([])
  const { msg, toast } = useToast()
  const generate = () => {
    const p = paths.find(x => x.name === path)!
    setPlan([
      `第一阶段 · ${p.stages[0].name}：${p.stages[0].courses.join('、')}`,
      `每日安排（${time}）：闻思 10 分钟 · 静坐 10 分钟 · 记录反省 10 分钟`,
      `第二阶段 · ${p.stages[1]?.name ?? '基础修持'}：${p.stages[1]?.courses.join('、') ?? '戒定慧基础'}`,
      '每周复盘一次，记录心得与疑问；高阶内容请依止具格导师。',
    ])
    toast('已根据你的选择生成学习计划')
  }
  return (
    <>
      <PageHeader kicker="AI 佛学智慧系统" title="AI 修行助手"
        desc="按照用户选择的路线安排学习任务，生成课程、日课与复盘计划。"
        actions={<button className="btn" onClick={() => onNavigate('daily')}><CalendarDays size={14} /> 去每日功课</button>} />
      <div className="grid g-side">
        <ChatPanel agents={[aiAgents[6], aiAgents[0]]} initial="修行规划 AI"
          quick={['帮我安排一周学习', '如何保持日课？', '初学者先学什么？']} />
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="学习计划生成器" bodyClass="card-pad">
            <div className="field"><label className="field-label">修行路线</label>
              <select className="select" value={path} onChange={e => setPath(e.target.value)}>{paths.map(p => <option key={p.key}>{p.name}</option>)}</select>
            </div>
            <div className="field"><label className="field-label">每日可投入时间</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['15 分钟', '30 分钟', '60 分钟', '90 分钟'].map(t => <button key={t} className={`btn btn-sm ${time === t ? 'btn-gold' : ''}`} onClick={() => setTime(t)}>{t}</button>)}
              </div>
            </div>
            <div className="field"><label className="field-label">当前基础</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['初学者', '学习者', '实践者'].map(t => <button key={t} className={`btn btn-sm ${level === t ? 'btn-gold' : ''}`} onClick={() => setLevel(t)}>{t}</button>)}
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={generate}><Sparkles size={15} /> 生成学习计划</button>
          </Card>
          {plan.length > 0 && <Card title={`为你生成的计划 · ${level}`} bodyClass="card-pad">
            {plan.map((p, i) => <div key={i} style={{ display: 'flex', gap: 9, padding: '8px 0', fontSize: 12, lineHeight: 1.8 }}>
              <span className="tag tag-gold">{i + 1}</span><span>{p}</span>
            </div>)}
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 10 }}>计划为学习建议，不构成宗教指导或证量判断。</div>
          </Card>}
          <div className="disclaimer"><Info size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>AI 规划仅用于学习安排，高阶修持请咨询具格导师。</span></div>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

export function AIScripturePage({ onNavigate }: { onNavigate: Navigate }) {
  const [book, setBook] = useState(scriptures[0].id)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<string[]>([])
  const s = scriptures.find(x => x.id === book)!
  const search = () => {
    const q = query.trim()
    setResult(q ? s.text.filter(t => t.includes(q)) : s.text.slice(0, 3))
  }
  return (
    <>
      <PageHeader kicker="AI 佛学智慧系统" title="AI 经典助手"
        desc="经文检索、版本对照与不同宗派解释的整理辅助。数据库记录原文版本、译者、年代与出处。"
        actions={<button className="btn" onClick={() => onNavigate('reader')}><BookOpen size={14} /> 打开阅读器</button>} />
      <div className="grid g-side">
        <ChatPanel agents={[aiAgents[5], aiAgents[1], aiAgents[2]]} initial="经典研究 AI"
          quick={['解释「色即是空」', '这部经的译者是谁？', '比较不同宗派解释']} />
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="经文检索" bodyClass="card-pad">
            <div className="field"><label className="field-label">选择经典</label>
              <select className="select" value={book} onChange={e => { setBook(e.target.value); setResult([]) }}>
                {scriptures.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}
              </select>
            </div>
            <div className="field"><label className="field-label">检索关键词</label>
              <input className="input" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()} placeholder="如：空、无明、菩提" />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={search}>检索经文</button>
            <div style={{ marginTop: 16 }}>
              {result.length === 0 && <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>输入关键词或点击检索查看经文段落。</div>}
              {result.map((r, i) => <div className="note-card" key={i}>{r}</div>)}
            </div>
          </Card>
          <Card title="版本信息" bodyClass="card-pad">
            <div className="report-row"><span>经典</span><span>{s.name}</span></div>
            <div className="report-row"><span>朝代</span><span>{s.dynasty}</span></div>
            <div className="report-row"><span>译者</span><span>{s.translator}</span></div>
            <div className="report-row"><span>分类</span><span>{s.category}</span></div>
          </Card>
        </div>
      </div>
    </>
  )
}
