import { useState } from 'react'
import {
  ThumbsUp, MessageCircle, Plus, Users, Radio, CalendarDays,
  Heart, ShieldCheck, Send, ChevronRight, Clock,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { communityPosts, events } from '../data/content'
import { KEYS, useLocalStorage, useToast, todayStr } from '../store'
import { PageHeader, SectionTitle, Card, Toast } from '../components/common'

interface Post { id: string; author: string; level: string; time: string; title: string; content: string; tag: string; likes: number; comments: number }

export function CommunityPage({ onNavigate }: { onNavigate: Navigate }) {
  const [posts, setPosts] = useLocalStorage<Post[]>(KEYS.profile + ':posts', communityPosts)
  const [liked, setLiked] = useLocalStorage<string[]>(KEYS.likes, [])
  const [tab, setTab] = useState('全部')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState(''), [content, setContent] = useState(''), [tag, setTag] = useState('禅修心得')
  const { msg, toast } = useToast()
  const tags = ['全部', '禅修心得', '经典研讨', '共修分享', '日常行持']
  const list = posts.filter(p => tab === '全部' || p.tag === tab)

  const publish = () => {
    if (!title.trim() || !content.trim()) { toast('请填写标题与内容'); return }
    setPosts(prev => [{ id: String(Date.now()), author: '修行者', level: '学习者', time: '刚刚', title: title.trim(), content: content.trim(), tag, likes: 0, comments: 0 }, ...prev])
    setTitle(''); setContent(''); setShowForm(false); toast('帖子已发布')
  }
  const like = (id: string) => {
    const on = liked.includes(id)
    setLiked(prev => on ? prev.filter(x => x !== id) : [...prev, id])
    setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + (on ? -1 : 1) } : p))
  }

  return (
    <>
      <PageHeader kicker="修行社区" title="修行社区"
        desc="交流分享、提问与互相鼓励。社区讨论应尊重各宗派传统与差异，不评判他人证量。"
        actions={<button className="btn btn-primary" onClick={() => setShowForm(v => !v)}><Plus size={15} /> 发布分享</button>} />

      {showForm && <Card title="写一篇分享" bodyClass="card-pad" className="" >
        <div className="field"><label className="field-label">标题</label><input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="分享你的修行体会…" /></div>
        <div className="field"><label className="field-label">内容</label><textarea className="textarea" value={content} onChange={e => setContent(e.target.value)} placeholder="具体而真诚地记录…" /></div>
        <div className="field"><label className="field-label">分类</label>
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            {tags.slice(1).map(t => <button key={t} className={`btn btn-sm ${tag === t ? 'btn-gold' : ''}`} onClick={() => setTag(t)}>{t}</button>)}
          </div>
        </div>
        <button className="btn btn-primary" onClick={publish}><Send size={14} /> 发布</button>
      </Card>}

      <div className="tabs" style={{ marginTop: showForm ? 20 : 0 }}>
        {tags.map(t => <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      <div className="grid g-side">
        <Card bodyClass="">
          {list.length === 0 && <div className="empty">该分类暂无分享</div>}
          {list.map(p => (
            <div className="post-item" key={p.id}>
              <div className="post-author">
                <div className="avatar">{p.author[0]}</div>
                <div><div style={{ fontSize: 13, fontWeight: 600 }}>{p.author} <span className="tag tag-gold" style={{ marginLeft: 6 }}>{p.level}</span></div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.time} · {p.tag}</div></div>
              </div>
              <h3 className="post-title">{p.title}</h3>
              <div className="post-content">{p.content}</div>
              <div className="post-actions">
                <button onClick={() => like(p.id)} style={{ color: liked.includes(p.id) ? 'var(--cinnabar)' : undefined }}>
                  <ThumbsUp size={14} /> {p.likes}
                </button>
                <button onClick={() => toast('评论功能演示：可在正式版接入账户系统')}><MessageCircle size={14} /> {p.comments}</button>
                <button onClick={() => toast('已收藏该分享')}><Heart size={14} /> 收藏</button>
              </div>
            </div>
          ))}
        </Card>
        <div className="grid" style={{ gap: 16, alignContent: 'start' }}>
          <Card title="共修活动" bodyClass="">
            {events.slice(0, 3).map(e => (
              <div className="practice-item" key={e.id}>
                <div className="stat-icon jade" style={{ width: 32, height: 32, flexBasis: 32 }}><Radio size={15} /></div>
                <div className="practice-main"><div className="practice-name" style={{ fontSize: 12 }}>{e.title}</div><div className="practice-desc">{e.date}</div></div>
              </div>
            ))}
            <button className="btn btn-sm" style={{ margin: 12 }} onClick={() => onNavigate('group')}>进入共修空间 <ChevronRight size={13} /></button>
          </Card>
          <Card title="社区公约" bodyClass="card-pad">
            <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 2 }}>
              · 尊重各宗派传统与差异<br />
              · 不宣称或评判他人证量<br />
              · 不发布未经审核的密乘仪轨<br />
              · 以鼓励与真诚交流为主
            </div>
          </Card>
          <div className="disclaimer"><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>社区内容为演示数据，正式产品需接入账户与内容审核。</span></div>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}

export function GroupPage({ onNavigate }: { onNavigate: Navigate }) {
  const [joined, setJoined] = useLocalStorage<string[]>(KEYS.profile + ':joined', [])
  const { msg, toast } = useToast()
  const toggle = (id: string) => {
    const on = joined.includes(id)
    setJoined(prev => on ? prev.filter(x => x !== id) : [...prev, id])
    toast(on ? '已取消报名' : '报名成功，共修开始前会提醒你')
  }
  return (
    <>
      <PageHeader kicker="共修空间" title="线上共修"
        desc="与同修一起诵经、静坐、回向。共修平台可免费开放或由公益支持。"
        actions={<button className="btn" onClick={() => onNavigate('community')}>返回社区 <ChevronRight size={14} /></button>} />

      <div className="hero" style={{ padding: '24px 30px' }}>
        <div className="hero-eyebrow">正在共修</div>
        <h1 className="hero-title" style={{ fontSize: 26 }}>心经诵持 · 周末共修</h1>
        <div className="hero-sub">主持：慧明法师　|　今日 09:30 - 10:30　|　已有 128 位同修参与</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <button className="btn btn-gold" onClick={() => toast('已进入共修房间（演示）')}><Radio size={15} /> 进入禅堂</button>
          <button className="btn" onClick={() => toast('已开启静音模式（演示）')}>静音参与</button>
        </div>
      </div>

      <SectionTitle>近期共修活动</SectionTitle>
      <div className="grid g3">
        {events.map(e => (
          <Card key={e.id} bodyClass="card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="tag tag-gold">{e.type}</span><span className="event-date">{e.date}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 16, margin: '0 0 8px' }}>{e.title}</h3>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', display: 'flex', gap: 14 }}>
              <span><Users size={12} style={{ verticalAlign: -2 }} /> {e.people} 人</span>
              <span><Clock size={12} style={{ verticalAlign: -2 }} /> {e.host}</span>
            </div>
            <button className={`btn btn-sm ${joined.includes(e.id) ? 'btn-gold' : ''}`} style={{ width: '100%', marginTop: 14 }}
              onClick={() => toggle(e.id)}>
              {joined.includes(e.id) ? '已报名 · 取消' : '报名参加'}
            </button>
          </Card>
        ))}
      </div>

      <SectionTitle>共修日程</SectionTitle>
      <Card bodyClass="">
        {[
          ['周一 20:00', '安般念静坐共修', '30 分钟'],
          ['周三 19:30', '经典研读：金刚经', '60 分钟'],
          ['周五 20:00', '慈悲禅与回向', '40 分钟'],
          ['周日 09:30', '周末共修 · 心经诵持', '60 分钟'],
        ].map(([t, n, d]) => (
          <div className="practice-item" key={t}>
            <div className="stat-icon gold" style={{ width: 34, height: 34, flexBasis: 34 }}><CalendarDays size={16} /></div>
            <div className="practice-main"><div className="practice-name">{n}</div><div className="practice-desc">{t} · {todayStr().slice(0, 5)}起</div></div>
            <span className="tag">{d}</span>
          </div>
        ))}
      </Card>
      <div className="disclaimer" style={{ marginTop: 18 }}><ShieldCheck size={16} style={{ flex: '0 0 16px', marginTop: 2 }} /><span>线上共修由具备资格的导师或机构主持；AI 不主持共修，不作印证。</span></div>
      <Toast msg={msg} />
    </>
  )
}
