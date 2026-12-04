import { createContext, useContext, useEffect, useState } from 'react'
import { content, DEFAULT_LANG, LANGS } from './data/content'

const LangContext = createContext(null)
const KEY = 'portfolio-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', t.meta.description)
  }, [lang, t])

  const setLang = (l) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* storage unavailable */
    }
  }

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LangContext)
}

/** Renders ['text', { em: 'word' }, ...] with italic accents. */
export function Rich({ parts }) {
  if (typeof parts === 'string') return parts
  return parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <em key={i}>{p.em}</em>))
}
