import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useNews } from '../store'
import NewsCard from '../components/NewsCard'

export default function Listing({ mode }) {
  const p = useParams()
  const [sp] = useSearchParams()
  const { news } = useNews()
  const q = (sp.get('q') || '').toLowerCase()
  let title = '', list = news
  if (mode === 'category') { title = p.name; list = news.filter((n) => n.category === p.name) }
  if (mode === 'state') { title = p.state; list = news.filter((n) => n.state === p.state) }
  if (mode === 'city') { title = `${p.city}, ${p.state}`; list = news.filter((n) => n.city === p.city && n.state === p.state) }
  if (mode === 'search') { title = `"${sp.get('q') || ''}" ke natije`; list = news.filter((n) => (n.title + n.summary + n.content + n.city).toLowerCase().includes(q)) }
  list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return (
    <div className="container">
      <h2 className="page-title">{title}</h2>
      {list.length ? <div className="grid">{list.map((n) => <NewsCard key={n.id} n={n} />)}</div>
        : <div className="empty glass-card"><h3>Is vibhag mein abhi koi khabar nahi</h3><Link to="/" className="btn">Home par jaayein</Link></div>}
    </div>
  )
}
