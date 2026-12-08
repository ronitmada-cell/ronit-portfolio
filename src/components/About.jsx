import { motion } from 'framer-motion'
import { ChartNoAxesCombined, Sparkles } from 'lucide-react'

function About() {
  return (
    <section className="section section-white" id="about">
      <motion.div
        className="site-container about-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="section-kicker"><Sparkles size={13} aria-hidden="true" /> A little about me</span>
          <h2 className="section-heading">Curious by nature.<br />Analytical by design.</h2>
          <p className="about-copy">
            I&apos;m a Bachelor of Computer Applications (BCA) student and aspiring Data Analyst
            with hands-on practice in Python-based data analysis, data cleaning, exploratory data
            analysis, Excel, SQL fundamentals, and Power BI dashboards.
          </p>
          <p className="about-copy">
            I enjoy transforming raw data into meaningful insights and building interactive
            dashboards that make information easier to understand.
          </p>
        </div>
        <div className="about-callout">
          <span className="callout-mark"><ChartNoAxesCombined size={21} aria-hidden="true" /></span>
          <p className="callout-quote">“Behind every meaningful insight is a good question.”</p>
          <span className="callout-note">My approach to every dataset I explore.</span>
        </div>
      </motion.div>
    </section>
  )
}

export default About
