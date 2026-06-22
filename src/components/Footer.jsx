import React from 'react'
import useWindowWidth from '../hooks/useWindowWidth'
import { SectionDivider } from './Mandala'

export default function Footer({ navigate }) {
  const w = useWindowWidth()
  const isMobile = w <= 768

  return (
    <footer style={s.footer}>
      <div style={s.topBorder} />
      <div style={s.inner}>
        <div style={{
          ...s.grid,
          gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr 1fr',
          gap: isMobile ? '32px' : '48px',
        }}>

          {/* Brand */}
          <div style={s.brandCol}>
            <div style={s.brandLogo}>
              <svg viewBox="0 0 36 36" fill="none" width="40" height="40">
                <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="none" stroke="#B8860B" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="6" fill="none" stroke="#F0C040" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="2.5" fill="#B8860B"/>
              </svg>
              <h3 style={s.brandName}>Krishna Creation</h3>
            </div>
            <p style={s.brandDesc}>Ujjain's trusted manufacturer and wholesaler of sarees, dhotis, shole, kurtas and bandis. Factory-direct pricing for wholesale buyers, premium quality for retail customers.</p>
            <div style={s.brandContact}>📞 &nbsp;<strong style={{ color:'#F0C040' }}>+91 81031 71719</strong></div>
            <div style={s.brandTag}>◆ NAMDARPURA, UJJAIN ◆ M.P. ◆</div>
          </div>

          {/* Products */}
          <div style={s.col}>
            <h4 style={s.colTitle}>Products</h4>
            {['Sarees','Dhotis','Shole','Kurtas & Bandis','Bagal Bandi'].map(p => (
              <button key={p} style={s.colLink} onClick={() => navigate('products')}>{p}</button>
            ))}
          </div>

          {/* Company */}
          <div style={s.col}>
            <h4 style={s.colTitle}>Company</h4>
            <button style={s.colLink} onClick={() => navigate('about')}>About Us</button>
            <button style={s.colLink} onClick={() => navigate('contact')}>Contact & Directions</button>
            <button style={s.colLink} onClick={() => navigate('gallery')}>Gallery</button>
            <button style={s.colLink} onClick={() => navigate('contact')}>Wholesale Enquiry</button>
          </div>
        </div>

        <div style={s.bottomBar}>
          <p style={s.copy}>© 2025 Krishna Creation, Ujjain &nbsp;·&nbsp; All rights reserved &nbsp;·&nbsp; Established 1995 &nbsp;·&nbsp; Wholesale &amp; Retail Fabric Manufacturer</p>
        </div>
      </div>
    </footer>
  )
}

const s = {
  footer:    { background:'linear-gradient(160deg,#480812 0%,#6B0F22 60%,#5A0918 100%)' },
  topBorder: { height:'3px', background:'linear-gradient(90deg,transparent,#B8860B,#F0C040,#D4A017,#B8860B,transparent)' },
  inner:     { maxWidth:'1100px', margin:'0 auto', padding:'56px 2rem 28px' },
  grid:      { display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:'48px', marginBottom:'48px' },
  brandCol:  { display:'flex', flexDirection:'column', gap:'14px' },
  brandLogo: { display:'flex', alignItems:'center', gap:'12px' },
  brandName: { fontFamily:"'Cinzel',serif", fontSize:'22px', fontWeight:700, color:'#F0C040', letterSpacing:'2px', textShadow:'0 1px 10px rgba(240,192,64,0.25)' },
  brandDesc: { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#EFD9A8', lineHeight:1.8 },
  brandContact:{ fontFamily:"'Cormorant Garamond',serif", fontSize:'18px', fontWeight:500, color:'#EAC86A' },
  brandTag:  { fontFamily:"'Cinzel',serif", fontSize:'10px', fontWeight:600, color:'rgba(240,192,64,0.5)', letterSpacing:'2px' },
  col:       { display:'flex', flexDirection:'column', gap:'2px' },
  colTitle:  { fontFamily:"'Cinzel',serif", fontSize:'12px', fontWeight:700, color:'#F0C040', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'14px', borderBottom:'1px solid rgba(240,192,64,0.25)', paddingBottom:'10px' },
  colLink:   { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#EFD9A8', padding:'6px 0', background:'none', border:'none', cursor:'pointer', textAlign:'left' },
  bottomBar: { borderTop:'1px solid rgba(240,192,64,0.2)', paddingTop:'24px', textAlign:'center' },
  copy:      { fontFamily:"'Cormorant Garamond',serif", fontSize:'15px', fontWeight:500, color:'rgba(240,221,176,0.6)', letterSpacing:'0.5px' },
}
