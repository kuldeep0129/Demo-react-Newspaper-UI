import { BRAND } from '../config'
import { fmt } from './NewsCard'

// Ek hi template: admin preview, article page aur e-paper clip sab isi se render hote hain
export default function NewsTemplate({ n }) {
  const paras = (n.content || '').split(/\n{2,}/).filter(Boolean)
  return (
    <article className="tpl">
      <div className="tpl-meta"><span className="kicker">{n.category || 'Vibhag'} <i>{n.city || 'City'}, {n.state || 'State'}</i></span></div>
      <h1>{n.title || 'Samachar ka sheershak yahan dikhega'}</h1>
      {n.summary && <p className="tpl-sum">{n.summary}</p>}
      <div className="tpl-by"><b>{n.author || 'Nexvara Desk'}</b><span>{n.createdAt ? fmt(n.createdAt) : fmt(new Date().toISOString())}</span><span>{BRAND.name} Samachar</span></div>
      {n.image && <figure><img src={n.image} alt={n.title} /><figcaption>{n.caption || n.title}</figcaption></figure>}
      <div className="tpl-body">
        {paras.length ? paras.map((p, i) => <p key={i} className={i === 0 ? 'dropcap' : ''}>{p}</p>) : <p className="muted">Yahan aapka content dikhega…</p>}
      </div>
    </article>
  )
}
