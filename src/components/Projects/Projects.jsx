import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { projects } from '../../data/projects'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-inner">
        <span className="eyebrow">Projects</span>
        <h2 className="section-title">
          Things I've <span className="gradient-text">built and shipped.</span>
        </h2>
        <p className="section-subtitle">
          A selection of projects where I turned ideas into working, responsive products.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              className="glass-card project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -10 }}
            >
              <div
                className="project-thumb"
                style={{ background: `linear-gradient(135deg, ${p.accent}33, transparent 70%)` }}
              >
                <span className="project-thumb-glyph" style={{ color: p.accent }}>
                  {p.title.charAt(0)}
                </span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary project-btn" data-cursor-hover>
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-outline project-btn" data-cursor-hover>
                      <FaGithub /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
