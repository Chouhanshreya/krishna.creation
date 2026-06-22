import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Products from './components/Products'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [activePage, setActivePage] = useState('home')

  const navigate = (page) => {
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} navigate={navigate} />
      <main style={{ flex: 1 }}>
        {activePage === 'home'     && <Home navigate={navigate} />}
        {activePage === 'products' && <Products />}
        {activePage === 'gallery'  && <Gallery />}
        {activePage === 'about'    && <About />}
        {activePage === 'contact'  && <Contact />}
      </main>
      <Footer navigate={navigate} />
      <WhatsAppButton />
    </div>
  )
}
