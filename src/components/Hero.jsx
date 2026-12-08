import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import SocialIcon from './SocialIcon.jsx'

const resumeAvailable = import.meta.env.VITE_RESUME_AVAILABLE

const badges = [
  { className: 'badge-python', glyph: 'Py', label: 'Python' },
  { className: 'badge-sql', glyph: 'SQL', label: 'SQL' },
  { className: 'badge-excel', glyph: 'X', label: 'Excel' },
  { className: 'badge-powerbi', glyph: 'BI', label: 'Power BI' },
]

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="site-container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <span className="eyebrow"><span className="eyebrow-dot" /> Aspiring Data Analyst</span>
          <h1 className="hero-title">
            Turning Raw Data Into <em>Meaningful Insights.</em>
          </h1>
          <p className="hero-copy">
            Hi, I&apos;m Ronit Mada, an aspiring Data Analyst passionate about transforming complex
            datasets into meaningful business insights.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore projects <ArrowRight size={15} aria-hidden="true" />
            </a>
            {resumeAvailable ? (
              <a className="button-secondary" href="/Ronit_Mada_CV.pdf" download="Ronit_Mada_CV.pdf">
                Download Resume <Download size={15} aria-hidden="true" />
              </a>
            ) : (
              <button className="button-secondary resume-unavailable" type="button" disabled>
                Resume PDF coming soon <Download size={15} aria-hidden="true" />
              </button>
            )}
            <span className="hero-socials" aria-label="Social profiles">
              <a className="social-icon-link" href="https://www.linkedin.com/in/ronit-mada-a3a8a73a6" target="_blank" rel="noreferrer" aria-label="Ronit Mada on LinkedIn">
                <SocialIcon network="linkedin" size={16} />
              </a>
              <a className="social-icon-link" href="https://github.com/ronitmada-cell" target="_blank" rel="noreferrer" aria-label="Ronit Mada on GitHub">
                <SocialIcon network="github" size={16} />
              </a>
            </span>
          </div>
          <div className="hero-location"><MapPin size={14} aria-hidden="true" /> Surat, Gujarat, India</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="hero-art" role="img" aria-label="Illustrated profile photo placeholder">
            <span className="art-caption">A little about me</span>
            <div className="art-spark" aria-hidden="true"><div className="spark-line" /></div>
            <div className="portrait-silhouette" aria-hidden="true">
              <div className="portrait-body" />
              <div className="portrait-head" />
              <div className="portrait-hair" />
            </div>
          </div>
          {badges.map((badge) => (
            <div className={`floating-badge ${badge.className}`} key={badge.label}>
              <span className="tech-glyph">{badge.glyph}</span>{badge.label}
            </div>
          ))}
        </motion.div>
        <a className="hero-scroll" href="#about" aria-label="Scroll to About Me">
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Hero
