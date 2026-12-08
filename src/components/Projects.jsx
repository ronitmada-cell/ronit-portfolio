import { motion } from 'framer-motion'
import { BarChart3, Database, Layers3, LineChart } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'

const projects = [
  {
    title: 'Sales Performance Dashboard',
    description: 'Created a sales-focused dashboard using KPI cards, charts, filters, and interactive visuals.',
    tags: ['Power BI'],
    icon: BarChart3,
    bars: [37, 55, 43, 74, 59, 86, 68],
  },
  {
    title: 'Data Cleaning & Exploratory Analysis',
    description: 'Worked with missing values, duplicates, outliers, data transformations, and dataset summaries.',
    tags: ['Python', 'Pandas', 'NumPy'],
    icon: Database,
    bars: [51, 36, 68, 51, 79, 58, 68],
  },
  {
    title: 'Titanic Dataset Analysis',
    description: 'Explored passenger data and analyzed survival patterns through data analysis and visualization.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    icon: LineChart,
    bars: [37, 69, 50, 82, 58, 74, 88],
  },
  {
    title: 'Play Tennis Prediction API',
    description: 'Built a machine-learning prediction API using a trained model and categorical mappings.',
    tags: ['Python', 'FastAPI', 'Machine Learning'],
    icon: Layers3,
    bars: [49, 70, 56, 80, 63, 87, 72],
    repositoryUrl: 'https://github.com/ronitmada-cell/Play_Tennis_API',
  },
]

function Projects() {
  return (
    <section className="section section-white" id="projects">
      <div className="site-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker"><SocialIcon network="github" size={13} /> Selected work</span>
          <h2 className="section-heading">Projects with a purpose</h2>
          <p className="section-description">A few data projects that reflect what I&apos;ve been learning and building.</p>
        </motion.div>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 17 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: index % 2 * 0.08 }}
              >
                <div className="project-cover" aria-hidden="true">
                  <span className="project-index">PROJECT 0{index + 1}</span>
                  <Icon className="project-surface-icon" size={31} />
                  <div className="project-visual">
                    {project.bars.map((height, barIndex) => (
                      <span className="mini-bar" style={{ '--bar-height': `${height}%` }} key={barIndex} />
                    ))}
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-topline">
                    <h3 className="project-title">{project.title}</h3>
                    {project.repositoryUrl && (
                      <a
                        className="project-github-link"
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <SocialIcon network="github" size={14} /> View on GitHub
                      </a>
                    )}
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
