import React from 'react'
import PageHero from './PageHero'
import { SectionDivider, MandalaFull } from './Mandala'
import useWindowWidth from '../hooks/useWindowWidth'

const milestones = [
  { num: '1995',  lbl: 'Founded'        },
  { num: '40+',   lbl: 'Yrs Experience' },
  { num: '1000+', lbl: 'Retailers'      },
]

const mainDetails = [
  { icon: '📍', text: '127, Gautam Marg, Namdarpura, Ujjain, M.P.' },
  { icon: '📌', text: 'Laal Bai Ful Bai Mandir ke paas, Ujjain'    },
  { icon: '📞', text: '+91 81031 71719'                             },
  { icon: '⏰', text: 'Mon–Sat, 9:00 AM – 8:00 PM'                 },
]

const subDetails = [
  { icon: '🧵', text: 'Specialisation: Fabric Weaving & Quality Check' },
  { icon: '📍', text: '127, Gautam Marg, Namdarpura, Ujjain, M.P.'     },
  { icon: '📞', text: '+91 81031 71719'                                 },
]

const values = [
  { icon: '🏭', title: 'In-House Manufacturing',    desc: 'Every product is made at our own factory in Ujjain, ensuring uncompromised quality control at every step.' },
  { icon: '🧵', title: '20 Dhoti Styles — Mastered', desc: 'Mahesh ji knows over 20 traditional and modern dhoti weaving techniques — a rare expertise built over 40 years.' },
  { icon: '🤝', title: 'Honest Trade',               desc: 'Factory-direct pricing means no middleman — the same trust we have kept for decades across central India.' },
]

function OwnerCard({ initials, name, role, badge, age, exp, extraChip, bio, details }) {
  return (
    <div style={s.card}>
      <div style={s.cardInner} />
      <span style={s.cardBadge}>{badge}</span>
      <div style={s.mono}>{initials}</div>
      <h3 style={s.oName}>{name}</h3>
      <p  style={s.oRole}>{role}</p>
      <div style={s.chips}>
        {age       && <div style={s.chip}><span style={s.cN}>{age}</span><span style={s.cL}>Years Old</span></div>}
        {exp       && <div style={s.chip}><span style={s.cN}>{exp}</span><span style={s.cL}>Yrs Exp.</span></div>}
        {extraChip && <div style={s.chip}><span style={s.cN}>{extraChip.val}</span><span style={s.cL}>{extraChip.lbl}</span></div>}
      </div>
      <div style={s.div}><span style={s.dL}/><span style={s.dDot}>◆</span><span style={s.dL}/></div>
      <p style={s.bio}>{bio}</p>
      <div style={s.dets}>
        {details.map((d,i)=>(
          <div key={i} style={s.detRow}>
            <div style={s.detIcon}>{d.icon}</div>
            <span style={s.detText}>{d.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const w = useWindowWidth()
  const isMobile = w <= 768

  return (
    <div>
      <PageHero title="About Krishna Creation" subtitle="Decades of weaving quality, trust, and tradition into every thread" />

      <section style={s.section}>
        <div style={s.inner}>

          {/* Story */}
          <div style={s.storyBlock}>
            <span style={s.badge}>◆ Our Story ◆</span>
            <h2 style={s.storyH}>From a Single Loom to a Trusted Legacy</h2>
            <div style={{ ...s.storyGrid, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
              <p style={s.storyP}>Krishna Creation was established with a single vision — to bring authentic, handcrafted Indian textiles directly from the maker's hands to the buyer at honest factory prices. Based in Ujjain, Madhya Pradesh, near the sacred <strong style={s.strong}>Laal Bai Ful Bai Mandir</strong> in Namdarpura, we are a full-fledged manufacturing and distribution house.</p>
              <p style={s.storyP}>We manufacture sarees, dhotis, shole, kurtas, bandis and bagal bandis under one roof — so every buyer, wholesale or retail, receives the finest quality at factory price. Our network spans M.P., Rajasthan, Gujarat and beyond, serving over <strong style={s.strong}>1,000+ trusted retailers</strong>.</p>
            </div>
            <div style={s.miles}>
              {milestones.map((m,i)=>(
                <div key={i} style={s.mile}>
                  <span style={s.mileDot}>◆</span>
                  <div style={s.mileN}>{m.num}</div>
                  <div style={s.mileL}>{m.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values — with mandala divider above */}
          <div style={{ margin:'0 0 28px' }}>
            <SectionDivider color="#B8860B" bg="#FDF6E3" />
          </div>
          <div style={{ ...s.vRow, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)' }}>
            {values.map((v,i)=>(
              <div key={i} style={s.vCard}>
                <span style={s.vIcon}>{v.icon}</span>
                <div>
                  <div style={s.vTitle}>{v.title}</div>
                  <div style={s.vDesc}>{v.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Team heading — with mandala divider above */}
          <div style={{ margin:'0 0 28px' }}>
            <SectionDivider color="#B8860B" bg="#FDF6E3" />
          </div>
          <div style={s.teamHead}>
            <span style={s.badge}>◆ The Team ◆</span>
            <h2 style={s.teamTitle}>Meet the People Behind Krishna Creation</h2>
            <div style={s.teamRule}><span style={s.rLine}/><span style={s.rDot}>◈</span><span style={s.rLine}/></div>
          </div>

          {/* Cards */}
          <div style={{ ...s.cardsGrid, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
            <OwnerCard
              initials="MC" name="Mahesh Chouhan" role="Founder & Master Craftsman"
              badge="◆ Proprietor ◆" age="52" exp="40+"
              extraChip={{ val:'20+', lbl:'Dhoti Styles' }}
              bio={<>Shri <strong style={s.strong}>Mahesh Chouhan ji</strong> is a veteran of the Indian textile trade with over <strong style={s.strong}>40 years of hands-on experience</strong>. At 52, he carries the rare mastery of more than <strong style={s.strong}>20 distinct dhoti weaving and stitching techniques</strong> — knowledge built through decades of dedicated craft. His expertise spans fabric sourcing, weave design, bulk production and quality finishing, making Krishna Creation synonymous with excellence across central India.</>}
              details={mainDetails}
            />
            <OwnerCard
              initials="KC" name="Krishna Chouhan" role="Co-Owner & Upcoming Craftsman"
              badge="◆ Next Generation ◆" age="20" exp="4" extraChip={null}
              bio={<><strong style={s.strong}>Krishna Chouhan</strong>, at just 20 years of age, is already carving his path in the family business with <strong style={s.strong}>4 years of hands-on experience</strong>. Under the mentorship of Mahesh ji, he is actively learning the craft — from fabric selection and weave patterns to customer relations and wholesale operations. He represents the next chapter of Krishna Creation's legacy.</>}
              details={subDetails}
            />
          </div>

        </div>
      </section>

      {/* Location Banner */}
      <div style={s.locBanner}>
        <div style={{ ...s.locInner, flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'flex-start' }}>
          <span style={{ fontSize: isMobile ? '32px' : '42px', flexShrink: 0 }}>📍</span>
          <div>
            <div style={s.locTitle}>Find Us in Ujjain</div>
            <div style={s.locAddr}>127, Gautam Marg, Namdarpura, Ujjain, Madhya Pradesh</div>
            <div style={s.locNearby}>Laal Bai Ful Bai Mandir ke paas — ek mashoor landmark jo har Ujjain niwasi ko pata hai</div>
            <div style={{ ...s.locAddr, fontSize:'17px', marginTop:'8px' }}>📞 +91 81031 71719</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const s = {
  section: { padding: '72px 2rem 80px', background: '#FDF6E3' },
  inner:   { maxWidth: '1100px', margin: '0 auto' },
  badge:   { fontFamily:"'Cinzel',serif", fontSize:'12px', fontWeight:600, color:'#B8860B', letterSpacing:'3px', display:'block', marginBottom:'14px' },
  strong:  { color:'#5C0A1A', fontWeight:700 },

  /* Story */
  storyBlock: { marginBottom: '48px' },
  storyH:  { fontFamily:"'Cinzel',serif", fontSize:'clamp(22px,3vw,30px)', fontWeight:700, color:'#3A0810', letterSpacing:'1px', marginBottom:'24px', lineHeight:1.3 },
  storyGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'28px', marginBottom:'36px' },
  storyP:  { fontFamily:"'Cormorant Garamond',serif", fontSize:'19px', fontWeight:500, color:'#2A1000', lineHeight:1.85 },
  miles:   { display:'flex', gap:'16px', flexWrap:'wrap' },
  mile:    { textAlign:'center', padding:'18px 22px', background:'linear-gradient(135deg,#F7EDD0,#EFE0B8)', border:'1px solid #B8860B', flex:1, minWidth:'100px', position:'relative' },
  mileDot: { position:'absolute', top:'-9px', left:'50%', transform:'translateX(-50%)', fontSize:'12px', color:'#B8860B', background:'#F7EDD0', padding:'0 4px' },
  mileN:   { fontFamily:"'Cinzel',serif", fontSize:'28px', fontWeight:700, color:'#3A0810' },
  mileL:   { fontFamily:"'Inter',sans-serif", fontSize:'11px', fontWeight:600, color:'#4A2800', letterSpacing:'1px', textTransform:'uppercase', marginTop:'4px' },

  /* Values */
  vRow:   { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px', marginBottom:'60px' },
  vCard:  { display:'flex', gap:'14px', alignItems:'flex-start', padding:'20px', background:'#F7EDD0', border:'1px solid rgba(184,134,11,0.4)', borderLeft:'3px solid #B8860B' },
  vIcon:  { fontSize:'26px', flexShrink:0, marginTop:'2px' },
  vTitle: { fontFamily:"'Cinzel',serif", fontSize:'13px', fontWeight:700, color:'#3A0810', letterSpacing:'0.5px', marginBottom:'6px' },
  vDesc:  { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#2A1000', lineHeight:1.7 },

  /* Team */
  teamHead:  { textAlign:'center', marginBottom:'40px' },
  teamTitle: { fontFamily:"'Cinzel',serif", fontSize:'clamp(20px,3vw,28px)', fontWeight:700, color:'#3A0810', letterSpacing:'1.5px', marginBottom:'14px' },
  teamRule:  { display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', maxWidth:'280px', margin:'0 auto' },
  rLine:     { flex:1, height:'1px', background:'#B8860B', display:'block' },
  rDot:      { fontFamily:"'Cinzel',serif", fontSize:'14px', color:'#B8860B' },

  cardsGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'28px', alignItems:'start' },

  /* Card */
  card:     { background:'linear-gradient(160deg,#F7EDD0 0%,#EFE0B8 100%)', border:'1px solid #B8860B', padding:'36px 32px 32px', position:'relative', boxShadow:'0 6px 28px rgba(92,10,26,0.1)' },
  cardInner:{ position:'absolute', inset:'6px', border:'1px solid rgba(184,134,11,0.22)', pointerEvents:'none' },
  cardBadge:{ display:'inline-block', fontFamily:"'Cinzel',serif", fontSize:'10px', fontWeight:600, letterSpacing:'2.5px', padding:'4px 14px', border:'1px solid rgba(184,134,11,0.45)', color:'#8B5A00', marginBottom:'18px', textTransform:'uppercase', background:'rgba(184,134,11,0.07)' },
  mono:     { width:'76px', height:'76px', margin:'0 auto 16px', background:'linear-gradient(135deg,#5C0A1A,#8B1A2E)', display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid #B8860B', fontFamily:"'Cinzel',serif", fontSize:'26px', color:'#F0C040', fontWeight:700, clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)', boxShadow:'0 2px 14px rgba(184,134,11,0.35)' },
  oName:    { fontFamily:"'Cinzel',serif", fontSize:'21px', fontWeight:700, color:'#3A0810', textAlign:'center', letterSpacing:'1.5px', marginBottom:'5px' },
  oRole:    { textAlign:'center', fontFamily:"'Cormorant Garamond',serif", fontSize:'15px', fontWeight:600, color:'#6B2A10', letterSpacing:'2px', textTransform:'uppercase', fontStyle:'italic', marginBottom:'20px' },
  chips:    { display:'flex', gap:'10px', justifyContent:'center', flexWrap:'wrap', marginBottom:'20px' },
  chip:     { display:'flex', flexDirection:'column', alignItems:'center', padding:'9px 16px', background:'rgba(92,10,26,0.08)', border:'1px solid rgba(184,134,11,0.4)', minWidth:'68px' },
  cN:       { fontFamily:"'Cinzel',serif", fontSize:'22px', fontWeight:700, color:'#3A0810', lineHeight:1.1 },
  cL:       { fontFamily:"'Inter',sans-serif", fontSize:'9px', fontWeight:600, color:'#4A2800', letterSpacing:'0.5px', marginTop:'3px', textTransform:'uppercase', textAlign:'center' },
  div:      { display:'flex', alignItems:'center', gap:'10px', maxWidth:'200px', margin:'0 auto 20px' },
  dL:       { flex:1, height:'1px', background:'linear-gradient(90deg,transparent,#B8860B)', display:'block' },
  dDot:     { color:'#B8860B', fontSize:'10px' },
  bio:      { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#2A1000', lineHeight:1.85, textAlign:'center', marginBottom:'24px' },
  dets:     { display:'flex', flexDirection:'column', gap:'10px', borderTop:'1px solid rgba(184,134,11,0.3)', paddingTop:'18px' },
  detRow:   { display:'flex', gap:'12px', alignItems:'flex-start' },
  detIcon:  { width:'32px', height:'32px', background:'linear-gradient(135deg,#5C0A1A,#8B1A2E)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', flexShrink:0, borderRadius:'2px' },
  detText:  { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#2A1000', paddingTop:'5px', lineHeight:1.55 },

  /* Location */
  locBanner: { background:'linear-gradient(135deg,#480812,#6B0F22)', borderTop:'3px solid #B8860B', padding:'44px 2rem' },
  locInner:  { maxWidth:'900px', margin:'0 auto', display:'flex', gap:'24px', alignItems:'flex-start' },
  locTitle:  { fontFamily:"'Cinzel',serif", fontSize:'18px', fontWeight:700, color:'#F0C040', letterSpacing:'2px', marginBottom:'8px' },
  locAddr:   { fontFamily:"'Cormorant Garamond',serif", fontSize:'20px', fontWeight:500, color:'#FDEFD8', lineHeight:1.6, marginBottom:'6px' },
  locNearby: { fontFamily:"'Cormorant Garamond',serif", fontSize:'17px', fontWeight:500, color:'#EAC86A', fontStyle:'italic', lineHeight:1.6 },
}
