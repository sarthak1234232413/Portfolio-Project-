import { motion } from 'framer-motion'
import { FaQuoteLeft } from 'react-icons/fa'
import { testimonials } from '../../data/content'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="section-inner">
        <span className="eyebrow">Testimonials</span>
        <h2 className="section-title">
          What people <span className="gradient-text">say.</span>
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="glass-card testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FaQuoteLeft className="testimonial-quote-icon" />
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.name.charAt(0)}</div>
                <div>
                  <h5>{t.name}</h5>
                  <span>{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
