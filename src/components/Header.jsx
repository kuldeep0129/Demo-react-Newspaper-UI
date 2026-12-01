import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BRAND, CATEGORIES, STATES } from '../config'
import { useNews } from '../store'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  const [q, setQ] = useState('')
  const [sticky, setSticky] = useState(false)
  const nav = useNavigate()
  const { news, admin } = useNews()
  const today = new Date().toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  useEffect(() => {
    const f = () => setSticky(window.scrollY > 60)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const go = () => { setOpen(false); setMega(false) }
  const submit = (e) => { e.preventDefault(); if (q.trim()) { nav('/search?q=' + encodeURIComponent(q.trim())); go() } }
  const latest = news.slice(0, 6)

  return (
    <header className={'site-header' + (sticky ? ' is-sticky' : '')}>
      <div className="topbar">
        <div className="container topbar-in">
          <span>{today}</span>
          <span className="topbar-links">
            <Link to={admin ? '/admin' : '/admin/login'}>{admin ? 'Admin Dashboard' : 'Admin Login'}</Link>
          </span>
        </div>
      </div>

      <div className="glass nav-wrap">
        <div className="container nav">
          <Link to="/" className="brand" onClick={go}>
            <img src={BRAND.logo} alt={BRAND.name + ' logo'} />
            <span className="brand-text"><b>{BRAND.name}</b><small>{BRAND.tagline}</small></span>
          </Link>

          <nav className={'menu' + (open ? ' open' : '')} aria-label="Main">
            <NavLink to="/" end onClick={go}>Home</NavLink>
            {CATEGORIES.slice(0, 5).map((c) => (
              <NavLink key={c} to={'/category/' + c} onClick={go}>{c}</NavLink>
            ))}
            <div className={'mega-wrap' + (mega ? ' show' : '')} onMouseLeave={() => setMega(false)}>
              <button className="epaper-btn" onMouseEnter={() => setMega(true)} onClick={() => setMega((v) => !v)} aria-expanded={mega}>
                <span className="dot" /> E-Newspaper <i className="caret">▾</i>
              </button>
              <div className="mega glass">
                <div className="mega-head">
                  <b>State aur City ke anusaar E-Newspaper padhein</b>
                  <Link to="/epaper" onClick={go} className="btn small">Aaj ka edition</Link>
                </div>
                <div className="mega-grid">
                  {Object.entries(STATES).map(([s, cities]) => (
                    <div key={s} className="mega-col">
                      <h4>{s}</h4>
                      {cities.map((c) => (
                        <Link key={c} to={`/epaper/${encodeURIComponent(s)}/${encodeURIComponent(c)}`} onClick={go}>{c}</Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <form className="search" onSubmit={submit} role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Khabar khojein…" aria-label="Search" />
            <button aria-label="Search">⌕</button>
          </form>
          <button className="burger" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}><span /><span /><span /></button>
        </div>
      </div>

      <div className="ticker">
        <div className="container ticker-in">
          <b className="ticker-tag">Taaza Khabar</b>
          <div className="ticker-run"><div>{[...latest, ...latest].map((n, i) => <Link key={i} to={'/news/' + n.id}>{n.title}</Link>)}</div></div>
        </div>
      </div>
    </header>
  )
}
