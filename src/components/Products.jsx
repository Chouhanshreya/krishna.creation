import React from 'react'
import ProductCard from './ProductCard'
import PageHero from './PageHero'
import { SectionDivider } from './Mandala'

const products = [
  { thumb: 'saree', symbol: 'ॐ', icon: '🥻', badge: 'W + R',    badgeType: 'both', title: 'Silk Sarees',    desc: 'Pure & art silk sarees. Rich zari borders, wedding & festival editions.',       ws: '₹450',  rt: '₹850' },
  { thumb: 'dhoti', symbol: '◈', icon: '🥻', badge: 'W + R',    badgeType: 'both', title: 'Cotton Sarees',  desc: 'Lightweight everyday wear in vibrant prints and solid weaves.',                ws: '₹250',  rt: '₹450' },
  { thumb: 'shole', symbol: '꩜', icon: '🎍', badge: 'W + R',    badgeType: 'both', title: 'Puja Shole',     desc: 'Red & white ceremonial shole. Available in 10m, 20m & 50m rolls.',            ws: '₹60/m', rt: '₹120/m' },
  { thumb: 'kurta', symbol: '✦', icon: '👘', badge: 'W + R',    badgeType: 'both', title: "Men's Kurta",    desc: "Cotton & khadi kurtas, S–5XL, 30+ colors, festive & casual.",                ws: '₹180',  rt: '₹320' },
  { thumb: 'bandi', symbol: '॰', icon: '🧥', badge: 'W + R',    badgeType: 'both', title: 'Nehru Bandi',    desc: 'Nehru-collar vest jackets. Hand & machine embroidered editions.',             ws: '₹220',  rt: '₹400' },
  { thumb: 'bagal', symbol: '卐', icon: '🧣', badge: 'Wholesale', badgeType: 'ws',   title: 'Cotton Dhoti',   desc: '4m & 5m dhotis — plain, checked & bordered. Bulk packs of 12.',              ws: '₹120',  rt: '₹200' },
]

export default function Products() {
  return (
    <div>
      <PageHero title="Our Full Collection" subtitle="Handwoven & stitched at our Ujjain manufacturing unit" />
      <section style={s.section}>
        <div style={s.inner}>
          <div style={s.head}>
            <span style={s.badge}>◆ All Categories ◆</span>
            <h2 style={s.title}>Browse the Collection</h2>
            <div style={s.rule}>
              <span style={s.rLine}/>
              <svg viewBox="0 0 16 16" fill="#B8860B" width="14" height="14"><polygon points="8,1 10,6 15,6 11,9.5 12.5,15 8,11.5 3.5,15 5,9.5 1,6 6,6"/></svg>
              <span style={s.rLine}/>
            </div>
            <p style={s.subDesc}>Every piece is manufactured at our own unit in Ujjain — quality you can feel, prices you can trust.</p>
          </div>
          <div style={{ marginBottom:'40px' }}>
            <SectionDivider color="#B8860B" bg="#FDF6E3" />
          </div>
          <div style={s.grid}>
            {products.map((p, i) => <ProductCard key={i} {...p} onClick={() => {}} />)}
          </div>
          <div style={s.callout}>
            <span style={s.calloutIcon}>🚚</span>
            <div>
              <h4 style={s.calloutTitle}>Pan-India Wholesale Shipping Available</h4>
              <p style={s.calloutText}>Minimum order of 12 pieces per design. Contact us on <strong style={s.strong}>+91 81031 71719</strong> for bulk pricing, custom stitching, and credit facility for registered retailers.</p>
            </div>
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
  badge: {
    fontFamily: "'Cinzel', serif", fontSize: '12px', fontWeight: 600,
    color: '#B8860B', letterSpacing: '3px', textTransform: 'uppercase', display: 'block', marginBottom: '14px',
  },
  title: {
    fontFamily: "'Cinzel', serif", fontSize: 'clamp(26px,4vw,38px)',
    fontWeight: 700, color: '#3A0810', letterSpacing: '1px', marginBottom: '16px',
  },
  rule: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: '10px', maxWidth: '240px', margin: '0 auto 16px',
  },
  rLine: { flex: 1, height: '1px', background: '#B8860B', display: 'block' },
  subDesc: {
    fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: 500,
    color: '#2A1000', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto',
  },
  grid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px', marginBottom: '48px',
  },
  callout: {
    background: '#F7EDD0', border: '1px solid #B8860B', borderLeft: '4px solid #B8860B',
    padding: '24px 28px', display: 'flex', gap: '20px', alignItems: 'flex-start',
  },
  calloutIcon:  { fontSize: '32px', flexShrink: 0 },
  calloutTitle: { fontFamily: "'Cinzel', serif", fontSize: '15px', fontWeight: 700, color: '#3A0810', letterSpacing: '1px', marginBottom: '8px' },
  calloutText:  { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#2A1000', lineHeight: 1.7 },
  strong:       { color: '#5C0A1A', fontWeight: 700 },
}
