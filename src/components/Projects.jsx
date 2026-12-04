import { useState } from 'react'
import { Check, Gamepad2, Star, LineChart, CalendarDays, Database, Smartphone, Sparkles, ExternalLink } from 'lucide-react'
import { academicCategories, categoryOrder } from '../data/content'
import { useLang, Rich } from '../i18n'
import { Reveal, SectionHeader, Tag, GithubIcon } from './ui'
import { ProjectArt } from './Illustrations'
import { AbcMatrix, ForecastArt, Pipeline, ProjectMix, catSlot } from './Charts'

const icons = { chart: LineChart, calendar: CalendarDays, database: Database, phone: Smartphone, sparkles: Sparkles }

function ProjectLinks({ links }) {
  const { t } = useLang()
  if (!links?.demo && !links?.code) return null
  return (
    <div className="project-links">
      {links.demo && (
        <a className="btn btn-primary btn-sm" href={links.demo} target="_blank" rel="noreferrer">
          {t.ui.liveDemo} <ExternalLink size={15} />
        </a>
      )}
      {links.code && (
        <a className="btn btn-ghost btn-sm" href={links.code} target="_blank" rel="noreferrer">
          <GithubIcon size={15} /> {t.ui.sourceCode}
        </a>
      )}
    </div>
  )
}

function FeaturedProject({ project }) {
  const { t } = useLang()
  return (
    <Reveal className="featured card on-dark">
      <span className="deco deco-c" aria-hidden="true" />
      <div className="featured-head">
        <div>
          <div className="featured-label">
            <Star size={14} aria-hidden="true" /> {project.label}
          </div>
          <h3 className="featured-title">{project.name}</h3>
          <p className="full-title">«{project.fullTitle}»</p>
        </div>
        <ForecastArt t={t} />
      </div>

      <Pipeline t={t} />

      <div className="featured-grid">
        <div className="featured-copy">
          <p className="featured-tagline">{project.tagline}</p>
          <p className="muted">{project.description}</p>
          <h4 className="mini-head">{t.ui.technologies}</h4>
          <div className="tags">
            {project.tech.map((x) => (
              <Tag key={x}>{x}</Tag>
            ))}
          </div>
          <h4 className="mini-head">{t.ui.keyFeatures}</h4>
          <ul className="feature-grid">
            {project.features.map((f, i) => (
              <li key={f}>
                <span className="f-num">{String(i + 1).padStart(2, '0')}</span>
                {f}
              </li>
            ))}
          </ul>
          <ProjectLinks links={project.links} />
        </div>
        <AbcMatrix t={t} />
      </div>
    </Reveal>
  )
}

function ProjectCard({ project, index }) {
  const { t } = useLang()
  const Icon = icons[project.icon] || Sparkles
  return (
    <Reveal as="article" className={`project-card card accent-${index}`} delay={(index % 2) * 90}>
      <div className={`pc-art ${catSlot(project.category)}-bg`}>
        <ProjectArt id={project.id} />
      </div>
      <div className="pc-body">
        <div className="pc-head">
          <span className={`icon-bubble hue-${index}`}>
            <Icon size={20} />
          </span>
          <p className="eyebrow">{project.label}</p>
          <span className={`cat-chip ${catSlot(project.category)}`}>{t.categories[project.category]}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="pc-tagline">{project.tagline}</p>
        <p className="muted small">{project.description}</p>

        <ul className="feature-list">
          {project.features.map((f) => (
            <li key={f}>
              <Check size={15} aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>

        <div className="tags pc-tags">
          {project.tech.map((x) => (
            <Tag key={x}>{x}</Tag>
          ))}
        </div>
        <ProjectLinks links={project.links} />
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const { t } = useLang()
  const [filter, setFilter] = useState('all')
  const s = t.projectsSection
  const cats = categoryOrder.filter((c) => t.projects.some((p) => p.category === c))
  const shown = t.projects.filter((p) => filter === 'all' || p.category === filter)
  const featured = shown.find((p) => p.featured)
  const rest = shown.filter((p) => !p.featured)

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top">
          <SectionHeader eyebrow={s.eyebrow} title={<Rich parts={s.title} />} intro={s.intro} />
          <Reveal className="mix-wrap card">
            <ProjectMix t={t} active={filter} onSelect={setFilter} />
          </Reveal>
        </div>

        <div className="filters" role="group" aria-label={t.filterLabel}>
          {['all', ...cats].map((c) => {
            const n = c === 'all' ? t.projects.length : t.projects.filter((p) => p.category === c).length
            return (
              <button key={c} type="button" className={`filter ${filter === c ? 'on' : ''}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c !== 'all' && <i className={`sw ${catSlot(c)}`} aria-hidden="true" />}
                {c === 'all' ? t.filterAll : t.categories[c]}
                <b>{n}</b>
              </button>
            )
          })}
        </div>

        {featured && <FeaturedProject project={featured} />}

        {rest.length > 0 && (
          <div className="projects-grid">
            {rest.map((p) => (
              <ProjectCard key={p.id} project={p} index={t.projects.indexOf(p) - 1} />
            ))}
          </div>
        )}

        <Reveal className="more-projects card">
          <div className="info-head">
            <span className="icon-bubble hue-4">
              <Gamepad2 size={18} />
            </span>
            <h3>{t.ui.moreProjects}</h3>
          </div>
          <ul className="chip-list">
            {t.academicProjects.map((p, i) => (
              <li key={p}>
                <i className={`sw ${catSlot(academicCategories[i])}`} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
