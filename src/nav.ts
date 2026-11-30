import {
  LayoutDashboard, Route, ScrollText, Flower2, Compass, Sparkles,
  BookOpen, Library, BookMarked, Network, ListChecks, Sunrise, Timer,
  CircleDot, NotebookPen, HeartHandshake, Bot, WandSparkles, SearchCheck,
  Users, Radio, UserRound, BarChart3, GitBranch,
  Landmark, Sun, Brain, Layers, Heart, Moon, Microscope,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type PageId =
  | 'dashboard'
  | 'routes' | 'arhat' | 'bodhisattva' | 'vajrayana'
  | 'tiantai' | 'pureland' | 'faxiang' | 'zen' | 'huayan' | 'xinmi' | 'bardo'
  | 'courses' | 'library' | 'reader' | 'graph' | 'research'
  | 'daily' | 'morning' | 'meditation' | 'chant' | 'journal' | 'vows'
  | 'ai-mentor' | 'ai-assistant' | 'ai-scripture'
  | 'community' | 'group'
  | 'profile' | 'reports' | 'lineage'
  | 'course-detail'

export interface NavItem { id: PageId; name: string; icon: LucideIcon; badge?: string }
export interface NavGroup { title: string; items: NavItem[] }

export const navGroups: NavGroup[] = [
  { title: '总览', items: [{ id: 'dashboard', name: '修行驾驶舱', icon: LayoutDashboard }] },
  {
    title: '修行主线', items: [
      { id: 'routes', name: '修行路线总图', icon: Route },
      { id: 'arhat', name: '阿罗汉道', icon: ScrollText },
      { id: 'bodhisattva', name: '大乘菩萨道', icon: Flower2 },
      { id: 'vajrayana', name: '金刚乘', icon: Sparkles },
    ],
  },
  {
    title: '汉传诸宗', items: [
      { id: 'tiantai', name: '天台宗', icon: Landmark },
      { id: 'pureland', name: '净土宗', icon: Sun },
      { id: 'faxiang', name: '法相宗', icon: Brain },
      { id: 'zen', name: '禅宗', icon: Compass },
      { id: 'huayan', name: '华严宗', icon: Layers },
    ],
  },
  {
    title: '禅净密修行', items: [
      { id: 'xinmi', name: '心密 · 心中心', icon: Heart },
    ],
  },
  {
    title: '藏传密乘高阶', items: [
      { id: 'bardo', name: '中阴成就', icon: Moon },
    ],
  },
  {
    title: '佛法学院', items: [
      { id: 'courses', name: '佛法课程', icon: BookOpen },
      { id: 'library', name: '经典图书馆', icon: Library },
      { id: 'reader', name: '经典阅读器', icon: BookMarked },
      { id: 'graph', name: '佛学知识图谱', icon: Network },
    ],
  },
  {
    title: '深度研究', items: [
      { id: 'research', name: '深度研究报告', icon: Microscope, badge: '12' },
    ],
  },
  {
    title: '修行工作台', items: [
      { id: 'daily', name: '每日功课', icon: ListChecks },
      { id: 'morning', name: '早晚课', icon: Sunrise },
      { id: 'meditation', name: '禅修计时器', icon: Timer },
      { id: 'chant', name: '念诵计数器', icon: CircleDot },
      { id: 'journal', name: '修行日志', icon: NotebookPen },
      { id: 'vows', name: '发愿回向', icon: HeartHandshake },
    ],
  },
  {
    title: 'AI 智慧', items: [
      { id: 'ai-mentor', name: 'AI 佛学导师', icon: Bot, badge: 'AI' },
      { id: 'ai-assistant', name: 'AI 修行助手', icon: WandSparkles, badge: 'AI' },
      { id: 'ai-scripture', name: 'AI 经典助手', icon: SearchCheck, badge: 'AI' },
    ],
  },
  {
    title: '共修与管理', items: [
      { id: 'community', name: '修行社区', icon: Users },
      { id: 'group', name: '共修空间', icon: Radio },
      { id: 'profile', name: '个人档案', icon: UserRound },
      { id: 'reports', name: '修行报告', icon: BarChart3 },
      { id: 'lineage', name: '师承管理', icon: GitBranch },
    ],
  },
]

export const pageTitles: Record<PageId, string> = {
  ...Object.fromEntries(navGroups.flatMap(g => g.items.map(i => [i.id, i.name]))) as Record<PageId, string>,
  'course-detail': '课程学习',
}

export type Navigate = (page: PageId) => void
