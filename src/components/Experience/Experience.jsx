import { motion } from 'framer-motion'
import { roadmap } from '../../data/content'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section-inner">
        <span className="eyebrow">Experience</span>
        <h2 className="section-title">
          My journey <span className="gradient-text">so far.</span>
        </h2>
        <p className="section-subtitle">
          As a student, my experience is a roadmap of learning, building, and growing —
          one project at a time.
        </p>

        <div className="roadmap">
          <div className="roadmap-line" />
          {roadmap.map((r, i) => (
            <motion.div
              key={r.title}
              className={`roadmap-item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="glass-card roadmap-card">
                <span className="roadmap-index">{String(i + 1).padStart(2, '0')}</span>
                <h4>{r.title}</h4>
                <p>{r.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
