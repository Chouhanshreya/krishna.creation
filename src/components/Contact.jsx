import React, { useState } from 'react'
import PageHero from './PageHero'
import useWindowWidth from '../hooks/useWindowWidth'

const contactItems = [
  { icon: '📍', title: 'Showroom & Factory',  lines: ['Krishna Creation,', '127, Gautam Marg, Namdarpura, Ujjain, M.P.', 'Laal Bai Ful Bai Mandir ke paas'] },
  { icon: '📞', title: 'Call / WhatsApp',     lines: ['+91 81031 71719']                                          },
  { icon: '📧', title: 'Email',               lines: ['krishnacreation.ujjain@gmail.com']                        },
  { icon: '⏰', title: 'Hours',               lines: ['Mon–Sat: 9:00 AM – 8:00 PM', 'Sunday: 10:00 AM – 2:00 PM (Retail)'] },
  { icon: '🚚', title: 'Wholesale Shipping',  lines: ['Pan-India delivery · Min. order 12 pcs/design']           },
]

export default function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', type:'Wholesale Buyer (Retailer / Trader)', product:'Sarees', message:'' })
  const [submitted, setSubmitted] = useState(false)
  const w = useWindowWidth()
  const isMobile = w <= 768

  return (
    <div>
      <PageHero title="Get in Touch" subtitle="For wholesale inquiries, orders, or a visit to our showroom" />
      <section style={s.section}>
        <div style={s.inner}>
          <div style={{ ...s.grid, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '32px' : '52px' }}>

            {/* Left */}
            <div>
              <h3 style={s.infoTitle}>Visit or Contact Us</h3>
              <div style={s.list}>
                {contactItems.map((item,i) => (
                  <div key={i} style={s.cItem}>
                    <span style={s.cDot}>◆</span>
                    <div style={s.cIcon}>{item.icon}</div>
                    <div>
                      <h4 style={s.cTitle}>{item.title}</h4>
                      {item.lines.map((l,j) => <p key={j} style={s.cText}>{l}</p>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div style={s.formWrap}>
              <div style={s.formBorder} />
              <h3 style={s.formTitle}>Send an Enquiry</h3>
              {submitted ? (
                <div style={s.success}>
                  <div style={{ fontSize:'52px', marginBottom:'16px' }}>🙏</div>
                  <h4 style={s.succH}>Shukriya!</h4>
                  <p style={s.succP}>Aapka sandesh prapt hua. Hum jald sampark karenge.</p>
                  <button style={s.succBtn} onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}>
                  <div style={s.fg}>
                    <label style={s.label}>Your Name</label>
                    <input type="text" placeholder="Full name" required style={s.input} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                  </div>
                  <div style={s.fg}>
                    <label style={s.label}>Phone Number</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" required style={s.input} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
                  </div>
                  <div style={s.fg}>
                    <label style={s.label}>I am a</label>
                    <select style={s.input} value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                      <option>Wholesale Buyer (Retailer / Trader)</option>
                      <option>Retail Customer</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div style={s.fg}>
                    <label style={s.label}>Product Interest</label>
                    <select style={s.input} value={form.product} onChange={e=>setForm({...form,product:e.target.value})}>
                      <option>Sarees</option><option>Dhotis</option><option>Shole</option>
                      <option>Kurtas</option><option>Bandis / Bagal Bandi</option><option>All Products</option>
                    </select>
                  </div>
                  <div style={s.fg}>
                    <label style={s.label}>Your Message</label>
                    <textarea placeholder="Quantity, designs, delivery location..." required style={{ ...s.input, minHeight:'100px', resize:'vertical' }} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
                  </div>
                  <button type="submit" style={s.submitBtn}>Send Enquiry</button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

const s = {
  section: { padding:'72px 2rem 80px', background:'#FDF6E3' },
  inner:   { maxWidth:'1100px', margin:'0 auto' },
  grid:    { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'52px', alignItems:'start' },
  infoTitle:{ fontFamily:"'Cinzel',serif", fontSize:'24px', fontWeight:700, color:'#3A0810', letterSpacing:'1px', marginBottom:'28px' },
  list:    { display:'flex', flexDirection:'column', gap:'16px' },
  cItem:   { display:'flex', gap:'14px', background:'#F7EDD0', border:'1px solid rgba(184,134,11,0.5)', padding:'20px', position:'relative' },
  cDot:    { position:'absolute', top:'-8px', left:'16px', fontSize:'10px', color:'#B8860B', background:'#F7EDD0', padding:'0 4px' },
  cIcon:   { width:'44px', height:'44px', background:'linear-gradient(135deg,#5C0A1A,#8B1A2E)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', flexShrink:0, borderRadius:'2px' },
  cTitle:  { fontFamily:"'Cinzel',serif", fontSize:'13px', fontWeight:700, color:'#3A0810', letterSpacing:'1px', marginBottom:'6px' },
  cText:   { fontFamily:"'Cormorant Garamond',serif", fontSize:'18px', fontWeight:500, color:'#2A1000', lineHeight:1.55 },
  formWrap:  { background:'#F7EDD0', border:'1px solid #B8860B', padding:'40px', position:'relative', boxShadow:'0 4px 24px rgba(92,10,26,0.08)' },
  formBorder:{ position:'absolute', inset:'6px', border:'1px solid rgba(184,134,11,0.2)', pointerEvents:'none' },
  formTitle: { fontFamily:"'Cinzel',serif", fontSize:'22px', fontWeight:700, color:'#3A0810', letterSpacing:'1px', marginBottom:'28px', textAlign:'center' },
  fg:      { marginBottom:'16px' },
  label:   { fontFamily:"'Cinzel',serif", fontSize:'11px', fontWeight:700, color:'#4A2800', letterSpacing:'1.5px', display:'block', marginBottom:'7px', textTransform:'uppercase' },
  input:   { width:'100%', padding:'12px 14px', border:'1.5px solid #D4A017', background:'#FDF6E3', fontFamily:"'Cormorant Garamond',serif", fontSize:'18px', fontWeight:500, color:'#1A0800', borderRadius:'1px', outline:'none', display:'block', boxSizing:'border-box' },
  submitBtn:{ width:'100%', background:'linear-gradient(135deg,#B8860B,#D4A017)', color:'#3A0810', padding:'15px 0', border:'1px solid #B8860B', fontFamily:"'Cinzel',serif", fontSize:'13px', fontWeight:700, letterSpacing:'2px', cursor:'pointer', textTransform:'uppercase', borderRadius:'2px', marginTop:'8px', boxShadow:'0 2px 12px rgba(184,134,11,0.3)' },
  success: { textAlign:'center', padding:'40px 20px' },
  succH:   { fontFamily:"'Cinzel',serif", fontSize:'26px', fontWeight:700, color:'#3A0810', marginBottom:'12px' },
  succP:   { fontFamily:"'Cormorant Garamond',serif", fontSize:'19px', fontWeight:500, color:'#2A1000', lineHeight:1.7, marginBottom:'24px' },
  succBtn: { background:'transparent', border:'2px solid #B8860B', color:'#8B5A00', fontFamily:"'Cinzel',serif", fontSize:'12px', fontWeight:700, letterSpacing:'2px', padding:'10px 28px', cursor:'pointer', textTransform:'uppercase' },
}
