/**
 * Flat SVG illustrations (no gradients). Colours come from CSS classes
 * (.f-1 … .f-5, .f-plum …) defined in global.css, so they follow the theme.
 */
import { Plane, Plane as PlaneIcon, Cpu, Satellite, MonitorDot, Droplets, Sprout, Radar } from 'lucide-react'

export function HeroArt({ t }) {
  return (
    <svg className="hero-art" viewBox="0 0 560 500" role="img" aria-label={t.art.forecast}>
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect className="f-2" width="6" height="6" />
          <rect className="f-paper" width="2.5" height="6" />
        </pattern>
      </defs>
      {/* background shapes */}
      <circle className="f-2" cx="330" cy="240" r="190" opacity="0.9" />
      <path className="f-3" d="M120 500 V330 a110 110 0 0 1 220 0 V500 Z" />
      <circle className="f-5" cx="470" cy="80" r="26" />
      <rect className="f-1" x="40" y="60" width="54" height="54" rx="14" transform="rotate(12 67 87)" />

      {/* laptop */}
      <g>
        <rect className="f-plum" x="150" y="150" width="290" height="190" rx="16" />
        <rect className="f-plum2" x="164" y="164" width="262" height="162" rx="8" />
        {/* code lines */}
        <rect className="f-1" x="182" y="186" width="70" height="9" rx="4.5" />
        <rect className="f-paper o-50" x="260" y="186" width="96" height="9" rx="4.5" />
        <rect className="f-4" x="198" y="206" width="54" height="9" rx="4.5" />
        <rect className="f-paper o-50" x="260" y="206" width="120" height="9" rx="4.5" />
        <rect className="f-5" x="198" y="226" width="88" height="9" rx="4.5" />
        <rect className="f-3" x="198" y="246" width="40" height="9" rx="4.5" />
        <rect className="f-paper o-50" x="246" y="246" width="70" height="9" rx="4.5" />
        <rect className="f-2l" x="182" y="266" width="110" height="9" rx="4.5" />
        <rect className="f-paper o-50" x="182" y="286" width="60" height="9" rx="4.5" />
        <rect className="f-1" x="250" y="286" width="9" height="9" rx="2" />
        <path className="f-plum" d="M120 340 H470 l-22 26 H142 Z" />
        <rect className="f-plum2" x="262" y="346" width="66" height="6" rx="3" />
      </g>

      {/* floating chart card */}
      <g className="float-a">
        <rect className="f-paper" x="330" y="40" width="200" height="130" rx="16" />
        <text className="art-label" x="348" y="66">
          {t.art.forecast}
        </text>
        {[38, 52, 44, 64, 58].map((h, i) => (
          <rect key={i} className="f-1" x={350 + i * 26} y={150 - h} width="16" height={h} rx="4" />
        ))}
        <rect className="f-2" x="480" y="76" width="16" height="74" rx="4" />
        <rect className="f-2" x="506" y="64" width="16" height="86" rx="4" fill="url(#hatch)" style={{ fill: 'url(#hatch)' }} />
        <path className="s-ink" d="M358 112 L384 98 L410 106 L436 86 L462 92 L488 74 L514 62" fill="none" strokeWidth="2.5" />
        <circle className="f-ink" cx="514" cy="62" r="4.5" />
      </g>

      {/* floating database card */}
      <g className="float-b">
        <rect className="f-paper" x="20" y="250" width="150" height="112" rx="16" />
        <ellipse className="f-4" cx="70" cy="282" rx="30" ry="10" />
        <path className="f-4" d="M40 282 v46 a30 10 0 0 0 60 0 v-46 a30 10 0 0 1 -60 0z" />
        <ellipse className="f-4d" cx="70" cy="298" rx="30" ry="10" opacity="0.35" />
        <ellipse className="f-4d" cx="70" cy="314" rx="30" ry="10" opacity="0.35" />
        <text className="art-label" x="112" y="292">
          SQL
        </text>
        <rect className="f-line" x="112" y="304" width="40" height="7" rx="3.5" />
        <rect className="f-line" x="112" y="318" width="28" height="7" rx="3.5" />
      </g>

      {/* phone */}
      <g className="float-c">
        <rect className="f-plum" x="452" y="300" width="88" height="160" rx="18" />
        <rect className="f-paper" x="460" y="312" width="72" height="136" rx="12" />
        <rect className="f-1l" x="468" y="324" width="56" height="28" rx="7" />
        <rect className="f-2l" x="468" y="360" width="56" height="28" rx="7" />
        <text className="art-mini" x="474" y="342">
          USD
        </text>
        <text className="art-mini" x="474" y="378">
          KGS
        </text>
        <rect className="f-line" x="468" y="398" width="56" height="6" rx="3" />
        <rect className="f-line" x="468" y="410" width="40" height="6" rx="3" />
        <rect className="f-line" x="468" y="422" width="48" height="6" rx="3" />
      </g>

      {/* sparkles */}
      <path className="f-5" d="M110 190 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" />
      <path className="f-paper" d="M300 110 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" />
    </svg>
  )
}

function Win({ children, dark }) {
  return (
    <g>
      <rect className={dark ? 'f-plum' : 'f-paper'} x="40" y="24" width="320" height="176" rx="14" />
      <circle className="f-1" cx="60" cy="42" r="5" />
      <circle className="f-5" cx="76" cy="42" r="5" />
      <circle className="f-4" cx="92" cy="42" r="5" />
      {children}
    </g>
  )
}

/** Small illustration for each project card. */
export function ProjectArt({ id }) {
  return (
    <svg className={`project-art art-${id}`} viewBox="0 0 400 220" aria-hidden="true">
      {id === 'ngu-schedule' && (
        <Win>
          {['Пн', 'Вт', 'Ср', 'Чт', 'Пт'].map((d, i) => (
            <rect key={d} className="f-line" x={62 + i * 58} y="62" width="48" height="8" rx="4" />
          ))}
          {Array.from({ length: 15 }).map((_, k) => {
            const c = k % 5
            const r = Math.floor(k / 5)
            const ev = { 0: 'f-1', 2: 'f-2', 4: 'f-4', 6: 'f-3', 8: 'f-1', 11: 'f-5', 13: 'f-2' }[k]
            return <rect key={k} className={ev || 'f-bg'} x={62 + c * 58} y={80 + r * 38} width="48" height="30" rx="7" />
          })}
        </Win>
      )}
      {id === 'restaurant-db' && (
        <g>
          {[
            [40, 30, 'f-1'],
            [150, 20, 'f-2'],
            [270, 40, 'f-4'],
            [70, 130, 'f-3'],
            [200, 125, 'f-5'],
          ].map(([x, y, c], i) => (
            <g key={i}>
              <rect className="f-paper" x={x} y={y} width="96" height="70" rx="10" />
              <rect className={c} x={x} y={y} width="96" height="18" rx="9" />
              <rect className={c} x={x} y={y + 9} width="96" height="9" />
              <rect className="f-line" x={x + 10} y={y + 28} width="60" height="6" rx="3" />
              <rect className="f-line" x={x + 10} y={y + 41} width="44" height="6" rx="3" />
              <rect className="f-line" x={x + 10} y={y + 54} width="52" height="6" rx="3" />
            </g>
          ))}
          <path className="s-dash" d="M136 60 H150 M246 55 H270 M118 100 V130 M246 90 C 260 110, 250 140, 296 140 M166 160 H200" fill="none" />
        </g>
      )}
      {id === 'currency' && (
        <g>
          <circle className="f-5" cx="96" cy="120" r="42" />
          <text className="art-big" x="96" y="132" textAnchor="middle">
            $
          </text>
          <circle className="f-4" cx="304" cy="96" r="34" />
          <text className="art-big" x="304" y="107" textAnchor="middle">
            €
          </text>
          <rect className="f-plum" x="150" y="14" width="100" height="192" rx="20" />
          <rect className="f-paper" x="159" y="28" width="82" height="164" rx="12" />
          <rect className="f-1l" x="168" y="40" width="64" height="30" rx="8" />
          <rect className="f-2l" x="168" y="86" width="64" height="30" rx="8" />
          <text className="art-mini" x="176" y="59">
            USD
          </text>
          <text className="art-mini" x="176" y="105">
            KGS
          </text>
          <path className="s-ink" d="M200 74 v8 M196 78 l4 4 4-4" fill="none" />
          {['EUR', 'KZT', 'RUB'].map((c, i) => (
            <g key={c}>
              <rect className="f-bg" x={168 + i * 22} y="126" width="20" height="14" rx="4" />
            </g>
          ))}
          <rect className="f-line" x="168" y="152" width="64" height="6" rx="3" />
          <rect className="f-line" x="168" y="164" width="44" height="6" rx="3" />
        </g>
      )}
      {id === 'ai-automation' && (
        <Win dark>
          <circle className="f-1" cx="290" cy="112" r="48" />
          <circle className="f-2" cx="318" cy="92" r="26" />
          <rect className="f-paper" x="66" y="78" width="120" height="10" rx="5" />
          <rect className="f-3" x="66" y="98" width="150" height="14" rx="7" />
          <rect className="f-paper o-50" x="66" y="122" width="96" height="8" rx="4" />
          <rect className="f-paper" x="66" y="146" width="70" height="22" rx="11" />
          <rect className="f-glass" x="220" y="128" width="110" height="52" rx="10" />
          <rect className="f-paper o-70" x="232" y="140" width="70" height="6" rx="3" />
          <rect className="f-paper o-50" x="232" y="152" width="50" height="6" rx="3" />
          <rect className="f-paper o-50" x="232" y="164" width="60" height="6" rx="3" />
        </Win>
      )}
    </svg>
  )
}

/** Hub diagram for the internship: technologies around farm data. */
const hubIcons = [Plane, Cpu, Satellite, MonitorDot, Droplets, Sprout]
export function AgriHub({ t }) {
  const n = t.agri.nodes.length
  const pts = t.agri.nodes.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 38]
  })
  return (
    <div className="hub" aria-label={t.agri.title} role="img">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <circle className="hub-ring" cx="50" cy="50" r="38" />
        {pts.map(([x, y], i) => (
          <line key={i} className="hub-line" x1="50" y1="50" x2={x} y2={y} />
        ))}
      </svg>
      <div className="hub-center">
        <Radar size={22} aria-hidden="true" />
        <span>{t.agri.center}</span>
      </div>
      {t.agri.nodes.map((label, i) => {
        const Icon = hubIcons[i]
        return (
          <div key={label} className={`hub-node hue-${i % 5}`} style={{ left: `${pts[i][0]}%`, top: `${pts[i][1]}%` }}>
            <span className="icon-bubble">
              <Icon size={17} />
            </span>
            <small>{label}</small>
          </div>
        )
      })}
    </div>
  )
}

/** Naryn → Poland route card. */
export function RouteCard({ t }) {
  const r = t.route
  return (
    <div className="route">
      <svg viewBox="0 0 300 90" aria-hidden="true">
        <path className="route-path" d="M20 70 Q150 -20 280 70" fill="none" />
        <circle className="f-1" cx="20" cy="70" r="7" />
        <circle className="f-4" cx="280" cy="70" r="7" />
      </svg>
      <span className="route-plane" aria-hidden="true">
        <PlaneIcon size={18} />
      </span>
      <div className="route-ends">
        <div>
          <strong>{r.from}</strong>
          <small>{r.fromSub}</small>
        </div>
        <div className="r">
          <strong>{r.to}</strong>
          <small>{r.toSub}</small>
        </div>
      </div>
    </div>
  )
}
