import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  ['HOME', 'home'],
  ['ABOUT', 'about'],
  ['SKILLS', 'skills'],
  ['PROJECTS', 'projects'],
  ['EDUCATION', 'education'],
]

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Ronit Mada — home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">RM</span>
          <span>ronit mada<span style={{ color: '#78947e' }}>.</span></span>
        </a>
        <div className={`nav-links${menuOpen ? ' open' : ''}`} id="mobile-navigation">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              className={`nav-link${activeSection === id ? ' active' : ''}`}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-link" href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </div>
        <a className="nav-contact nav-contact-desktop" href="#contact">
          Get in touch <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
