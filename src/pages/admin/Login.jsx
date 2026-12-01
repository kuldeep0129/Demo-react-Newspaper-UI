import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ADMIN, BRAND } from '../../config'
import { useNews } from '../../store'

export default function Login() {
  const { admin, login } = useNews()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  if (admin) return <Navigate to="/admin" replace />
  const submit = (e) => {
    e.preventDefault()
    if (email.trim().toLowerCase() === ADMIN.email && pw === ADMIN.password) { login(true); nav('/admin') }
    else setErr('Email ya password galat hai. Dobara koshish karein.')
  }
  return (
    <div className="login-page">
      <form className="login glass-card" onSubmit={submit}>
        <img src={BRAND.logo} alt={BRAND.name} />
        <h2>Admin Login</h2>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@nexvara.com" required autoFocus /></label>
        <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" required /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn block">Login karein</button>
        <p className="hint">Demo: {ADMIN.email} / {ADMIN.password}</p>
        <Link to="/" className="muted">← Website par wapas jaayein</Link>
        <small className="muted">{BRAND.poweredBy}</small>
      </form>
    </div>
  )
}
