import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

export function PageHeader({ kicker, title, desc, actions }: {
  kicker?: string; title: string; desc?: string; actions?: ReactNode
}) {
  return (
    <div className="page-head">
      {kicker && <div className="page-kicker">{kicker}</div>}
      <h1 className="page-title">{title}</h1>
      {desc && <p className="page-desc">{desc}</p>}
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

export function SectionTitle({ children, more, onMore }: {
  children: ReactNode; more?: string; onMore?: () => void
}) {
  return (
    <div className="section-head">
      <h2 className="section-title">{children}</h2>
      {more && <button className="section-more" onClick={onMore}>{more} <ChevronRight size={14} /></button>}
    </div>
  )
}

export function StatCard({ icon: Icon, value, label, tone = 'jade' }: {
  icon: LucideIcon; value: ReactNode; label: string; tone?: 'jade' | 'gold' | 'red'
}) {
  return (
    <div className="card stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  )
}

export function Ring({ value, size = 108, stroke = 9, color = '#3f7868', track = '#eae4d6', center, sub }: {
  value: number; size?: number; stroke?: number; color?: string; track?: string; center?: ReactNode; sub?: string
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c * (1 - Math.min(100, Math.max(0, value)) / 100)
  return (
    <div className="metric-ring">
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset .6s ease' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: size > 120 ? 30 : 21, fontWeight: 600, lineHeight: 1.1 }}>{center ?? `${value}%`}</div>
          {sub && <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{sub}</div>}
        </div>
      </div>
    </div>
  )
}

export function Card({ title, extra, children, bodyClass = '', className = '' }: {
  title?: ReactNode; extra?: ReactNode; children: ReactNode; bodyClass?: string; className?: string
}) {
  return (
    <div className={`card ${className}`}>
      {title && <div className="card-head"><h3 className="card-title">{title}</h3>{extra && <span className="card-sub">{extra}</span>}</div>}
      <div className={bodyClass || 'card-pad'}>{children}</div>
    </div>
  )
}

export function Progress({ value, gold = false }: { value: number; gold?: boolean }) {
  return (
    <div className={`progress ${gold ? 'progress-gold' : ''}`}>
      <div className="progress-bar" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export function Empty({ text = '暂无记录' }: { text?: string }) {
  return <div className="empty">{text}</div>
}

export function LevelBadge({ level }: { level: string }) {
  return <span className="tag tag-gold">{level}</span>
}

export function Toast({ msg }: { msg: string }) {
  if (!msg) return null
  return <div className="toast"><span style={{ color: '#d9b978' }}>◆</span>{msg}</div>
}
