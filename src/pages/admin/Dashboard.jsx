import { useMemo, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useNews } from '../../store'
import { BRAND, CATEGORIES, STATES } from '../../config'
import NewsTemplate from '../../components/NewsTemplate'
import { fmt } from '../../components/NewsCard'

const blank = () => ({ title: '', summary: '', content: '', category: CATEGORIES[0], state: 'Uttar Pradesh', city: 'Ghaziabad', image: '', caption: '', author: 'Nexvara Desk', featured: false })

// Image ko chhota karke (max 1200px) data URL banate hain taaki localStorage mein fit ho
const shrink = (file) => new Promise((res, rej) => {
  const r = new FileReader()
  r.onerror = rej
  r.onload = () => {
    const im = new Image()
    im.onerror = rej
    im.onload = () => {
      const s = Math.min(1, 1200 / im.width)
      const c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
      res(c.toDataURL('image/jpeg', 0.8))
    }
    im.src = r.result
  }
  r.readAsDataURL(file)
})

export default function Dashboard() {
  const { admin, logout, news, addNews, updateNews, deleteNews, reset } = useNews()
  const [tab, setTab] = useState('list')
  const [form, setForm] = useState(blank())
  const [editId, setEditId] = useState(null)
  const [q, setQ] = useState('')
  const [msg, setMsg] = useState('')
  const file = useRef(null)

  const stats = useMemo(() => ({ total: news.length, views: news.reduce((a, n) => a + (n.views || 0), 0), cities: new Set(news.map((n) => n.city)).size, today: news.filter((n) => new Date(n.createdAt).toDateString() === new Date().toDateString()).length }), [news])
  const list = news.filter((n) => (n.title + n.city + n.category).toLowerCase().includes(q.toLowerCase()))

  if (!admin) return <Navigate to="/admin/login" replace />

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 2500) }
  const pick = async (e) => {
    const f = e.target.files?.[0]; if (!f) return
    if (!f.type.startsWith('image/')) return flash('Sirf image file chuniye.')
    try { set('image', await shrink(f)) } catch { flash('Image load nahi ho payi.') }
  }
  const startEdit = (n) => { setForm({ ...blank(), ...n }); setEditId(n.id); setTab('form'); window.scrollTo(0, 0) }
  const startNew = () => { setForm(blank()); setEditId(null); setTab('form') }
  const save = (e) => {
    e.preventDefault()
    if (!form.image) return flash('Pehle ek image upload karein.')
    if (editId) { updateNews(editId, form); flash('Khabar update ho gayi.') }
    else { addNews(form); flash('Khabar publish ho gayi.') }
    setForm(blank()); setEditId(null); setTab('list')
  }

  return (
    <div className="admin">
      <aside className="admin-side glass">
        <div className="brand"><img src={BRAND.logo} alt="" /><span className="brand-text"><b>{BRAND.name}</b><small>Admin Panel</small></span></div>
        <button className={tab === 'list' ? 'on' : ''} onClick={() => setTab('list')}>Sabhi khabrein</button>
        <button className={tab === 'form' ? 'on' : ''} onClick={startNew}>Nayi khabar jodein</button>
        <Link to="/epaper">E-Newspaper dekhein</Link>
        <Link to="/">Website dekhein</Link>
        <button className="danger" onClick={() => { if (confirm('Saara demo data wapas pehle jaisa ho jayega. Jaari rakhein?')) { reset(); flash('Demo data reset ho gaya.') } }}>Demo data reset</button>
        <button onClick={logout}>Logout</button>
        <small className="muted">{BRAND.poweredBy}</small>
      </aside>

      <section className="admin-main">
        {msg && <div className="toast" role="status">{msg}</div>}
        <div className="stats">
          <div className="glass-card"><b>{stats.total}</b><span>Kul khabrein</span></div>
          <div className="glass-card"><b>{stats.today}</b><span>Aaj ki khabrein</span></div>
          <div className="glass-card"><b>{stats.cities}</b><span>Cities</span></div>
          <div className="glass-card"><b>{stats.views}</b><span>Kul views</span></div>
        </div>

        {tab === 'list' && (
          <div className="glass-card pad">
            <div className="row-between"><h3>Sabhi khabrein</h3><div className="row"><input className="input" placeholder="Khojein…" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn" onClick={startNew}>Nayi khabar</button></div></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Image</th><th>Sheershak</th><th>Vibhag</th><th>City</th><th>Tareekh</th><th>Views</th><th></th></tr></thead>
                <tbody>
                  {list.map((n) => (
                    <tr key={n.id}>
                      <td><img className="mini" src={n.image} alt="" /></td>
                      <td className="t">{n.title}{n.featured && <em> ★</em>}</td>
                      <td>{n.category}</td><td>{n.city}</td><td>{fmt(n.createdAt)}</td><td>{n.views || 0}</td>
                      <td className="acts"><button onClick={() => startEdit(n)}>Edit</button><button className="danger" onClick={() => confirm('Yeh khabar delete karein?') && deleteNews(n.id)}>Delete</button></td>
                    </tr>
                  ))}
                  {!list.length && <tr><td colSpan="7" className="muted">Koi khabar nahi mili.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'form' && (
          <div className="editor">
            <form className="glass-card pad form" onSubmit={save}>
              <h3>{editId ? 'Khabar edit karein' : 'Nayi khabar'}</h3>
              <label>Sheershak<input required value={form.title} onChange={(e) => set('title', e.target.value)} /></label>
              <label>Sankshipt vivaran<input value={form.summary} onChange={(e) => set('summary', e.target.value)} /></label>
              <div className="two">
                <label>Vibhag<select value={form.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
                <label>Lekhak<input value={form.author} onChange={(e) => set('author', e.target.value)} /></label>
              </div>
              <div className="two">
                <label>State<select value={form.state} onChange={(e) => { set('state', e.target.value); set('city', STATES[e.target.value][0]) }}>{Object.keys(STATES).map((s) => <option key={s}>{s}</option>)}</select></label>
                <label>City<select value={form.city} onChange={(e) => set('city', e.target.value)}>{STATES[form.state].map((c) => <option key={c}>{c}</option>)}</select></label>
              </div>
              <label>Image
                <div className="upload" onClick={() => file.current.click()}>
                  {form.image ? <img src={form.image} alt="" /> : <span>Image chunne ke liye yahan click karein</span>}
                </div>
                <input ref={file} type="file" accept="image/*" hidden onChange={pick} />
              </label>
              <label>Image caption<input value={form.caption} onChange={(e) => set('caption', e.target.value)} /></label>
              <label>Poora samachar<textarea required rows="9" value={form.content} onChange={(e) => set('content', e.target.value)} placeholder="Paragraph alag karne ke liye ek khaali line chhodein." /></label>
              <label className="check"><input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} /> Home page ki mukhya khabar banayein</label>
              <div className="row"><button className="btn">{editId ? 'Update karein' : 'Publish karein'}</button><button type="button" className="btn ghost" onClick={() => setTab('list')}>Cancel</button></div>
            </form>
            <div className="glass-card pad preview">
              <h3>Template preview</h3>
              <NewsTemplate n={form} />
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
