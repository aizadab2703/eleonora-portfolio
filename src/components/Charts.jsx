import { useEffect, useMemo, useState } from 'react'
import { Database, Brain, Grid3x3, ShoppingCart, FileText, ArrowRight } from 'lucide-react'
import { academicCategories, categoryOrder, notTech } from '../data/content'
import { useReveal } from '../hooks/useReveal'

/* Category → palette slot (fixed order, never cycled). Extra categories fold to neutral. */
export const catSlot = (cat) => {
  const i = categoryOrder.indexOf(cat)
  return i >= 0 && i < 5 ? `c-${i + 1}` : 'c-n'
}

export function plural(n, forms) {
  if (forms.length === 3 && forms[0] !== forms[1]) {
    const m10 = n % 10
    const m100 = n % 100
    if (m10 === 1 && m100 !== 11) return forms[0]
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms[1]
    return forms[2]
  }
  return n === 1 ? forms[0] : forms[1]
}

/* ───────── Animated counter ───────── */
export function Counter({ value }) {
  const [ref, visible] = useReveal({ threshold: 0.4 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!visible) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setN(value)
      return
    }
    let raf
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 900)
      setN(Math.round(value * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, value])
  return (
    <span ref={ref} className="counter" aria-label={String(value)}>
      {n}
    </span>
  )
}

/* ───────── Segmented bar: all projects by area ───────── */
export function ProjectMix({ t, active, onSelect }) {
  const data = useMemo(() => {
    const counts = {}
    t.projects.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1))
    academicCategories.forEach((c) => (counts[c] = (counts[c] || 0) + 1))
    return categoryOrder.filter((c) => counts[c]).map((c) => ({ cat: c, n: counts[c] }))
  }, [t])
  const total = data.reduce((a, d) => a + d.n, 0)
  const mainCats = new Set(t.projects.map((p) => p.category))
  const [hover, setHover] = useState(null)

  return (
    <figure className="mix">
      <figcaption>
        <strong>{t.mix.title}</strong>
        <span className="muted small">{t.mix.note}</span>
      </figcaption>
      <div className="mix-bar" role="img" aria-label={data.map((d) => `${t.categories[d.cat]}: ${d.n}`).join(', ')}>
        {data.map((d) => (
          <span
            key={d.cat}
            className={`mix-seg ${catSlot(d.cat)} ${hover && hover !== d.cat ? 'dim' : ''}`}
            style={{ flexGrow: d.n }}
            onMouseEnter={() => setHover(d.cat)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="mix-n">{d.n}</span>
            {hover === d.cat && (
              <span className="tip" role="tooltip">
                {t.categories[d.cat]} · {d.n} {plural(d.n, t.plural)} · {Math.round((d.n / total) * 100)}%
              </span>
            )}
          </span>
        ))}
      </div>
      <ul className="mix-legend">
        {data.map((d) => {
          const clickable = mainCats.has(d.cat)
          const Tag = clickable ? 'button' : 'span'
          return (
            <li key={d.cat}>
              <Tag
                className={`legend-item ${active === d.cat ? 'on' : ''}`}
                onMouseEnter={() => setHover(d.cat)}
                onMouseLeave={() => setHover(null)}
                {...(clickable ? { type: 'button', onClick: () => onSelect(active === d.cat ? 'all' : d.cat), 'aria-pressed': active === d.cat } : {})}
              >
                <i className={`sw ${catSlot(d.cat)}`} aria-hidden="true" />
                {t.categories[d.cat]} <b>{d.n}</b>
              </Tag>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}

/* ───────── Matrix: technology × project ───────── */
export function SkillMatrix({ t }) {
  const projects = t.projects
  const rows = useMemo(() => {
    const order = []
    projects.forEach((p) => p.tech.forEach((x) => !notTech.includes(x) && !order.includes(x) && order.push(x)))
    return order
      .map((tech) => ({ tech, used: projects.map((p) => p.tech.includes(tech)) }))
      .map((r) => ({ ...r, n: r.used.filter(Boolean).length }))
      .sort((a, b) => b.n - a.n)
  }, [projects])
  const [hr, setHr] = useState(null)
  const [hc, setHc] = useState(null)

  return (
    <figure className="matrix card">
      <figcaption>
        <h3>{t.matrix.title}</h3>
        <p className="muted small">{t.matrix.intro}</p>
      </figcaption>
      <div className="matrix-scroll">
        <table onMouseLeave={() => (setHr(null), setHc(null))}>
          <thead>
            <tr>
              <th scope="col" className="mx-tech">
                {t.matrix.tech}
              </th>
              {projects.map((p, j) => (
                <th key={p.id} scope="col" className={hc === j ? 'hl' : ''} onMouseEnter={() => (setHc(j), setHr(null))}>
                  <span>{t.shortNames[p.id]}</span>
                </th>
              ))}
              <th scope="col" className="mx-total">
                {t.matrix.total}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.tech} className={hr === i ? 'hl' : ''} onMouseEnter={() => setHr(i)}>
                <th scope="row" className="mx-tech">
                  {r.tech}
                </th>
                {r.used.map((u, j) => (
                  <td
                    key={j}
                    className={`${hc === j ? 'hl' : ''}`}
                    onMouseEnter={() => setHc(j)}
                    title={u ? `${r.tech} — ${projects[j].name}` : undefined}
                  >
                    {u ? <span className="mx-dot" aria-label="✓" /> : <span className="mx-empty" aria-hidden="true" />}
                  </td>
                ))}
                <td className="mx-total">
                  <span className="mx-bar">
                    <span style={{ width: `${(r.n / projects.length) * 100}%` }} />
                  </span>
                  <b>{r.n}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

/* ───────── Language scale (CEFR for TR/EN) ───────── */
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
export function LanguageScale({ t }) {
  return (
    <div className="lscale">
      <div className="lscale-head" aria-hidden="true">
        <span />
        <div className="lscale-ticks">
          {CEFR.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
      {t.languages.map((l, i) => (
        <div key={l.name} className="lscale-row">
          <span className="lscale-name">{l.name}</span>
          <div className="lscale-track" role="img" aria-label={`${l.name}: ${l.level}`}>
            {l.full ? (
              <span className={`lscale-full c-${i + 1}`}>{l.level}</span>
            ) : (
              CEFR.map((c, k) => (
                <span key={c} className={`lscale-cell ${k <= l.cefr[1] ? `c-${i + 1}` : ''} ${k >= l.cefr[0] && k <= l.cefr[1] ? 'range' : ''}`} />
              ))
            )}
          </div>
          {!l.full && <span className="lscale-level muted">{l.level}</span>}
        </div>
      ))}
      <p className="muted tiny">{t.cefrNote}</p>
    </div>
  )
}

/* ───────── SmartStock pipeline ───────── */
const stepIcons = { data: Database, brain: Brain, grid: Grid3x3, cart: ShoppingCart, file: FileText }
export function Pipeline({ t }) {
  return (
    <div className="pipeline">
      <h4 className="mini-head">{t.pipeline.title}</h4>
      <ol>
        {t.pipeline.steps.map((s, i) => {
          const Icon = stepIcons[s.icon]
          return (
            <li key={s.t} className={`hue-${i}`}>
              <span className="icon-bubble">
                <Icon size={18} />
              </span>
              <strong>{s.t}</strong>
              <small>{s.d}</small>
              {i < t.pipeline.steps.length - 1 && <ArrowRight className="pl-arrow" size={16} aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ───────── ABC/XYZ explainer (sequential, one hue) ───────── */
export function AbcMatrix({ t }) {
  const a = t.abc
  return (
    <figure className="abc">
      <figcaption className="mini-head">{a.title}</figcaption>
      <div className="abc-grid" role="table" aria-label={a.title}>
        <span role="columnheader" />
        {a.cols.map((c) => (
          <span key={c} role="columnheader" className="abc-col">
            {c}
          </span>
        ))}
        {a.rows.map((r, i) => (
          <div key={r} role="row" className="abc-row">
            <span role="rowheader" className="abc-rowh">
              {r}
            </span>
            {['X', 'Y', 'Z'].map((z, j) => (
              <span key={z} role="cell" className={`abc-cell s-${i + j}`}>
                {'ABC'[i]}
                {z}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="abc-key" aria-hidden="true">
        <span>{a.high}</span>
        <i className="s-0" />
        <i className="s-1" />
        <i className="s-2" />
        <i className="s-3" />
        <i className="s-4" />
        <span>{a.low}</span>
      </div>
      <p className="muted small">{a.note}</p>
    </figure>
  )
}

/* ───────── Illustrative forecast chart (no real numbers shown) ───────── */
export function ForecastArt({ t }) {
  const actual = [42, 55, 48, 62, 58, 70, 66, 78]
  const fc = [84, 80, 90]
  const all = [...actual, ...fc]
  const W = 360
  const H = 150
  const bw = W / all.length
  const y = (v) => H - (v / 100) * H
  return (
    <figure className="forecast">
      <svg viewBox={`0 0 ${W} ${H + 4}`} role="img" aria-label={t.forecastCaption}>
        <defs>
          <pattern id="fhatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect className="f-2" width="6" height="6" />
            <rect className="f-plum" width="2" height="6" />
          </pattern>
        </defs>
        <line className="axis" x1="0" x2={W} y1={H} y2={H} />
        {all.map((v, i) => (
          <rect
            key={i}
            x={i * bw + 4}
            y={y(v)}
            width={bw - 8}
            height={H - y(v)}
            rx="4"
            className={i < actual.length ? 'f-1' : ''}
            style={i < actual.length ? undefined : { fill: 'url(#fhatch)' }}
          />
        ))}
        <line className="divider" x1={actual.length * bw} x2={actual.length * bw} y1="0" y2={H} />
      </svg>
      <figcaption>
        <span>
          <i className="sw c-1" /> {t.actual}
        </span>
        <span>
          <i className="sw hatch-sw" /> {t.predicted}
        </span>
        <span className="muted">{t.forecastCaption}</span>
      </figcaption>
    </figure>
  )
}
