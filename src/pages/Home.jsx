import { Link } from 'react-router-dom'
import { useNews } from '../store'
import NewsCard from '../components/NewsCard'
import { CATEGORIES, STATES } from '../config'

export default function Home() {
  const { news } = useNews()
  const sorted = [...news].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const lead = sorted.find((n) => n.featured) || sorted[0]
  const rest = sorted.filter((n) => n.id !== lead?.id)
  const side = rest.slice(0, 4)
  const grid = rest.slice(4, 10)
  const popular = [...news].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5)

  if (!lead) return <div className="container empty"><h2>Abhi koi khabar nahi hai</h2><Link className="btn" to="/admin/login">Admin se khabar jodein</Link></div>

  return (
    <div className="container">
      <section className="hero">
        <Link to={'/news/' + lead.id} className="lead glass-card">
          <img src={lead.image} alt="" />
          <div className="lead-over">
            <span className="kicker light">{lead.category} <i>{lead.city}, {lead.state}</i></span>
            <h1>{lead.title}</h1>
            <p>{lead.summary}</p>
          </div>
        </Link>
        <aside className="side glass-card">
          <h3 className="sec-title">Mukhya Khabrein</h3>
          {side.map((n) => <NewsCard key={n.id} n={n} variant="compact" />)}
        </aside>
      </section>

      <section className="epaper-banner glass-card">
        <div>
          <h2>Apne shahar ka E-Newspaper padhein</h2>
          <p>State aur city chuniye, tareekh badaliye aur poora akhbaar page-wise dekhiye.</p>
        </div>
        <div className="chips">
          {Object.entries(STATES).slice(0, 4).map(([s, c]) => (
            <Link key={s} className="chip" to={`/epaper/${encodeURIComponent(s)}/${encodeURIComponent(c[0])}`}>{c[0]}</Link>
          ))}
          <Link className="btn" to="/epaper">Sabhi edition</Link>
        </div>
      </section>

      <div className="two-col">
        <section>
          <h3 className="sec-title">Taaza Samachar</h3>
          <div className="grid">{grid.map((n) => <NewsCard key={n.id} n={n} />)}</div>
        </section>
        <aside>
          <div className="glass-card pad">
            <h3 className="sec-title">Sabse Zyada Padhi Gayi</h3>
            <ol className="pop">{popular.map((n) => <li key={n.id}><Link to={'/news/' + n.id}>{n.title}</Link><small className="muted">{n.views} baar padhi gayi</small></li>)}</ol>
          </div>
          <div className="glass-card pad">
            <h3 className="sec-title">Vibhag</h3>
            <div className="chips">{CATEGORIES.map((c) => <Link key={c} className="chip" to={'/category/' + c}>{c}</Link>)}</div>
          </div>
        </aside>
      </div>
    </div>
  )
}
