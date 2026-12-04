import { useEffect, useMemo, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LANGS } from '../data/content'
import { useLang } from '../i18n'
import { scrollToId, useActiveSection } from '../hooks/useReveal'

export function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t.ui.langLabel}>
      {LANGS.map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const ids = useMemo(() => t.nav.map((l) => l.id), [t])
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`nav on-dark ${scrolled ? 'nav-scrolled' : ''}`}>
      <nav className="nav-inner container" aria-label="Main">
        <a href="#top" className="nav-logo" onClick={(e) => go(e, 'top')}>
          <span className="logo-mark">EB</span>
          <span className="logo-text">{t.profile.firstName}</span>
        </a>

        <ul className="nav-links">
          {t.nav.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                className={active === l.id ? 'active' : ''}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <LangSwitch className="nav-lang" />

        <a href="#contact" className="btn btn-primary btn-sm nav-cta" onClick={(e) => go(e, 'contact')}>
          {t.ui.hire}
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} hidden={!open}>
        <ul>
          {t.nav.map((l, i) => (
            <li key={l.id} style={{ transitionDelay: `${60 + i * 40}ms` }}>
              <a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
                <span className="mm-num">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
