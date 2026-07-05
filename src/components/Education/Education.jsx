import { motion } from 'framer-motion'
import { FaGraduationCap, FaCertificate } from 'react-icons/fa'
import { education, certifications } from '../../data/content'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="section-inner">
        <span className="eyebrow">Education</span>
        <h2 className="section-title">
          Building a strong <span className="gradient-text">foundation.</span>
        </h2>

        <div className="education-grid">
          <div className="education-timeline">
            {education.map((e, i) => (
              <motion.div
                key={e.title}
                className="glass-card education-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <FaGraduationCap className="education-icon" />
                <span className="education-year">{e.year}</span>
                <h4>{e.title}</h4>
                <span className="education-place">{e.place}</span>
                <p>{e.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="glass-card certifications-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h4><FaCertificate /> Certifications & Courses</h4>
            <ul>
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
