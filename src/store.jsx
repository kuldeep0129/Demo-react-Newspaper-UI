import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SEED } from './seed'

const KEY = 'nexvara_news_v1'
const AUTH = 'nexvara_admin_v1'
const Ctx = createContext(null)

const load = () => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore */ }
  return SEED
}

export function NewsProvider({ children }) {
  const [news, setNews] = useState(load)
  const [admin, setAdmin] = useState(() => localStorage.getItem(AUTH) === '1')

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(news)) }
    catch (e) { alert('Storage full hai. Chhoti image use karein ya purani news delete karein.') }
  }, [news])

  const value = useMemo(() => ({
    news,
    admin,
    login: (ok) => { localStorage.setItem(AUTH, ok ? '1' : '0'); setAdmin(ok) },
    logout: () => { localStorage.removeItem(AUTH); setAdmin(false) },
    addNews: (item) => setNews((n) => [{ ...item, id: 'n' + Date.now(), createdAt: new Date().toISOString(), views: 0 }, ...n]),
    updateNews: (id, patch) => setNews((n) => n.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    deleteNews: (id) => setNews((n) => n.filter((x) => x.id !== id)),
    addView: (id) => setNews((n) => n.map((x) => (x.id === id ? { ...x, views: (x.views || 0) + 1 } : x))),
    reset: () => setNews(SEED),
  }), [news, admin])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useNews = () => useContext(Ctx)
