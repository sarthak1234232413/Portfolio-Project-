import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { FaCode, FaBrain, FaBolt, FaPuzzlePiece } from 'react-icons/fa'
import { stats, timeline } from '../../data/content'
import './About.css'

const cards = [
  { icon: FaCode, title: 'React Developer', text: 'Passionate about building modern, component-driven interfaces.' },
  { icon: FaBrain, title: 'AI Curious', text: 'Exploring how AI can enhance everyday web experiences.' },
  { icon: FaBolt, title: 'Fast Learner', text: 'Quick to pick up new tools, frameworks, and workflows.' },
  { icon: FaPuzzlePiece, title: 'Problem Solver', text: 'Loves untangling real-world problems with clean code.' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-inner">
        <span className="eyebrow">About Me</span>
        <h2 className="section-title">
          A 3rd year student <span className="gradient-text">building for the real world.</span>
        </h2>
        <p className="section-subtitle">
          I'm Sarthak Chavan, a 3rd year Diploma student and a passionate React developer who loves
          creating modern UI. I'm deeply interested in frontend development and AI, and I enjoy
          solving real-world problems through clean, thoughtful code.
        </p>

        <div className="about-cards">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              className="glass-card about-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <c.icon className="about-card-icon" />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="about-stats">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="stat-value">
                <CountUp end={s.value} duration={2} enableScrollSpy scrollSpyOnce />
                {s.suffix}
              </div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="about-timeline">
          {timeline.map((t, i) => (
            <motion.div
              key={t.title}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="timeline-marker">
                <span className="timeline-year">{t.year}</span>
              </div>
              <div className="timeline-content">
                <h4>{t.title}</h4>
                <p>{t.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
