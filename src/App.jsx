import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import { Education } from './components/Education'
import { Contact, Footer } from './components/Contact'
import { LangProvider, useLang } from './i18n'

function Page() {
  const { t } = useLang()
  return (
    <>
      <a href="#main" className="skip-link">
        {t.ui.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  )
}
