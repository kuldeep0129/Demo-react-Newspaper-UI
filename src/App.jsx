import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Article from './pages/Article'
import Listing from './pages/Listing'
import EPaper from './pages/EPaper'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  return (
    <div className="app">
      <div className="bg-blobs" aria-hidden="true"><i /><i /><i /></div>
      <ScrollTop />
      {!isAdmin && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news/:id" element={<Article />} />
          <Route path="/category/:name" element={<Listing mode="category" />} />
          <Route path="/state/:state" element={<Listing mode="state" />} />
          <Route path="/state/:state/:city" element={<Listing mode="city" />} />
          <Route path="/search" element={<Listing mode="search" />} />
          <Route path="/epaper" element={<EPaper />} />
          <Route path="/epaper/:state/:city" element={<EPaper />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="*" element={<div className="container empty"><h2>Page nahi mila</h2></div>} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </div>
  )
}
