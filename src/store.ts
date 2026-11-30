import { useCallback, useEffect, useRef, useState } from 'react'

/** 本地持久化 state —— 演示数据保存在浏览器中
 *  注意：写入必须同步完成。若依赖 useEffect 异步写入，在「设置值后立即切换页面」的场景下
 *  （如从课程列表点进课程详情），源组件卸载会使 effect 来不及执行，目标组件读到旧值。 */
export function useLocalStorage<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  const ref = useRef(value)

  const set = useCallback((v: T | ((prev: T) => T)) => {
    const next = typeof v === 'function' ? (v as (prev: T) => T)(ref.current) : v
    ref.current = next
    try {
      window.localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* 忽略隐私模式等写入失败 */
    }
    setValue(next)
  }, [key])

  return [value, set]
}

/** 全局存储键 */
export interface MeditationRecord { id: string; date: string; mode: string; minutes: number; note?: string }
export interface JournalEntry { id: string; date: string; title: string; content: string; mood: string }
export interface VowEntry { id: string; date: string; type: string; content: string }
export interface ChantRecord { id: string; date: string; name: string; count: number }

export const KEYS = {
  completed: 'bpo:completed-tasks',
  meditation: 'bpo:meditation-records',
  chant: 'bpo:chant-records',
  journals: 'bpo:journals',
  vows: 'bpo:vows',
  merit: 'bpo:merit-log',
  favorites: 'bpo:favorite-courses',
  likes: 'bpo:post-likes',
  level: 'bpo:level',
  profile: 'bpo:profile',
  selectedScripture: 'bpo:selected-scripture',
  notes: 'bpo:reader-notes',
  currentCourse: 'bpo:current-course',
}

export function useToast() {
  const [msg, setMsg] = useState('')
  const timer = useCallback((text: string) => {
    setMsg(text)
    window.setTimeout(() => setMsg(''), 2400)
  }, [])
  return { msg, toast: timer }
}

export function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

export function dateKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
