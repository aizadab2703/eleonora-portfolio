import { GraduationCap, MapPin } from 'lucide-react'
import { useLang, Rich } from '../i18n'
import { Reveal, SectionHeader } from './ui'

export function Education() {
  const { t } = useLang()
  const e = t.education
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader eyebrow={e.eyebrow} title={<Rich parts={e.title} />} />
        <Reveal className="edu card">
          <div className="edu-badge" aria-hidden="true">
            <GraduationCap size={34} />
          </div>
          <div className="edu-main">
            <p className="eyebrow">{e.status}</p>
            <h3 className="edu-uni">{e.university}</h3>
            <p className="edu-degree">{e.degree}</p>
            <div className="edu-meta">
              <span className="pill">
                {t.ui.group} {e.group}
              </span>
              <span className="pill">
                <MapPin size={14} aria-hidden="true" /> {e.location}
              </span>
            </div>
          </div>
          <ul className="edu-list">
            {e.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
