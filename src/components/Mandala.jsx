import React from 'react'

/* ═══════════════════════════════════════════════════════════
   MANDALA.JSX  —  All decorative SVG components
   High-visibility versions with strong stroke weights
   ═══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────
   1. FULL MANDALA  — circular, used as hero background
   ───────────────────────────────────────────────────────── */
export function MandalaFull({ size = 400, opacity = 0.50, color = '#D4A017' }) {
  const c = size / 2

  // helper: point on circle at angle (degrees), radius r
  const pt = (angleDeg, r) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180
    return [c + r * Math.cos(rad), c + r * Math.sin(rad)]
  }

  const R = size / 2   // max radius

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}
      style={{ display: 'block' }} aria-hidden="true">
      <g opacity={opacity} fill="none" stroke={color} strokeLinecap="round">

        {/* ── Outermost dotted ring ── */}
        <circle cx={c} cy={c} r={R * 0.96} strokeWidth="1" strokeDasharray="5 7" />

        {/* ── Outer petal ring  (16 petals) ── */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a  = (i * 360) / 16
          const [ox, oy] = pt(a, R * 0.96)
          const [mx, my] = pt(a, R * 0.80)
          const [lx, ly] = pt(a - 11, R * 0.88)
          const [rx, ry] = pt(a + 11, R * 0.88)
          return (
            <path key={i}
              d={`M${mx},${my} Q${lx},${ly} ${ox},${oy} Q${rx},${ry} ${mx},${my}Z`}
              strokeWidth="1.2"
            />
          )
        })}

        {/* ── Solid rings ── */}
        {[0.78, 0.62, 0.46, 0.30].map((f, i) => (
          <circle key={i} cx={c} cy={c} r={R * f}
            strokeWidth={i === 0 ? 1.5 : i === 3 ? 1.5 : 1}
            strokeDasharray={i === 1 ? '3 5' : i === 2 ? '1 4' : 'none'}
          />
        ))}

        {/* ── Middle petal ring  (12 petals) ── */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a  = (i * 360) / 12 + 15
          const [ox, oy] = pt(a, R * 0.62)
          const [mx, my] = pt(a, R * 0.48)
          const [lx, ly] = pt(a - 10, R * 0.56)
          const [rx, ry] = pt(a + 10, R * 0.56)
          return (
            <path key={i}
              d={`M${mx},${my} Q${lx},${ly} ${ox},${oy} Q${rx},${ry} ${mx},${my}Z`}
              strokeWidth="1.1"
            />
          )
        })}

        {/* ── Spoke lines ── */}
        {Array.from({ length: 16 }).map((_, i) => {
          const [x1, y1] = pt((i * 360) / 16, R * 0.30)
          const [x2, y2] = pt((i * 360) / 16, R * 0.78)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.7" />
        })}

        {/* ── Inner 8-petal lotus ── */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a  = (i * 360) / 8
          const [ox, oy] = pt(a, R * 0.30)
          const [mx, my] = pt(a, R * 0.16)
          const [lx, ly] = pt(a - 12, R * 0.24)
          const [rx, ry] = pt(a + 12, R * 0.24)
          return (
            <path key={i}
              d={`M${mx},${my} Q${lx},${ly} ${ox},${oy} Q${rx},${ry} ${mx},${my}Z`}
              strokeWidth="1.2"
            />
          )
        })}

        {/* ── Centre circle + dot ── */}
        <circle cx={c} cy={c} r={R * 0.07} strokeWidth="1.5" />
        <circle cx={c} cy={c} r={R * 0.025} fill={color} stroke="none" />

        {/* ── Diamond accents on outer ring ── */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * 360) / 8
          const [px, py] = pt(a, R * 0.96)
          const rad = ((a - 90) * Math.PI) / 180
          const dx = Math.cos(rad) * 5
          const dy = Math.sin(rad) * 5
          return (
            <polygon key={i}
              points={`${px},${py - 6} ${px + dx * 1.2},${py + dy * 1.2} ${px},${py + 6} ${px - dx * 1.2},${py - dy * 1.2}`}
              fill={color} stroke="none" opacity="0.8"
            />
          )
        })}
      </g>
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────
   2. CORNER MANDALA  — quarter-circle for hero corners
   ───────────────────────────────────────────────────────── */
export function CornerMandala({ size = 140, color = '#D4A017', opacity = 0.35, rotate = 0 }) {
  const R = size

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}
      style={{ display: 'block', transform: `rotate(${rotate}deg)` }}
      aria-hidden="true">
      <g fill="none" stroke={color} opacity={opacity} strokeLinecap="round">

        {/* Concentric quarter-arcs */}
        {[0.95, 0.78, 0.60, 0.42].map((f, i) => (
          <path key={i}
            d={`M${R * f},0 A${R * f},${R * f} 0 0,0 0,${R * f}`}
            strokeWidth={i === 0 ? 1.5 : 1}
            strokeDasharray={i === 1 ? '4 5' : i === 2 ? '2 4' : 'none'}
          />
        ))}

        {/* Radiating lines */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i * 90) / 5
          const rad = (angle * Math.PI) / 180
          const x1 = Math.cos(rad) * R * 0.42
          const y1 = Math.sin(rad) * R * 0.42
          const x2 = Math.cos(rad) * R * 0.93
          const y2 = Math.sin(rad) * R * 0.93
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.8" />
        })}

        {/* Petal tips */}
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i * 90) / 4
          const rad = (angle * Math.PI) / 180
          const px = Math.cos(rad) * R * 0.78
          const py = Math.sin(rad) * R * 0.78
          return (
            <ellipse key={i} cx={px} cy={py} rx={R * 0.04} ry={R * 0.10}
              transform={`rotate(${angle + 90}, ${px}, ${py})`}
              strokeWidth="1.1"
            />
          )
        })}

        {/* Outer diamond dots */}
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i * 90) / 4
          const rad = (angle * Math.PI) / 180
          const px = Math.cos(rad) * R * 0.95
          const py = Math.sin(rad) * R * 0.95
          return (
            <polygon key={i}
              points={`${px - 4},${py} ${px},${py - 6} ${px + 4},${py} ${px},${py + 6}`}
              fill={color} stroke="none" opacity="0.9"
            />
          )
        })}
      </g>
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────
   3. SECTION DIVIDER  — ornate horizontal rule
      Used between cream-background sections
   ───────────────────────────────────────────────────────── */
export function SectionDivider({ color = '#B8860B', bg = '#FDF6E3' }) {
  const W = 1200
  const H = 56
  const CX = W / 2

  // Lotus path at centre
  const lotus = (x, y, s = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x},${y}) scale(${s})`}>
      {/* 3 petals */}
      <path d="M0,0 Q-7,-14 0,-20 Q7,-14 0,0" strokeWidth="1.4" />
      <path d="M0,0 Q-14,-7 -18,-14 Q-8,-10 0,0" strokeWidth="1.4" />
      <path d="M0,0 Q14,-7 18,-14 Q8,-10 0,0" strokeWidth="1.4" />
      <circle r="2.5" fill={color} stroke="none" />
    </g>
  )

  return (
    <div style={{ width: '100%', background: bg, lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H}
        preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g fill="none" stroke={color}>

          {/* Main centre line */}
          <line x1="0" y1={H / 2} x2={W} y2={H / 2} strokeWidth="0.8" opacity="0.5" />

          {/* Upper fine line */}
          <line x1="0" y1={H / 2 - 5} x2={W} y2={H / 2 - 5}
            strokeWidth="0.4" opacity="0.35" strokeDasharray="6 8" />

          {/* Centre lotus */}
          {lotus(CX, H / 2 + 10, 1.1)}

          {/* Symmetrical lotuses */}
          {[-280, -140, 140, 280].map((offset) =>
            lotus(CX + offset, H / 2 + 8, 0.75)
          )}

          {/* Vine curves between lotuses */}
          {[-280, -140, 0, 140].map((x, i) => {
            const x1 = CX + x + 22
            const x2 = CX + x + 118
            const mid = (x1 + x2) / 2
            return (
              <path key={i}
                d={`M${x1},${H / 2} Q${mid},${H / 2 - 12} ${x2},${H / 2}`}
                strokeWidth="0.8" opacity="0.6"
              />
            )
          })}

          {/* Diamond accents */}
          {[-420, -350, -210, -70, 70, 210, 350, 420].map((offset, i) => {
            const x = CX + offset
            const y = H / 2
            return (
              <polygon key={i}
                points={`${x},${y - 5} ${x + 4},${y} ${x},${y + 5} ${x - 4},${y}`}
                fill={color} stroke="none" opacity="0.7"
              />
            )
          })}

          {/* End flourishes */}
          <line x1="0" y1={H / 2} x2="60" y2={H / 2} strokeWidth="1.5" opacity="0.6" />
          <line x1={W - 60} y1={H / 2} x2={W} y2={H / 2} strokeWidth="1.5" opacity="0.6" />
        </g>
      </svg>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────
   4. DARK SECTION DIVIDER  — for use on dark (maroon) bg
   ───────────────────────────────────────────────────────── */
export function SectionDividerDark({ color = '#D4A017', bg = '#2A0E04' }) {
  return <SectionDivider color={color} bg={bg} />
}

/* ─────────────────────────────────────────────────────────
   5. HERO BOTTOM ARC  — decorative arch at hero base
   ───────────────────────────────────────────────────────── */
export function HeroBottomArc({ color = '#D4A017', opacity = 0.45 }) {
  const W = 1400
  const H = 80
  const CX = W / 2

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H}
      preserveAspectRatio="xMidYMax meet"
      style={{ display: 'block', marginBottom: '-2px' }}
      aria-hidden="true">
      <g fill="none" stroke={color} opacity={opacity} strokeLinecap="round">

        {/* Main arch */}
        <path d={`M0,${H} Q${CX},0 ${W},${H}`} strokeWidth="1.5" />
        {/* Inner arch */}
        <path d={`M80,${H} Q${CX},${H * 0.25} ${W - 80},${H}`} strokeWidth="0.8"
          strokeDasharray="6 8" />

        {/* Arch petal tips — 11 points along the arch */}
        {Array.from({ length: 11 }).map((_, i) => {
          const t  = i / 10
          const x  = t * W
          // quadratic bezier y
          const y  = H - 2 * (1 - t) * t * H - t * t * 0
          // normal outward
          return (
            <g key={i} transform={`translate(${x},${y})`}>
              <polygon points="0,-8 5,0 0,8 -5,0" fill={color} stroke="none" opacity="0.75" />
            </g>
          )
        })}

        {/* Centre lotus at top of arch */}
        <g transform={`translate(${CX}, 6)`}>
          <path d="M0,0 Q-8,-16 0,-24 Q8,-16 0,0" strokeWidth="1.5" />
          <path d="M0,0 Q-16,-8 -20,-18 Q-8,-12 0,0" strokeWidth="1.5" />
          <path d="M0,0 Q16,-8 20,-18 Q8,-12 0,0" strokeWidth="1.5" />
          <circle r="3" fill={color} stroke="none" />
        </g>
      </g>
    </svg>
  )
}
