import { CodeXml, Layers, Database, Wrench, Brain } from 'lucide-react'
import { useLang, Rich } from '../i18n'
import { Reveal, SectionHeader } from './ui'
import { SkillMatrix } from './Charts'

const icons = { code: CodeXml, layers: Layers, database: Database, wrench: Wrench, brain: Brain }

export default function Skills() {
  const { t } = useLang()
  const s = t.skills
  return (
    <section id="skills" className="section section-dark on-dark">
      <span className="deco deco-a" aria-hidden="true" />
      <span className="deco deco-b" aria-hidden="true" />
      <div className="container">
        <SectionHeader eyebrow={s.eyebrow} title={<Rich parts={s.title} />} intro={s.intro} />

        <div className="skills-grid">
          {s.groups.map((g, i) => {
            const Icon = icons[g.icon] || CodeXml
            return (
              <Reveal key={g.icon} className={`card skill-card skill-${i}`} delay={i * 70}>
                <span className={`icon-bubble lg hue-${i}`}>
                  <Icon size={22} />
                </span>
                <h3>{g.title}</h3>
                <p className="muted small">{g.note}</p>
                <ul className="skill-items">
                  {g.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <SkillMatrix t={t} />
        </Reveal>
      </div>
    </section>
  )
}
