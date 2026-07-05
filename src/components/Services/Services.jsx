import { motion } from 'framer-motion'
import { FaGlobe, FaLaptopCode, FaMobileAlt, FaPaintBrush, FaReact } from 'react-icons/fa'
import { services } from '../../data/content'
import './Services.css'

const icons = [FaGlobe, FaLaptopCode, FaMobileAlt, FaPaintBrush, FaReact]

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="section-inner">
        <span className="eyebrow">Services</span>
        <h2 className="section-title">
          What I can <span className="gradient-text">help you build.</span>
        </h2>
        <p className="section-subtitle">
          From idea to a polished, working interface — here's where I can add the most value.
        </p>

        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={s.title}
                className="glass-card service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-icon-wrap">
                  <Icon className="service-icon" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
