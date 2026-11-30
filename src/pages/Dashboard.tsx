import { useState } from 'react'
import {
  Check, Clock, Flame, BookOpen, Heart, ChevronRight,
  ScrollText, Flower2, Compass, Sparkles, Award, Landmark, Sun, Brain, Layers, Moon,
} from 'lucide-react'
import type { Navigate } from '../nav'
import { dailyPlan, growthMetrics, paths, gongans, courses } from '../data/content'
import { researchReports } from '../data/research'
import { KEYS, useLocalStorage, useToast, dateKey } from '../store'
import { SectionTitle, Ring, Progress, Card, Toast } from '../components/common'

export function Dashboard({ onNavigate }: { onNavigate: Navigate }) {
  const [completed, setCompleted] = useLocalStorage<string[]>(KEYS.completed, ['p1', 'p2'])
  const [meditations] = useLocalStorage<{ id: string; date: string; minutes: number }[]>(KEYS.meditation, [])
  const [, setCurrent] = useLocalStorage(KEYS.currentCourse, 'c1')
  const { msg, toast } = useToast()

  const today = meditations.filter(m => m.date === dateKey()).reduce((s, m) => s + m.minutes, 0)
  const sitMinutes = 30 + today
  const done = completed.length
  const toggle = (id: string) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    toast(completed.includes(id) ? '已取消完成标记' : '功课完成，随喜功德')
  }

  const pathIcons = [ScrollText, Flower2, Sparkles, Landmark, Sun, Brain, Compass, Layers, Heart, Moon]

  // 从各体系各选一门代表课，避免首页只显示入门课程
  const featuredIds = ['c1', 'c4', 'c7', 'c19', 'c21', 'c27', 'c30']
  const featured = featuredIds.map(id => courses.find(c => c.id === id)).filter(Boolean)

  return (
    <>
      <div className="hero">
        <div className="hero-eyebrow">佛门修行工作台 · 每日修行</div>
        <h1 className="hero-title">明心 · 修慧 · 利生</h1>
        <div className="hero-sub">一日一修，一念一觉。以戒为师，以慧为灯。愿今日所行，皆为利益众生之因。</div>
        <div className="hero-meta">
          <div className="hero-meta-item"><span className="n">{sitMinutes}</span><span className="l">静坐分钟</span></div>
          <div className="hero-meta-item"><span className="n">2</span><span className="l">经典学习</span></div>
          <div className="hero-meta-item"><span className="n">{completed.includes('p4') ? 1 : 0}</span><span className="l">今日善行</span></div>
          <div className="hero-meta-item"><span className="n">{done}/6</span><span className="l">今日进度</span></div>
        </div>
        <div className="hero-badge">概念界面示意 · 数据仅存于本地</div>
      </div>

      <div className="grid g-side">
        <div>
          <SectionTitle more="查看全部" onMore={() => onNavigate('daily')}>今日修行计划</SectionTitle>
          <Card extra={<span style={{ color: 'var(--jade)', fontWeight: 600 }}>{done} / 6 已完成</span>} bodyClass="">
            <div style={{ padding: '0 20px 14px' }}><Progress value={(done / 6) * 100} /></div>
            {dailyPlan.map(item => {
              const isDone = completed.includes(item.id)
              return (
                <div className={`practice-item ${isDone ? 'done' : ''}`} key={item.id}>
                  <button className={`checkbox ${isDone ? 'checked' : ''}`} onClick={() => toggle(item.id)} aria-label="完成">
                    <Check size={13} strokeWidth={3} />
                  </button>
                  <div className="practice-main">
                    <div className="practice-name">{item.name}</div>
                    <div className="practice-desc">{item.desc}</div>
                  </div>
                  <span className="tag tag-gold">{item.metric}</span>
                  <span className="practice-time"><Clock size={11} style={{ verticalAlign: -2, marginRight: 3 }} />{item.time}</span>
                </div>
              )
            })}
          </Card>

          <SectionTitle>六项成长指标</SectionTitle>
          <Card extra="仅用于个人反思，非证量标准">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
              {growthMetrics.map(m => (
                <div key={m.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Ring value={m.value} size={92} stroke={8} color={m.color} center={<span style={{ fontFamily: 'var(--font-serif)' }}>{m.name}</span>} />
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4, textAlign: 'center' }}>{m.desc.split(' · ')[0]}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: '10px 14px', background: 'var(--surface-2)', borderRadius: 9, fontSize: 11, color: 'var(--ink-3)' }}>
              这些指标仅用于个人学习与行为反思，不作为修行证量或果位的量化标准。
            </div>
          </Card>
        </div>

        <div>
          <SectionTitle>十大修行体系</SectionTitle>
          <div className="grid" style={{ gap: 10 }}>
            {paths.map((p, i) => {
              const Icon = pathIcons[i]
              return (
                <button key={p.key} className="card card-pad" onClick={() => onNavigate(p.key)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', transition: '.18s' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: p.bg, color: p.color, display: 'grid', placeItems: 'center', flex: '0 0 38px' }}>
                    <Icon size={19} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{p.stages.length} 阶次第</div>
                  </div>
                  <ChevronRight size={15} color="#b0a893" />
                </button>
              )
            })}
          </div>

          <SectionTitle>今日法语</SectionTitle>
          <Card bodyClass="card-pad" className="" >
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 15, lineHeight: 1.9, color: 'var(--ink)', marginBottom: 12 }}>
              「{gongans[2].text.split('。').slice(-2).join('。')}」
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>— {gongans[2].title}</div>
            <button className="btn btn-sm btn-ghost" style={{ marginTop: 12, paddingLeft: 0 }} onClick={() => onNavigate('reader')}>
              读经典原文 <ChevronRight size={13} />
            </button>
          </Card>

          <SectionTitle more="全部报告" onMore={() => onNavigate('research')}>深度研究</SectionTitle>
          <Card bodyClass="">
            {researchReports.filter(r => ['r1', 'r4', 'r5'].includes(r.id)).map(r => (
              <button key={r.id} onClick={() => {
                const url = new URL(window.location.href)
                url.searchParams.set('page', 'research')
                url.searchParams.set('report', r.id)
                window.history.replaceState({}, '', url)
                onNavigate('research')
              }}
                style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid var(--line)', background: 'none', textAlign: 'left' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: r.color, color: r.ink, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 17 }}>{r.glyph}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{r.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{r.tradition} · {r.chapters} 章</div>
                </div>
                <ChevronRight size={14} color="#b0a893" />
              </button>
            ))}
          </Card>

          <SectionTitle>今日推荐课程 <span style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 400 }}>· 覆盖各修行体系</span></SectionTitle>
          <Card bodyClass="">
            {featured.map(c => (
              <button key={c!.id} onClick={() => {
                setCurrent(c!.id)
                const url = new URL(window.location.href)
                url.searchParams.set('page', 'course-detail')
                url.searchParams.set('course', c!.id)
                window.history.replaceState({}, '', url)
                onNavigate('course-detail')
              }}
                style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid var(--line)', background: 'none', textAlign: 'left' }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: c!.color, color: c!.glyphColor, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: 17 }}>{c!.glyph}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{c!.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{c!.path} · {c!.lessons} 课</div>
                </div>
                <ChevronRight size={14} color="#b0a893" />
              </button>
            ))}
          </Card>

          <SectionTitle>学习等级</SectionTitle>
          <Card bodyClass="card-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--gold-bg)', color: 'var(--gold)', display: 'grid', placeItems: 'center' }}><Award size={21} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>学习者 · Lv.3</div>
                <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>距「实践者」还需 12 天稳定日课</div>
              </div>
            </div>
            <div style={{ marginTop: 14 }}><Progress value={64} gold /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--ink-3)', marginTop: 6 }}>
              <span><Flame size={11} style={{ verticalAlign: -1 }} /> 连续 12 天</span><span>64%</span>
            </div>
          </Card>
        </div>
      </div>
      <Toast msg={msg} />
    </>
  )
}
