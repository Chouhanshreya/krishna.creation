import React from 'react'
import { CornerMandala } from './Mandala'

export default function PageHero({ title, subtitle }) {
  return (
    <div style={s.hero}>
      <div style={s.topLine} />

      {/* Corner ornaments */}
      <div style={{ position:'absolute', top:0, left:0, pointerEvents:'none' }}>
        <CornerMandala size={90} color="#F0C040" opacity={0.35} rotate={0} />
      </div>
      <div style={{ position:'absolute', top:0, right:0, pointerEvents:'none' }}>
        <CornerMandala size={90} color="#F0C040" opacity={0.35} rotate={90} />
      </div>

      <div style={s.content}>
        <span style={s.ornament}>◆</span>
        <h2 style={s.title}>{title}</h2>
        <div style={s.divider}>
          <span style={s.line} /><span style={s.dot}>◈</span><span style={s.line} />
        </div>
        {subtitle && <p style={s.subtitle}>{subtitle}</p>}
      </div>
      <div style={s.bottomLine} />
    </div>
  )
}

const s = {
  hero: {
    background: 'linear-gradient(155deg, #480812 0%, #6B0F22 50%, #5A0918 100%)',
    padding: '60px 2rem 56px',
    textAlign: 'center',
    position: 'relative',
  },
  topLine: {
    position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
    background: 'linear-gradient(90deg, transparent, #B8860B, #F0C040, #B8860B, transparent)',
  },
  bottomLine: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
    background: 'linear-gradient(90deg, transparent, #B8860B, #D4A017, #B8860B, transparent)',
  },
  content: { position: 'relative', zIndex: 1 },
  ornament: {
    fontFamily: "'Cinzel', serif", fontSize: '14px',
    color: '#D4A017', display: 'block', marginBottom: '14px', letterSpacing: '4px',
  },
  title: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(30px, 5vw, 44px)',
    fontWeight: 700,
    color: '#FDEFD8',
    letterSpacing: '2.5px',
    marginBottom: '18px',
    textShadow: '0 2px 16px rgba(50,0,10,0.5)',
  },
  divider: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: '12px', maxWidth: '240px', margin: '0 auto 16px',
  },
  line: { flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, #B8860B)', display: 'block' },
  dot:  { fontFamily: "'Cinzel', serif", fontSize: '16px', color: '#F0C040' },
  subtitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px', fontWeight: 500,
    color: '#EAC86A', fontStyle: 'italic', letterSpacing: '1px',
  },
}
