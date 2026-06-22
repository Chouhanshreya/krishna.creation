import React, { useState, useEffect } from 'react'
import useWindowWidth from '../hooks/useWindowWidth'

const LogoSVG = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
    <polygon points="24,2 46,13 46,35 24,46 2,35 2,13" fill="none" stroke="#B8860B" strokeWidth="1.5"/>
    <polygon points="24,7 41,16 41,32 24,41 7,32 7,16" fill="none" stroke="#D4A017" strokeWidth="0.75"/>
    <circle cx="24" cy="24" r="8" fill="none" stroke="#F0C040" strokeWidth="1.5"/>
    <circle cx="24" cy="24" r="3" fill="#B8860B"/>
    <line x1="24" y1="7"  x2="24" y2="16"  stroke="#B8860B" strokeWidth="1"/>
    <line x1="24" y1="32" x2="24" y2="41"  stroke="#B8860B" strokeWidth="1"/>
    <line x1="7"  y1="16" x2="16" y2="19.5" stroke="#B8860B" strokeWidth="1"/>
    <line x1="32" y1="28.5" x2="41" y2="32" stroke="#B8860B" strokeWidth="1"/>
    <line x1="41" y1="16" x2="32" y2="19.5" stroke="#B8860B" strokeWidth="1"/>
    <line x1="16" y1="28.5" x2="7"  y2="32" stroke="#B8860B" strokeWidth="1"/>
  </svg>
)

const navLinks = [
  { id: 'home',     label: 'Home'     },
  { id: 'products', label: 'Products' },
  { id: 'gallery',  label: 'Gallery'  },
  { id: 'about',    label: 'About'    },
]

export default function Navbar({ activePage, navigate }) {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const w = useWindowWidth()
  const isMobile = w <= 768

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu when switching to desktop
  useEffect(() => {
    if (!isMobile) setMenuOpen(false)
  }, [isMobile])

  return (
    <>
      {/* ── top announcement bar ── */}
      <div style={s.topBar}>
        <span style={s.topBarText}>
          ◆&nbsp; Wholesale &amp; Retail &nbsp;·&nbsp; Factory-Direct Pricing &nbsp;·&nbsp; Ujjain, M.P.
          &nbsp;◆&nbsp; Call: <strong style={{ color: '#F0C040' }}>+91 81031 71719</strong> &nbsp;◆
        </span>
      </div>

      {/* ── main navbar ── */}
      <nav style={{ ...s.nav, boxShadow: scrolled ? '0 4px 28px rgba(50,0,10,0.5)' : 'none' }}>
        <div style={s.topBorder} />

        <div style={s.inner}>
          {/* Logo */}
          <div style={s.logoWrap} onClick={() => navigate('home')}>
            <div style={s.logoMark}><LogoSVG /></div>
            <div style={s.logoText}>
              <h1 style={{ ...s.brandName, fontSize: isMobile ? '15px' : '20px' }}>Krishna Creation</h1>
              <span style={s.brandSub}>Est. 1995 · Ujjain, M.P.</span>
            </div>
          </div>

          {/* Desktop links — hidden on mobile */}
          {!isMobile && (
            <div style={s.links}>
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  style={{ ...s.navBtn, ...(activePage === link.id ? s.navActive : {}) }}
                >
                  {link.label}
                  {activePage === link.id && <span style={s.underline} />}
                </button>
              ))}
              <button
                onClick={() => navigate('contact')}
                style={{ ...s.ctaBtn, ...(activePage === 'contact' ? s.ctaActive : {}) }}
              >
                Enquire Now
              </button>
            </div>
          )}

          {/* Hamburger — shown on mobile */}
          {isMobile && (
            <button style={s.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {[0,1,2].map(i => (
                <span key={i} style={{
                  ...s.bar,
                  transform: menuOpen
                    ? i===0 ? 'rotate(45deg) translate(5px,6px)'
                    : i===2 ? 'rotate(-45deg) translate(5px,-6px)' : 'none'
                    : 'none',
                  opacity: menuOpen && i===1 ? 0 : 1,
                }}/>
              ))}
            </button>
          )}
        </div>

        <div style={s.bottomBorder} />

        {/* Mobile dropdown */}
        {isMobile && menuOpen && (
          <div style={s.mobileMenu}>
            {navLinks.map(link => (
              <button key={link.id}
                onClick={() => { navigate(link.id); setMenuOpen(false) }}
                style={{ ...s.mobileLink, ...(activePage === link.id ? s.mobileLinkActive : {}) }}
              >
                {link.label}
              </button>
            ))}
            <button onClick={() => { navigate('contact'); setMenuOpen(false) }} style={s.mobileCta}>
              Enquire Now
            </button>
          </div>
        )}
      </nav>
    </>
  )
}

const s = {
  topBar: {
    background: '#2E0810',
    padding: '8px 2rem',
    textAlign: 'center',
  },
  topBarText: {
    fontFamily: "'Cinzel', serif",
    fontSize: '11px',
    color: 'rgba(240,192,64,0.85)',
    letterSpacing: '1.5px',
  },
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    background: 'linear-gradient(135deg, #5C0A1A 0%, #7A1228 50%, #5C0A1A 100%)',
    transition: 'box-shadow 0.3s',
  },
  topBorder: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #B8860B, #F0C040, #B8860B, transparent)',
  },
  bottomBorder: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(184,134,11,0.5), transparent)',
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '78px',
  },
  logoWrap: { display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', padding: '10px 0' },
  logoMark: { flexShrink: 0, filter: 'drop-shadow(0 0 10px rgba(184,134,11,0.5))' },
  logoText:  { display: 'flex', flexDirection: 'column', gap: '3px' },
  brandName: {
    fontFamily: "'Cinzel', serif",
    fontSize: '20px',
    fontWeight: 700,
    color: '#F0C040',
    letterSpacing: '2.5px',
    lineHeight: 1.1,
    textShadow: '0 1px 10px rgba(240,192,64,0.35)',
  },
  brandSub: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '12px',
    fontWeight: 500,
    color: 'rgba(240,192,64,0.6)',
    letterSpacing: '3px',
    fontStyle: 'italic',
  },
  links: { display: 'flex', alignItems: 'center', gap: '2px' },
  navBtn: {
    fontFamily: "'Cinzel', serif",
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '1.5px',
    color: '#F5D98A',
    padding: '10px 16px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textTransform: 'uppercase',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    transition: 'color 0.2s',
  },
  navActive: { color: '#F0C040' },
  underline: {
    display: 'block',
    width: '100%',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #F0C040, transparent)',
    borderRadius: '1px',
  },
  ctaBtn: {
    fontFamily: "'Cinzel', serif",
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    color: '#3A0810',
    background: 'linear-gradient(135deg, #D4A017, #F0C040)',
    border: '1px solid #D4A017',
    padding: '11px 22px',
    marginLeft: '10px',
    borderRadius: '2px',
    cursor: 'pointer',
    textTransform: 'uppercase',
    boxShadow: '0 2px 10px rgba(184,134,11,0.35)',
    transition: 'all 0.2s',
  },
  ctaActive: { background: 'linear-gradient(135deg, #F0C040, #FBE8A6)' },
  hamburger: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    padding: '6px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  bar: {
    display: 'block',
    width: '24px',
    height: '2px',
    background: '#F0C040',
    borderRadius: '1px',
    transition: 'all 0.3s',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    borderTop: '1px solid rgba(184,134,11,0.3)',
    padding: '12px 2rem 20px',
    background: '#5C0A1A',
  },
  mobileLink: {
    fontFamily: "'Cinzel', serif",
    fontSize: '13px',
    fontWeight: 600,
    letterSpacing: '2px',
    color: '#F5D98A',
    padding: '13px 0',
    background: 'none',
    border: 'none',
    borderBottom: '1px solid rgba(184,134,11,0.15)',
    cursor: 'pointer',
    textAlign: 'left',
    textTransform: 'uppercase',
  },
  mobileLinkActive: { color: '#F0C040' },
  mobileCta: {
    fontFamily: "'Cinzel', serif",
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    color: '#3A0810',
    background: 'linear-gradient(135deg, #D4A017, #F0C040)',
    border: 'none',
    padding: '13px 0',
    marginTop: '14px',
    borderRadius: '2px',
    cursor: 'pointer',
    textTransform: 'uppercase',
  },
}
