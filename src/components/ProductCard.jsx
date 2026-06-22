import React, { useState } from 'react'

const thumbColors = {
  saree: '#F2E8E0',
  dhoti: '#F5EDD4',
  shole: '#F8E8EE',
  kurta: '#E8F2E8',
  bandi: '#E8ECF5',
  bagal: '#F0E8F5',
}

export default function ProductCard({ thumb, symbol, icon, badge, badgeType, title, desc, ws, rt, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      style={{
        ...s.card,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 14px 36px rgba(92,10,26,0.18), 0 2px 8px rgba(184,134,11,0.15)'
          : '0 2px 10px rgba(92,10,26,0.08)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <div style={s.innerBorder} />

      {/* Thumbnail */}
      <div style={{ ...s.thumb, background: thumbColors[thumb] || '#F2E8E0' }}>
        <span style={s.symbol}>{symbol}</span>
        <span style={s.icon}>{icon}</span>
        {/* corner marks */}
        {[['6px','6px','auto','auto','1px 0 0 1px'],['6px','auto','6px','auto','1px 1px 0 0'],['auto','6px','auto','6px','0 0 1px 1px'],['auto','auto','6px','6px','0 1px 1px 0']].map(([t,l,b,r,bw],i)=>(
          <span key={i} style={{ position:'absolute', width:'14px', height:'14px', top:t, left:l, bottom:b, right:r, borderColor:'#B8860B', borderStyle:'solid', borderWidth:bw, opacity:0.5 }}/>
        ))}
      </div>

      {/* Badge */}
      <div style={{ ...s.badge, ...(badgeType === 'ws' ? s.badgeWS : s.badgeWR) }}>
        {badge}
      </div>

      {/* Body */}
      <div style={s.body}>
        <h3 style={s.title}>{title}</h3>
        <p style={s.desc}>{desc}</p>
        <div style={s.prices}>
          <span style={s.priceWS}>WS from {ws}</span>
          <span style={s.sep}>·</span>
          <span style={s.priceRT}>RT from {rt}</span>
        </div>
      </div>
    </div>
  )
}

const s = {
  card: {
    background: '#F7EDD0',
    border: '1px solid #B8860B',
    position: 'relative',
    overflow: 'hidden',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
  },
  innerBorder: {
    position: 'absolute', inset: '4px',
    border: '1px solid rgba(184,134,11,0.2)',
    pointerEvents: 'none', zIndex: 1,
  },
  thumb: {
    height: '180px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    position: 'relative', borderBottom: '1px solid rgba(184,134,11,0.4)',
    overflow: 'hidden',
  },
  symbol: {
    fontFamily: "'Cinzel', serif", fontSize: '52px', color: '#8B1A2E',
    opacity: 0.18, position: 'absolute', lineHeight: 1,
  },
  icon: { fontSize: '50px', position: 'relative', zIndex: 1, lineHeight: 1 },
  badge: {
    position: 'absolute', top: '10px', right: '10px',
    fontFamily: "'Cinzel', serif", fontSize: '9px', fontWeight: 700,
    letterSpacing: '1px', padding: '3px 10px', zIndex: 2, border: '1px solid',
  },
  badgeWS: { background: '#8B1A2E', color: '#FBE8A6', borderColor: '#B02040' },
  badgeWR: { background: '#B8860B', color: '#3A0810', borderColor: '#D4A017' },
  body:  { padding: '18px 20px 20px' },
  title: {
    fontFamily: "'Cinzel', serif",
    fontSize: '15px', fontWeight: 700,
    color: '#3A0810', letterSpacing: '1px', marginBottom: '10px',
  },
  desc: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '17px', fontWeight: 500,
    color: '#2A1000', lineHeight: 1.7, marginBottom: '14px',
  },
  prices: {
    display: 'flex', alignItems: 'center', gap: '8px',
    paddingTop: '12px', borderTop: '1px solid #D4A017', flexWrap: 'wrap',
  },
  priceWS: { fontSize: '13px', fontWeight: 700, color: '#5C0A1A' },
  sep:     { fontSize: '14px', color: '#B8860B', fontWeight: 700 },
  priceRT: { fontSize: '13px', fontWeight: 700, color: '#8B5A00' },
}
