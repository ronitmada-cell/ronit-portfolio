import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

const DataVisualization = lazy(() => import('./components/DataVisualization.jsx'))
const sectionIds = ['home', 'about', 'skills', 'projects', 'data-in-action', 'education', 'contact']

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting)
        if (visibleSections.length > 0) {
          const currentSection = visibleSections.reduce((closest, entry) =>
            entry.intersectionRatio > closest.intersectionRatio ? entry : closest,
          )
          setActiveSection(currentSection.target.id === 'data-in-action' ? 'projects' : currentSection.target.id)
        }
      },
      { rootMargin: '-24% 0px -58% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )

    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <section className="section" id="data-in-action">
          <Suspense fallback={<div className="site-container">Loading sample dashboard…</div>}>
            <DataVisualization />
          </Suspense>
        </section>
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
