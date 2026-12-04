import { GraduationCap, Languages, Target, Quote } from 'lucide-react'
import { useLang, Rich } from '../i18n'
import { Reveal, SectionHeader } from './ui'
import { LanguageScale } from './Charts'

export default function About() {
  const { t } = useLang()
  const a = t.about
  const e = t.education
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader eyebrow={a.eyebrow} title={<Rich parts={a.title} />} />

        <div className="about-grid">
          <Reveal className="about-main">
            <p className="about-big">
              <Rich parts={a.lead} />
            </p>
            {a.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}

            <figure className="philosophy on-dark">
              <span className="ph-shape" aria-hidden="true" />
              <Quote size={22} aria-hidden="true" />
              <blockquote>{t.profile.philosophy}</blockquote>
              <figcaption>{t.ui.approach}</figcaption>
            </figure>
          </Reveal>

          <div className="about-side">
            <Reveal className="card info-card" delay={80}>
              <div className="info-head">
                <span className="icon-bubble hue-1">
                  <GraduationCap size={18} />
                </span>
                <h3>{t.ui.education}</h3>
              </div>
              <p className="info-strong">{e.university}</p>
              <p className="muted">
                {e.degree} · {e.status} · {t.ui.group} {e.group}
              </p>
            </Reveal>

            <Reveal className="card info-card" delay={140}>
              <div className="info-head">
                <span className="icon-bubble hue-0">
                  <Target size={18} />
                </span>
                <h3>{t.ui.interests}</h3>
              </div>
              <ul className="chip-list">
                {t.interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="card info-card" delay={200}>
              <div className="info-head">
                <span className="icon-bubble hue-2">
                  <Languages size={18} />
                </span>
                <h3>{t.ui.languages}</h3>
              </div>
              <LanguageScale t={t} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
