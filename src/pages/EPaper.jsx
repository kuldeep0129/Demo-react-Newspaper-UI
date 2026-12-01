import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useNews } from '../store'
import { BRAND, STATES } from '../config'
import NewsTemplate from '../components/NewsTemplate'

const dkey = (iso) => new Date(iso).toLocaleDateString('en-CA')
const PER_PAGE = 5

function buildPages(news, state, city, date) {
  const day = news.filter((n) => dkey(n.createdAt) === date)
  const rank = (n) => (n.city === city ? 0 : n.state === state ? 1 : 2)
  const ordered = [...day].sort((a, b) => rank(a) - rank(b) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  const pages = []
  for (let i = 0; i < ordered.length; i += PER_PAGE) pages.push(ordered.slice(i, i + PER_PAGE))
  return pages
}

function PageView({ items, no, total, city, date, onOpen }) {
  const [lead, ...rest] = items
  const long = new Date(date).toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="paper-page">
      <div className="paper-mast">
        <img src={BRAND.logo} alt="" />
        <div className="paper-title"><b>{BRAND.name} Samachar</b><span>{city} Edition</span></div>
        <div className="paper-date"><span>{long}</span><span>Prishth {no} / {total}</span></div>
      </div>
      {lead && (
        <button className="paper-lead" onClick={() => onOpen(lead)}>
          <img src={lead.image} alt="" />
          <div><span className="kicker">{lead.category} <i>{lead.city}</i></span><h2>{lead.title}</h2><p>{lead.content.split(/\n{2,}/)[0]}</p></div>
        </button>
      )}
      <div className="paper-cols">
        {rest.map((n) => (
          <button key={n.id} className="paper-item" onClick={() => onOpen(n)}>
            <img src={n.image} alt="" />
            <span className="kicker">{n.category} <i>{n.city}</i></span>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
          </button>
        ))}
      </div>
      <div className="paper-foot"><span>{BRAND.poweredBy}</span><span>{city} · {no}</span></div>
    </div>
  )
}

export default function EPaper() {
  const params = useParams()
  const nav = useNavigate()
  const { news } = useNews()
  const state = params.state ? decodeURIComponent(params.state) : 'Uttar Pradesh'
  const city = params.city ? decodeURIComponent(params.city) : STATES[state]?.[0] || 'Ghaziabad'

  const dates = useMemo(() => [...new Set(news.map((n) => dkey(n.createdAt)))].sort().reverse(), [news])
  const [date, setDate] = useState(dates[0] || dkey(new Date().toISOString()))
  const [pageNo, setPageNo] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [open, setOpen] = useState(null)
  const [thumbs, setThumbs] = useState(true)
  const wrap = useRef(null)

  const pages = useMemo(() => buildPages(news, state, city, date), [news, state, city, date])
  useEffect(() => { setPageNo(0) }, [state, city, date])

  const fullscreen = () => { const el = wrap.current; if (!document.fullscreenElement) el?.requestFullscreen?.(); else document.exitFullscreen?.() }
  const step = (d) => { const i = dates.indexOf(date) + d; if (dates[i]) setDate(dates[i]) }
  const share = () => navigator.share ? navigator.share({ title: `${BRAND.name} ${city} E-Paper`, url: location.href }) : navigator.clipboard.writeText(location.href).then(() => alert('Link copy ho gaya'))
  const go = (s, c) => nav(`/epaper/${encodeURIComponent(s)}/${encodeURIComponent(c)}`)

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowRight') setPageNo((p) => Math.min(p + 1, pages.length - 1))
      if (e.key === 'ArrowLeft') setPageNo((p) => Math.max(p - 1, 0))
    }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [pages.length])

  return (
    <div className="container epaper">
      <div className="ep-head glass-card pad">
        <div className="ep-pick">
          <label>State
            <select value={state} onChange={(e) => go(e.target.value, STATES[e.target.value][0])}>{Object.keys(STATES).map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label>City
            <select value={city} onChange={(e) => go(state, e.target.value)}>{(STATES[state] || []).map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label>Tareekh
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
        </div>
        <div className="ep-tools">
          <button className="btn ghost small" onClick={() => step(1)} disabled={dates.indexOf(date) >= dates.length - 1}>Pichhla</button>
          <button className="btn ghost small" onClick={() => step(-1)} disabled={dates.indexOf(date) <= 0}>Agla</button>
          <button className="btn small" onClick={() => setDate(dates[0])}>Aaj ka edition</button>
        </div>
      </div>

      <div className="ep-bar glass">
        <div className="group">
          <button onClick={() => setThumbs((v) => !v)} aria-pressed={thumbs}>Prishth soochi</button>
          <button onClick={() => setPageNo((p) => Math.max(p - 1, 0))} disabled={pageNo === 0} aria-label="Pichhla prishth">‹</button>
          <span className="pg">{pages.length ? pageNo + 1 : 0} / {pages.length}</span>
          <button onClick={() => setPageNo((p) => Math.min(p + 1, pages.length - 1))} disabled={pageNo >= pages.length - 1} aria-label="Agla prishth">›</button>
        </div>
        <div className="group">
          <button onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(1)))} aria-label="Zoom out">−</button>
          <span className="pg">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(2, +(z + 0.2).toFixed(1)))} aria-label="Zoom in">+</button>
          <button onClick={() => setZoom(1)}>Reset</button>
        </div>
        <div className="group">
          <button onClick={share}>Share</button>
          <button onClick={() => window.print()}>Print / PDF</button>
          <button onClick={fullscreen}>Fullscreen</button>
        </div>
      </div>

      <div className="ep-stage" ref={wrap}>
        {thumbs && pages.length > 0 && (
          <aside className="ep-thumbs">
            {pages.map((p, i) => (
              <button key={i} className={'thumb-pg' + (i === pageNo ? ' on' : '')} onClick={() => setPageNo(i)}>
                <img src={p[0].image} alt="" /><span>Prishth {i + 1}</span>
              </button>
            ))}
          </aside>
        )}
        <div className="ep-view">
          {pages.length ? (
            <div className="ep-zoom" style={{ '--z': zoom }}>
              <PageView items={pages[pageNo]} no={pageNo + 1} total={pages.length} city={city} date={date} onOpen={setOpen} />
            </div>
          ) : (
            <div className="empty glass-card">
              <h3>{city} ka is tareekh ka edition upload nahi hua</h3>
              <p className="muted">Doosri tareekh chuniye.</p>
              <div className="chips">{dates.map((d) => <button key={d} className="chip" onClick={() => setDate(d)}>{new Date(d).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short' })}</button>)}</div>
            </div>
          )}
        </div>
      </div>

      {open && (
        <div className="modal" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="modal-in glass-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpen(null)} aria-label="Band karein">×</button>
            <NewsTemplate n={open} />
          </div>
        </div>
      )}
    </div>
  )
}
