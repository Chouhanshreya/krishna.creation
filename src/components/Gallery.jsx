import React, { useState } from 'react'
import PageHero from './PageHero'
import { SectionDivider } from './Mandala'
import useWindowWidth from '../hooks/useWindowWidth'

const items = [
  { bg: '#F0E4DC', icon: '🥻', label: 'Bridal Sarees',  sub: '50+ exclusive designs',    span: true },
  { bg: '#F5EDD0', icon: '🧣', label: 'Dhotis',         sub: 'Cotton & silk blends'              },
  { bg: '#E4EFE4', icon: '👘', label: 'Kurtas',         sub: '30+ color varieties'               },
  { bg: '#EDE4F0', icon: '🧥', label: 'Bandis',         sub: 'Nehru & Bagal styles'              },
  { bg: '#E4EAF0', icon: '🎍', label: 'Puja Shole',     sub: 'Ceremonial wear'                   },
  { bg: '#F0E4E4', icon: '🧶', label: 'Bagal Bandi',    sub: 'Traditional waistcoats'            },
]

export default function Gallery() {
  const [hov, setHov] = useState(null)
  const w = useWindowWidth()
  const isMobile = w <= 768

  // On mobile, disable row-span so all items stack in a simple 2-col grid
  const gridStyle = {
    ...s.grid,
    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3,1fr)',
  }

  return (
    <div>
      <PageHero title="The Gallery" subtitle="A glimpse into fabrics woven with devotion" />
      <section style={s.section}>
        <div style={s.inner}>
          <div style={s.head}>
            <span style={s.badge}>◆ Collection ◆</span>
            <h2 style={s.title}>Fabrics from Our Workshop</h2>
            <div style={s.rule}>
              <span style={s.rLine}/>
              <svg viewBox="0 0 16 16" fill="#B8860B" width="14" height="14"><polygon points="8,1 10,6 15,6 11,9.5 12.5,15 8,11.5 3.5,15 5,9.5 1,6 6,6"/></svg>
              <span style={s.rLine}/>
            </div>
            <p style={s.desc}>Each category represents decades of artisanal expertise — made by skilled craftspeople in our Ujjain workshop.</p>
          </div>

          <div style={{ marginBottom: '28px' }}>
            <SectionDivider color="#B8860B" bg="#FDF6E3" />
          </div>

          <div style={gridStyle}>
            {items.map((item, i) => (
              <div key={i}
                style={{
                  ...s.item,
                  // Only apply row span on non-mobile
                  ...(item.span && !isMobile ? s.span : {}),
                  background: item.bg,
                  outline: hov===i ? '3px solid #B8860B' : '3px solid transparent',
                  outlineOffset:'-8px',
                  // Adjust height on mobile
                  minHeight: isMobile ? '140px' : (item.span ? undefined : '200px'),
                }}
                onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
              >
                <div style={s.itemContent}>
                  <div style={{ fontSize: (item.span && !isMobile) ? '72px' : isMobile ? '36px' : '54px', lineHeight: 1, marginBottom: '14px' }}>{item.icon}</div>
                  <div style={{ ...s.lbl, fontSize: isMobile ? '12px' : '15px' }}>{item.label}</div>
                  <div style={{ ...s.sub, fontSize: isMobile ? '13px' : '16px' }}>{item.sub}</div>
                </div>
                {hov === i && (
                  <div style={s.overlay}><span style={s.overlayText}>View Collection</span></div>
                )}
              </div>
            ))}
          </div>

          <div style={s.note}>
            <span style={{ color:'#B8860B', fontSize:'10px', marginTop:'4px', flexShrink:0 }}>◆</span>
            <p style={s.noteText}>Product images are illustrative. Actual designs, colors and weaves may vary. Contact us on <strong style={s.strong}>+91 81031 71719</strong> to request a sample catalogue or to schedule a showroom visit.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

const s = {
  section: { padding: '72px 2rem 80px', background: '#FDF6E3' },
  inner:   { maxWidth: '1100px', margin: '0 auto' },
  head:    { textAlign: 'center', marginBottom: '52px' },
  badge: { fontFamily:"'Cinzel',serif", fontSize:'12px', fontWeight:600, color:'#B8860B', letterSpacing:'3px', display:'block', marginBottom:'14px' },
  title: { fontFamily:"'Cinzel',serif", fontSize:'clamp(26px,4vw,38px)', fontWeight:700, color:'#3A0810', letterSpacing:'1px', marginBottom:'16px' },
  rule:  { display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', maxWidth:'240px', margin:'0 auto 16px' },
  rLine: { flex:1, height:'1px', background:'#B8860B', display:'block' },
  desc:  { fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', fontWeight:500, color:'#2A1000', lineHeight:1.7, maxWidth:'520px', margin:'0 auto' },
  grid:  { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'4px', background:'#B8860B', border:'2px solid #B8860B', marginBottom:'36px' },
  item:  { minHeight:'200px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'outline 0.2s', position:'relative', overflow:'hidden' },
  span:  { gridRow:'span 2', minHeight:'404px' },
  itemContent: { textAlign:'center', padding:'24px', position:'relative', zIndex:1 },
  lbl:   { fontFamily:"'Cinzel',serif", fontSize:'15px', fontWeight:700, letterSpacing:'1.5px', color:'#3A0810', marginBottom:'5px' },
  sub:   { fontFamily:"'Cormorant Garamond',serif", fontSize:'16px', fontWeight:500, color:'#4A2800', fontStyle:'italic' },
  overlay: { position:'absolute', inset:0, background:'rgba(92,10,26,0.1)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:2 },
  overlayText: { fontFamily:"'Cinzel',serif", fontSize:'12px', fontWeight:600, letterSpacing:'2px', color:'#3A0810', background:'rgba(251,232,166,0.95)', padding:'8px 20px', border:'1px solid #B8860B', textTransform:'uppercase' },
  note:  { background:'#F7EDD0', border:'1px solid rgba(184,134,11,0.4)', borderLeft:'3px solid #B8860B', padding:'20px 24px', display:'flex', gap:'14px', alignItems:'flex-start' },
  noteText: { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#2A1000', lineHeight:1.7 },
  strong:   { color:'#5C0A1A', fontWeight:700 },
}
