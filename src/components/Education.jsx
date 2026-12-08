import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

function Education() {
  return (
    <section className="section section-white" id="education">
      <motion.div
        className="site-container"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-header">
          <span className="section-kicker">Learning &amp; growing</span>
          <h2 className="section-heading">Education</h2>
        </div>
        <article className="education-card">
          <span className="education-mark"><GraduationCap size={27} aria-hidden="true" /></span>
          <div>
            <h3 className="education-degree">Bachelor of Computer Applications (BCA)</h3>
            <p className="education-school">Ambaba Commerce College &amp; Maniba Institute of Business Management.</p>
          </div>
          <span className="education-badge">Undergraduate</span>
        </article>
      </motion.div>
    </section>
  )
}

export default Education
