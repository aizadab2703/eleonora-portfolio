import { ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react'
import { HeroArt } from './Illustrations'
import { Counter } from './Charts'
import { shared } from '../data/content'
import { useLang } from '../i18n'
import { scrollToId } from '../hooks/useReveal'
import { GithubIcon, LinkedinIcon } from './ui'

export function CvButton({ className = 'btn btn-ghost' }) {
  const { t, lang } = useLang()
  const cv = shared.cvUrl?.[lang]
  if (cv) {
    return (
      <a className={className} href={cv} download>
        <FileText size={18} aria-hidden="true" /> {t.ui.downloadCv}
      </a>
    )
  }
  return (
    <a className={className} href={`mailto:${shared.email}?subject=${encodeURIComponent(t.ui.cvSubject)}`}>
      <FileText size={18} aria-hidden="true" /> {t.ui.requestCv}
    </a>
  )
}

export default function Hero() {
  const { t } = useLang()
  const p = t.profile
  const jump = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <section id="top" className="hero on-dark">

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <Sparkles size={14} aria-hidden="true" /> {p.title}
          </p>
          <h1 className="hero-title">
            <span className="line">{p.firstName}</span>
            <span className="line italic">{p.lastName}</span>
          </h1>
          <p className="hero-lead">{p.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary" onClick={jump('projects')}>
              {t.ui.viewProjects} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost" onClick={jump('contact')}>
              {t.ui.contactMe}
            </a>
            <CvButton className="btn btn-link" />
          </div>

          <div className="hero-meta">
            <span>
              <MapPin size={15} aria-hidden="true" /> {p.location}
            </span>
            <span className="meta-sep" aria-hidden="true" />
            {shared.github && (
              <a href={shared.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={17} />
              </a>
            )}
            <a href={shared.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={17} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroArt t={t} />
          <span className="hero-status">
            <span className="dot-live" aria-hidden="true" /> {t.ui.status}
          </span>
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {t.stats.map((st, i) => (
            <li key={st.label} className={`stat c-${i + 1}`}>
              <Counter value={st.value} />
              <strong>{st.label}</strong>
              <small>{st.sub}</small>
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <ul className="marquee" aria-label={t.ui.openTo}>
          {p.openTo.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
