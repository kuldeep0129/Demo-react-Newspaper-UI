import { Link } from 'react-router-dom'

export const fmt = (iso) => new Date(iso).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function NewsCard({ n, variant = 'card' }) {
  return (
    <Link to={'/news/' + n.id} className={'ncard ' + variant}>
      <div className="thumb"><img src={n.image} alt="" loading="lazy" /></div>
      <div className="ncard-body">
        <span className="kicker">{n.category} <i>{n.city}</i></span>
        <h3>{n.title}</h3>
        {variant !== 'compact' && <p>{n.summary}</p>}
        <small className="muted">{fmt(n.createdAt)}</small>
      </div>
    </Link>
  )
}
