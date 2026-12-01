import { Link } from 'react-router-dom'
import { BRAND, CATEGORIES } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand light"><img src={BRAND.logo} alt="" /><span className="brand-text"><b>{BRAND.name}</b><small>{BRAND.tagline}</small></span></div>
          <p className="muted">Sach, spasht aur samay par. Desh aur aapke shahar ki khabrein, ab E-Newspaper ke saath.</p>
        </div>
        <div><h4>Vibhag</h4>{CATEGORIES.slice(0, 6).map((c) => <Link key={c} to={'/category/' + c}>{c}</Link>)}</div>
        <div><h4>E-Newspaper</h4><Link to="/epaper">Aaj ka edition</Link><Link to="/epaper/Uttar%20Pradesh/Ghaziabad">Ghaziabad</Link><Link to="/epaper/Delhi/New%20Delhi">New Delhi</Link><Link to="/epaper/Maharashtra/Mumbai">Mumbai</Link></div>
        <div><h4>Sampark</h4><Link to="/admin/login">Admin Login</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {BRAND.name}. Sarvadhikar surakshit.</span><span>{BRAND.poweredBy}</span></div>
    </footer>
  )
}
