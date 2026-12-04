import { useState } from 'react'
import { ArrowUp, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { shared } from '../data/content'
import { useLang } from '../i18n'
import { scrollToId } from '../hooks/useReveal'
import { CvButton } from './Hero'
import { GithubIcon, LinkedinIcon, Reveal } from './ui'

const initial = { name: '', email: '', message: '' }

export function Contact() {
  const { t } = useLang()
  const f = t.ui.form
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = f.errName
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = f.errEmail
    if (form.message.trim().length < 10) err.message = f.errMessage
    return err
  }

  // No backend needed: opens the visitor's email app with the message pre-filled.
  // To collect messages without email, swap this for Formspree, EmailJS or similar.
  const submit = (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) return
    const subject = `${f.subject} ${form.name}`
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`
    window.location.href = `mailto:${shared.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(initial)
  }

  return (
    <section id="contact" className="section contact on-dark">
      <span className="deco deco-d" aria-hidden="true" />
      <span className="deco deco-e" aria-hidden="true" />
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="contact-title">{t.contact.cta}</h2>
          <p className="section-intro">{t.contact.intro}</p>

          <ul className="contact-list">
            <li>
              <a href={`mailto:${shared.email}`}>
                <span className="icon-bubble hue-0">
                  <Mail size={18} />
                </span>
                <span>
                  <small>Email</small>
                  {shared.email}
                </span>
              </a>
            </li>
            <li>
              <a href={shared.linkedin} target="_blank" rel="noreferrer">
                <span className="icon-bubble hue-1">
                  <LinkedinIcon size={17} />
                </span>
                <span>
                  <small>LinkedIn</small>
                  {t.profile.name}
                </span>
              </a>
            </li>
            {shared.github && (
              <li>
                <a href={shared.github} target="_blank" rel="noreferrer">
                  <span className="icon-bubble hue-3">
                    <GithubIcon size={17} />
                  </span>
                  <span>
                    <small>GitHub</small>
                    {t.ui.viewCode}
                  </span>
                </a>
              </li>
            )}
            <li className="static">
              <span className="icon-bubble hue-2">
                <MapPin size={18} />
              </span>
              <span>
                <small>{t.ui.location}</small>
                {t.profile.location}
              </span>
            </li>
          </ul>
          <CvButton className="btn btn-ghost" />
        </Reveal>

        <Reveal className="card form-card" delay={100}>
          {sent ? (
            <div className="sent" role="status">
              <CheckCircle2 size={40} aria-hidden="true" />
              <h3>{f.sentTitle}</h3>
              <p className="muted">
                {f.sentText} <a href={`mailto:${shared.email}`}>{shared.email}</a>.
              </p>
              <button className="btn btn-ghost btn-sm" onClick={() => setSent(false)}>
                {f.again}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3 className="form-title">{f.title}</h3>
              <Field label={f.name} name="name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
              <Field label={f.email} name="email" type="email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
              <Field label={f.message} name="message" textarea value={form.message} onChange={update} error={errors.message} />
              <button type="submit" className="btn btn-primary btn-block">
                {f.send} <Send size={17} aria-hidden="true" />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, name, textarea, error, ...rest }) {
  const id = `f-${name}`
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Comp
        id={id}
        name={name}
        rows={textarea ? 5 : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        {...rest}
      />
      {error && (
        <span id={`${id}-err`} className="field-error">
          {error}
        </span>
      )}
    </div>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer on-dark">
      <div className="container footer-inner">
        <p>
          © {YEAR} {t.profile.name} · {t.ui.footer}
        </p>
        <div className="footer-links">
          {shared.github && (
            <a href={shared.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
          )}
          <a href={shared.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
          <a href={`mailto:${shared.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
          <button className="to-top" onClick={() => scrollToId('top')} aria-label={t.ui.toTop}>
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
