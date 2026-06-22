import React from 'react'
import ProductCard from './ProductCard'
import useWindowWidth from '../hooks/useWindowWidth'
import { MandalaFull, CornerMandala, SectionDivider, SectionDividerDark, HeroBottomArc } from './Mandala'

const homeProducts = [
  { thumb: 'saree', symbol: '॰', icon: '🥻', badge: 'W + R',    badgeType: 'both', title: 'Sarees',      desc: 'Silk, cotton & blended sarees. Festival, bridal & daily-wear in 100+ designs.', ws: '₹250',  rt: '₹450' },
  { thumb: 'dhoti', symbol: '卐', icon: '🧣', badge: 'Wholesale', badgeType: 'ws',  title: 'Dhotis',      desc: 'Traditional cotton dhotis — plain, bordered & printed. Bulk packs available.',  ws: '₹120',  rt: '₹200' },
  { thumb: 'shole', symbol: 'ॐ', icon: '🎍', badge: 'W + R',    badgeType: 'both', title: 'Shole',       desc: 'Ceremonial puja shole in vivid colors. Sold in rolls for events & suppliers.',  ws: '₹60/m', rt: '₹120/m' },
  { thumb: 'kurta', symbol: '◈', icon: '👘', badge: 'W + R',    badgeType: 'both', title: 'Kurtas',      desc: "Men's & women's cotton kurtas. S–5XL, 30+ colors, festive & daily wear.",      ws: '₹180',  rt: '₹320' },
  { thumb: 'bandi', symbol: '꩜', icon: '🧥', badge: 'W + R',    badgeType: 'both', title: 'Nehru Bandi', desc: 'Classic Nehru & bandhgala vest jackets. Hand & machine embroidered.',           ws: '₹220',  rt: '₹400' },
  { thumb: 'bagal', symbol: '✦', icon: '🧶', badge: 'W + R',    badgeType: 'both', title: 'Bagal Bandi', desc: 'Traditional sleeveless waistcoats, in-house stitched to the finest finish.',   ws: '₹160',  rt: '₹290' },
]

const stats = [
  { num: '30+',   label: 'Years of Heritage' },
  { num: '500+',  label: 'Fabric Varieties'  },
  { num: '1000+', label: 'Trusted Retailers' },
  { num: '15+',   label: 'Cities Served'     },
]

const wsItems = ['Minimum order: 12 pcs per design', 'Special rates on 100+ piece orders', 'Pan-India shipping available', 'Custom stitching & branding options', 'Credit facility for regular buyers']
const rtItems = ['Single piece purchase welcome', 'Showroom open 9 AM – 8 PM daily', 'Custom stitching on request', 'Gift packaging available', 'WhatsApp order & home delivery']

export default function Home({ navigate }) {
  const w = useWindowWidth()
  const isMobile = w <= 768

  return (
    <div>

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section style={s.hero}>
        {/* Radial glow background */}
        <div style={s.heroBg} />

        {/* ── Large faint mandala centred behind text ── */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none', zIndex: 0,
        }}>
          <MandalaFull
            size={isMobile ? 320 : 560}
            opacity={isMobile ? 0.18 : 0.22}
            color="#D4A017"
          />
        </div>

        {/* ── Corner mandala ornaments (top-left & top-right only) ── */}
        {!isMobile && (
          <>
            <div style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 1 }}>
              <CornerMandala size={160} color="#D4A017" opacity={0.35} rotate={0} />
            </div>
            <div style={{ position: 'absolute', top: 0, right: 0, pointerEvents: 'none', zIndex: 1 }}>
              <CornerMandala size={160} color="#D4A017" opacity={0.35} rotate={90} />
            </div>
            <div style={{ position: 'absolute', bottom: 60, left: 0, pointerEvents: 'none', zIndex: 1 }}>
              <CornerMandala size={110} color="#D4A017" opacity={0.20} rotate={270} />
            </div>
            <div style={{ position: 'absolute', bottom: 60, right: 0, pointerEvents: 'none', zIndex: 1 }}>
              <CornerMandala size={110} color="#D4A017" opacity={0.20} rotate={180} />
            </div>
          </>
        )}

        {/* ── Hero text ── */}
        <div style={{ ...s.heroContent, position: 'relative', zIndex: 2 }}>
          <p style={{ ...s.eyebrow, fontSize: isMobile ? '10px' : '13px' }}>
            ✦ &nbsp;Wholesale &amp; Retail &nbsp;·&nbsp; Ujjain, M.P.&nbsp; ✦
          </p>

          <h1 style={s.heroTitle}>
            <span style={{ ...s.titleKrishna, fontSize: isMobile ? 'clamp(42px,12vw,60px)' : 'clamp(60px,10vw,92px)' }}>Krishna</span>
            <span style={{ ...s.titleCreation, fontSize: isMobile ? 'clamp(42px,12vw,60px)' : 'clamp(60px,10vw,92px)' }}>Creation</span>
          </h1>

          <p style={{ ...s.sanskrit, fontSize: isMobile ? '18px' : '24px' }}>॥ गुणवत्ता और विश्वास ॥</p>
          <p style={{ ...s.heroSub, fontSize: isMobile ? '11px' : '14px', letterSpacing: isMobile ? '2px' : '5px' }}>
            Sarees · Dhotis · Shole · Kurtas · Bandis
          </p>

          <div style={s.divider}>
            <span style={s.dLine} />
            <svg viewBox="0 0 24 24" fill="#D4A017" width="20" height="20">
              <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9"/>
            </svg>
            <span style={s.dLine} />
          </div>

          <p style={{ ...s.heroDesc, fontSize: isMobile ? '17px' : '20px' }}>
            Crafted with devotion at our in-house Ujjain factory — delivering quality to
            1,000+ retailers across India since 1995.
          </p>

          <div style={{ ...s.heroBtns, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'unset' }}>
            <button style={s.btnGold}  onClick={() => navigate('products')}>Explore Collection</button>
            <button style={s.btnGhost} onClick={() => navigate('contact')}>Wholesale Inquiry</button>
          </div>
        </div>

        {/* ── Decorative arch at hero bottom ── */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, pointerEvents: 'none', zIndex: 1 }}>
          <HeroBottomArc color="#D4A017" opacity={0.5} />
        </div>

        {/* gold bottom border line */}
        <div style={s.heroBorderBottom} />
      </section>

      {/* ══════════════════════════════════════════
          STATS
      ══════════════════════════════════════════ */}
      <div style={{ ...s.statsBar, flexDirection: isMobile ? 'column' : 'row' }}>
        {stats.map((st, i) => (
          <div key={i} style={{
            ...s.stat,
            borderRight: (!isMobile && i < stats.length - 1) ? '1px solid rgba(212,160,23,0.25)' : 'none',
            borderBottom: (isMobile && i < stats.length - 1) ? '1px solid rgba(212,160,23,0.25)' : 'none',
          }}>
            <div style={s.statNum}>{st.num}</div>
            <div style={s.statLbl}>{st.label}</div>
          </div>
        ))}
      </div>

      {/* ── Mandala section divider (dark bg → cream bg transition) ── */}
      <SectionDividerDark color="#D4A017" bg="#2A0E04" />

      {/* ══════════════════════════════════════════
          PRODUCTS
      ══════════════════════════════════════════ */}
      <section style={s.section}>
        <div style={s.inner}>
          <div style={s.secHead}>
            <span style={s.secBadge}>◆ &nbsp;Our Craft&nbsp; ◆</span>
            <h2 style={s.secTitle}>Made in Ujjain, Worn Across India</h2>
            <div style={s.secRule}>
              <span style={s.rLine} />
              <svg viewBox="0 0 16 16" fill="#B8860B" width="14" height="14">
                <polygon points="8,1 10,6 15,6 11,9.5 12.5,15 8,11.5 3.5,15 5,9.5 1,6 6,6"/>
              </svg>
              <span style={s.rLine} />
            </div>
            <p style={s.secDesc}>
              Every thread is woven at our factory — ensuring the purity of craft that has defined Krishna Creation for three decades.
            </p>
          </div>

          <div style={{
            ...s.prodGrid,
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
          }}>
            {homeProducts.map((p, i) => (
              <ProductCard key={i} {...p} onClick={() => navigate('products')} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Mandala section divider (cream → dark transition) ── */}
      <SectionDivider color="#B8860B" bg="#FDF6E3" />

      {/* ══════════════════════════════════════════
          WHOLESALE / RETAIL SPLIT
      ══════════════════════════════════════════ */}
      <div style={{ ...s.serveSplit, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>

        {/* — Wholesale — */}
        <div style={{ ...s.serveWS, padding: isMobile ? '40px 24px' : '64px 52px' }}>
          <span style={s.pillWS}>For Wholesale Buyers</span>
          <h3 style={s.headWS}>Wholesale Buyers</h3>
          <p style={s.subWS}>For traders, retailers &amp; distributors</p>
          <p style={s.bodyWS}>
            Factory-direct pricing trusted by 1,000+ retailers across M.P., Rajasthan and Gujarat. Our wholesale arm offers unmatched value with consistent quality.
          </p>
          <ul style={s.list}>
            {wsItems.map((item, i) => (
              <li key={i} style={s.liWS}><span style={s.dotGold}>◆</span>{item}</li>
            ))}
          </ul>
        </div>

        {/* — Retail — */}
        <div style={{
          ...s.serveRT,
          padding: isMobile ? '40px 24px' : '64px 52px',
          borderLeft: isMobile ? 'none' : '2px solid #B8860B',
          borderTop: isMobile ? '2px solid #B8860B' : '3px solid #B8860B',
        }}>
          <span style={s.pillRT}>For Retail Customers</span>
          <h3 style={s.headRT}>Retail Customers</h3>
          <p style={s.subRT}>Walk in or order via WhatsApp</p>
          <p style={s.bodyRT}>
            Buy single pieces at factory-quality pricing — no middleman, no markup. Our showroom is open six days a week with a warm welcome.
          </p>
          <ul style={s.list}>
            {rtItems.map((item, i) => (
              <li key={i} style={s.liRT}><span style={s.dotMaroon}>◆</span>{item}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  )
}

const s = {
  hero: {
    background: 'linear-gradient(155deg, #480812 0%, #6B0F22 45%, #891828 75%, #5A0918 100%)',
    padding: '80px 2rem 110px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroBg: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse at center, rgba(184,134,11,0.14) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  heroBorderBottom: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px',
    background: 'linear-gradient(90deg, transparent, #B8860B, #F0C040, #B8860B, transparent)',
  },
  heroContent: { maxWidth: '780px', margin: '0 auto' },
  eyebrow: {
    fontFamily: "'Cinzel', serif", fontSize: '13px', fontWeight: 600,
    color: '#EAC86A', letterSpacing: '3px', marginBottom: '32px',
  },
  heroTitle: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: '0px', marginBottom: '20px',
  },
  titleKrishna: {
    fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#FDEFD8',
    letterSpacing: '6px', lineHeight: 1.0, display: 'block',
    textShadow: '0 2px 24px rgba(50,0,10,0.6)',
  },
  titleCreation: {
    fontFamily: "'Cinzel', serif", fontWeight: 700, color: '#F0C040',
    letterSpacing: '6px', lineHeight: 1.0, display: 'block',
    textShadow: '0 0 40px rgba(240,192,64,0.55)',
  },
  sanskrit: {
    fontFamily: "'Cormorant Garamond', serif", fontWeight: 500,
    color: '#F5D98A', fontStyle: 'italic', marginBottom: '10px', letterSpacing: '2px',
  },
  heroSub: {
    fontFamily: "'Cinzel', serif", fontWeight: 600,
    color: '#EAC86A', textTransform: 'uppercase', marginBottom: '10px',
  },
  divider: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: '14px', margin: '22px auto 26px', maxWidth: '340px',
  },
  dLine: { flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, #B8860B)', display: 'block' },
  heroDesc: {
    fontFamily: "'Cormorant Garamond', serif", fontWeight: 500,
    color: '#EFD9A8', maxWidth: '540px', margin: '0 auto 40px',
    fontStyle: 'italic', lineHeight: 1.75,
  },
  heroBtns: { display: 'flex', gap: '18px', justifyContent: 'center', flexWrap: 'wrap' },
  btnGold: {
    background: 'linear-gradient(135deg, #B8860B, #D4A017)', color: '#3A0810',
    padding: '15px 40px', border: '1px solid #D4A017',
    fontFamily: "'Cinzel', serif", fontSize: '13px', fontWeight: 700,
    letterSpacing: '2px', cursor: 'pointer', textTransform: 'uppercase',
    boxShadow: '0 4px 20px rgba(184,134,11,0.4)',
  },
  btnGhost: {
    background: 'transparent', color: '#F0C040',
    padding: '15px 40px', border: '2px solid rgba(240,192,64,0.65)',
    fontFamily: "'Cinzel', serif", fontSize: '13px', fontWeight: 600,
    letterSpacing: '2px', cursor: 'pointer', textTransform: 'uppercase',
  },
  statsBar: {
    background: '#2A0E04', borderTop: '2px solid #B8860B', borderBottom: '2px solid #B8860B',
    display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
  },
  stat: { padding: '28px 52px', textAlign: 'center', flex: 1, minWidth: '150px' },
  statNum: { fontFamily: "'Cinzel', serif", fontSize: '42px', color: '#F0C040', fontWeight: 700, lineHeight: 1 },
  statLbl: { fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600, color: '#D4A017', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '6px' },
  section: { padding: '80px 2rem', background: '#FDF6E3' },
  inner:   { maxWidth: '1100px', margin: '0 auto' },
  secHead: { textAlign: 'center', marginBottom: '56px' },
  secBadge: { fontFamily: "'Cinzel', serif", fontSize: '12px', fontWeight: 600, color: '#B8860B', letterSpacing: '3px', textTransform: 'uppercase', display: 'block', marginBottom: '16px' },
  secTitle: { fontFamily: "'Cinzel', serif", fontSize: 'clamp(26px,4vw,38px)', fontWeight: 700, color: '#3A0810', marginBottom: '18px', letterSpacing: '1px' },
  secRule:  { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '0 auto 20px', maxWidth: '260px' },
  rLine:    { flex: 1, height: '1px', background: '#B8860B', display: 'block' },
  secDesc:  { fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: 500, color: '#2A1000', lineHeight: 1.75, maxWidth: '580px', margin: '0 auto' },
  prodGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' },
  serveSplit: { display: 'grid', gridTemplateColumns: '1fr 1fr' },
  serveWS: { background: 'linear-gradient(150deg, #480812 0%, #6B0F22 100%)', borderTop: '3px solid #B8860B' },
  pillWS:  { display: 'inline-block', fontFamily: "'Cinzel', serif", fontSize: '10px', fontWeight: 600, letterSpacing: '2px', padding: '5px 16px', border: '1px solid rgba(240,192,64,0.5)', color: '#F0C040', marginBottom: '20px', textTransform: 'uppercase' },
  headWS:  { fontFamily: "'Cinzel', serif", fontSize: 'clamp(22px,3vw,28px)', fontWeight: 700, color: '#F0C040', letterSpacing: '1.5px', marginBottom: '10px' },
  subWS:   { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#EAC86A', fontStyle: 'italic', marginBottom: '20px' },
  bodyWS:  { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#EFD9A8', lineHeight: 1.8, marginBottom: '28px' },
  serveRT: { background: 'linear-gradient(150deg, #F7EDD0 0%, #EFE0B8 100%)', borderTop: '3px solid #B8860B' },
  pillRT:  { display: 'inline-block', fontFamily: "'Cinzel', serif", fontSize: '10px', fontWeight: 600, letterSpacing: '2px', padding: '5px 16px', border: '1px solid rgba(92,10,26,0.35)', color: '#5C0A1A', marginBottom: '20px', textTransform: 'uppercase', background: 'rgba(92,10,26,0.06)' },
  headRT:  { fontFamily: "'Cinzel', serif", fontSize: 'clamp(22px,3vw,28px)', fontWeight: 700, color: '#3A0810', letterSpacing: '1.5px', marginBottom: '10px' },
  subRT:   { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#5C3A1E', fontStyle: 'italic', marginBottom: '20px' },
  bodyRT:  { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#2A1000', lineHeight: 1.8, marginBottom: '28px' },
  list:    { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' },
  liWS:    { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#EFD9A8', display: 'flex', alignItems: 'flex-start', gap: '12px', lineHeight: 1.5 },
  liRT:    { fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', fontWeight: 500, color: '#2A1000', display: 'flex', alignItems: 'flex-start', gap: '12px', lineHeight: 1.5 },
  dotGold:   { color: '#D4A017', fontSize: '9px', marginTop: '6px', flexShrink: 0 },
  dotMaroon: { color: '#5C0A1A', fontSize: '9px', marginTop: '6px', flexShrink: 0 },
}
