import { useState } from 'react'
import { Bell, Menu, X, Search, ChevronRight } from 'lucide-react'
import { navGroups, pageTitles, type PageId, type Navigate } from './nav'
import { todayStr, useToast } from './store'
import { Toast } from './components/common'

import { Dashboard } from './pages/Dashboard'
import { RoutesPage, ArhatPage, BodhisattvaPage, VajrayanaPage, TiantaiPage, PureLandPage, FaxiangPage, ZenPage, HuayanPage, XinmiPage, BardoPage } from './pages/Paths'
import { CoursesPage, LibraryPage, ReaderPage, GraphPage } from './pages/Learning'
import { ResearchPage } from './pages/Research'
import { CourseDetailPage } from './pages/CourseDetail'
import { DailyPage, MorningPage, MeditationPage, ChantPage, JournalPage, VowsPage } from './pages/Practice'
import { AIMentorPage, AIAssistantPage, AIScripturePage } from './pages/Intelligence'
import { CommunityPage, GroupPage } from './pages/Community'
import { ProfilePage, ReportsPage, LineagePage } from './pages/Manage'

export default function App() {
  const [page, setPage] = useState<PageId>(() => {
    const p = new URLSearchParams(window.location.search).get('page')
    const ids = [...navGroups.flatMap(g => g.items).map(i => i.id), 'course-detail']
    return (p && ids.includes(p as PageId) ? p : 'dashboard') as PageId
  })
  const [drawer, setDrawer] = useState(false)
  const [query, setQuery] = useState('')
  const { msg, toast } = useToast()

  const navigate: Navigate = (id) => {
    setPage(id)
    setDrawer(false)
    const url = new URL(window.location.href)
    url.searchParams.set('page', id)
    window.history.replaceState({}, '', url)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter' || !query.trim()) return
    const q = query.trim().toLowerCase()
    const found = navGroups.flatMap(g => g.items).find(i => i.name.toLowerCase().includes(q))
    if (found) { navigate(found.id); toast(`已前往：${found.name}`) }
    else toast(`未找到与「${query}」相关的页面`)
    setQuery('')
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={navigate} />
      case 'routes': return <RoutesPage onNavigate={navigate} />
      case 'arhat': return <ArhatPage onNavigate={navigate} />
      case 'bodhisattva': return <BodhisattvaPage onNavigate={navigate} />
      case 'vajrayana': return <VajrayanaPage onNavigate={navigate} />
      case 'tiantai': return <TiantaiPage onNavigate={navigate} />
      case 'pureland': return <PureLandPage onNavigate={navigate} />
      case 'faxiang': return <FaxiangPage onNavigate={navigate} />
      case 'zen': return <ZenPage onNavigate={navigate} />
      case 'huayan': return <HuayanPage onNavigate={navigate} />
      case 'xinmi': return <XinmiPage onNavigate={navigate} />
      case 'bardo': return <BardoPage onNavigate={navigate} />
      case 'courses': return <CoursesPage onNavigate={navigate} />
      case 'course-detail': return <CourseDetailPage onNavigate={navigate} />
      case 'library': return <LibraryPage onNavigate={navigate} />
      case 'reader': return <ReaderPage onNavigate={navigate} />
      case 'graph': return <GraphPage onNavigate={navigate} />
      case 'research': return <ResearchPage onNavigate={navigate} />
      case 'daily': return <DailyPage onNavigate={navigate} />
      case 'morning': return <MorningPage onNavigate={navigate} />
      case 'meditation': return <MeditationPage onNavigate={navigate} />
      case 'chant': return <ChantPage onNavigate={navigate} />
      case 'journal': return <JournalPage onNavigate={navigate} />
      case 'vows': return <VowsPage onNavigate={navigate} />
      case 'ai-mentor': return <AIMentorPage onNavigate={navigate} />
      case 'ai-assistant': return <AIAssistantPage onNavigate={navigate} />
      case 'ai-scripture': return <AIScripturePage onNavigate={navigate} />
      case 'community': return <CommunityPage onNavigate={navigate} />
      case 'group': return <GroupPage onNavigate={navigate} />
      case 'profile': return <ProfilePage onNavigate={navigate} />
      case 'reports': return <ReportsPage onNavigate={navigate} />
      case 'lineage': return <LineagePage onNavigate={navigate} />
    }
  }

  return (
    <div className="app">
      {drawer && <div className="overlay" onClick={() => setDrawer(false)} />}
      <aside className={`sidebar ${drawer ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-seal">佛</div>
          <div>
            <div className="brand-name">佛门修行工作台</div>
            <div className="brand-en">Buddhist Practice OS</div>
          </div>
        </div>
        <nav className="nav">
          {navGroups.map(group => (
            <div className="nav-group" key={group.title}>
              <div className="nav-group-title">{group.title}</div>
              {group.items.map(item => {
                const Icon = item.icon
                return (
                  <button key={item.id}
                    className={`nav-item ${page === item.id ? 'active' : ''}`}
                    onClick={() => navigate(item.id)}>
                    <Icon size={17} />
                    <span>{item.name}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="motto">以戒为基 · 以定为本 · 以慧为灯</div>
          <div>自觉觉他 · 自利利他</div>
          <div style={{ marginTop: 8, fontSize: 10 }}>概念演示系统 · 数据仅存于本地</div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setDrawer(v => !v)} aria-label="菜单">
            {drawer ? <X size={18} /> : <Menu size={18} />}
          </button>
          <div>
            <div className="topbar-title">{pageTitles[page]}</div>
            <div className="topbar-date">{todayStr()} · 一日一修，一念一觉</div>
          </div>
          <div className="topbar-spacer" />
          <div className="topbar-search">
            <Search size={15} />
            <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={onSearch}
              placeholder="搜索页面，按 Enter 跳转" />
          </div>
          <button className="icon-btn" onClick={() => toast('暂无新消息')} aria-label="通知"><Bell size={17} /></button>
          <button className="user-chip" onClick={() => navigate('profile')} style={{ border: 'none', background: 'none' }}>
            <div className="avatar">修</div>
            <div style={{ textAlign: 'left' }}>
              <div className="user-name">修行者</div>
              <div className="user-level">学习者 · Lv.3</div>
            </div>
            <ChevronRight size={14} color="#8c9084" />
          </button>
        </header>
        <main className="content">
          <div className="page" key={page}>{renderPage()}</div>
        </main>
      </div>
      <Toast msg={msg} />
    </div>
  )
}
