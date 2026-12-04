import { Briefcase, Globe2, MapPin, Sprout, Users } from 'lucide-react'
import { useLang, Rich } from '../i18n'
import { Reveal, SectionHeader } from './ui'
import { AgriHub, RouteCard } from './Illustrations'

export default function Experience() {
  const { t } = useLang()
  const x = t.experience
  const it = t.internship
  return (
    <section id="experience" className="section section-tint">
      <div className="container">
        <SectionHeader eyebrow={x.eyebrow} title={<Rich parts={x.title} />} intro={x.intro} />

        <Reveal className="intern card">
          <div className="intern-head">
            <div>
              <p className="eyebrow">
                <Globe2 size={14} aria-hidden="true" /> {it.eyebrow}
              </p>
              <h3 className="intern-company">{it.company}</h3>
              <p className="intern-role">{it.role}</p>
            </div>
            <div className="intern-meta">
              <span className="pill">
                <MapPin size={14} aria-hidden="true" /> {it.location}
              </span>
              <span className="pill">{it.period}</span>
            </div>
          </div>
          <div className="intern-intro">
            <p className="intern-desc">{it.description}</p>
            <RouteCard t={t} />
          </div>

          <div className="intern-hub">
            <h4>{t.agri.title}</h4>
            <AgriHub t={t} />
          </div>

          <div className="intern-cols">
            <div>
              <h4>
                <Sprout size={16} aria-hidden="true" /> {t.ui.areas}
              </h4>
              <ul className="chip-list">
                {it.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <div className="culture">
              <h4>
                <Globe2 size={16} aria-hidden="true" /> {t.ui.lifeAbroad}
              </h4>
              <p>{it.culture}</p>
            </div>
          </div>
        </Reveal>

        <div className="work-grid">
          {t.work.map((w, i) => (
            <Reveal key={w.role} className="card work-card" delay={i * 80}>
              <span className={`icon-bubble hue-${i + 2}`}>
                <Briefcase size={18} />
              </span>
              <h3>{w.role}</h3>
              <p className="muted small">{w.context}</p>
              <ul className="dot-list">
                {w.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal className="card work-card takeaway on-dark" delay={160}>
            <span className="icon-bubble hue-0">
              <Users size={18} />
            </span>
            <h3>{t.ui.whatItGave}</h3>
            <p>{t.workTakeaway}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
