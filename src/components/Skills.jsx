import { motion } from 'framer-motion'
import { BarChart3, Braces, Database, FileSpreadsheet } from 'lucide-react'

const skills = [
  {
    title: 'Python & Analysis',
    description: 'Exploring and preparing datasets with a practical, analytical mindset.',
    icon: Braces,
    tags: ['Pandas', 'NumPy', 'Data cleaning', 'EDA', 'Preprocessing'],
  },
  {
    title: 'Data Visualization',
    description: 'Turning analysis into visual stories and easy-to-read dashboards.',
    icon: BarChart3,
    tags: ['Power BI', 'DAX basics', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Database & SQL',
    description: 'Finding, organizing, and summarizing data with SQL fundamentals.',
    icon: Database,
    tags: ['SQL fundamentals', 'Filtering', 'Sorting', 'Aggregation'],
  },
  {
    title: 'Microsoft Excel',
    description: 'Working through everyday analysis and reporting tasks in Excel.',
    icon: FileSpreadsheet,
    tags: ['XLOOKUP', 'VLOOKUP', 'PivotTables', 'Charts', 'Formulas'],
  },
]

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="site-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">The toolkit</span>
          <h2 className="section-heading">Skills I&apos;m building with</h2>
          <p className="section-description">A practical toolkit for exploring data, finding patterns, and sharing what I learn.</p>
        </motion.div>
        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.article
                className="skill-card"
                key={skill.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <span className="skill-icon"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-description">{skill.description}</p>
                <div className="skill-tags">
                  {skill.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
