import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useNews } from '../store'
import NewsTemplate from '../components/NewsTemplate'
import NewsCard from '../components/NewsCard'

export default function Article() {
  const { id } = useParams()
  const { news, addView } = useNews()
  const n = news.find((x) => x.id === id)
  useEffect(() => { if (n) addView(id) /* eslint-disable-next-line */ }, [id])
  if (!n) return <div className="container empty"><h2>Khabar nahi mili</h2><Link className="btn" to="/">Home par jaayein</Link></div>
  const related = news.filter((x) => x.id !== id && (x.category === n.category || x.state === n.state)).slice(0, 3)
  const share = () => navigator.share ? navigator.share({ title: n.title, url: location.href }) : navigator.clipboard.writeText(location.href).then(() => alert('Link copy ho gaya'))
  return (
    <div className="container narrow">
      <div className="glass-card pad"><NewsTemplate n={n} />
        <div className="actions"><button className="btn" onClick={share}>Share karein</button><button className="btn ghost" onClick={() => window.print()}>Print</button></div>
      </div>
      {related.length > 0 && <><h3 className="sec-title">Ye bhi padhein</h3><div className="grid">{related.map((r) => <NewsCard key={r.id} n={r} />)}</div></>}
    </div>
  )
}
