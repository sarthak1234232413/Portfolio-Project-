import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

// TODO: Replace with your own EmailJS credentials from https://www.emailjs.com
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('success')
        formRef.current.reset()
      })
      .catch(() => setStatus('error'))
  }

  return (
    <section id="contact" className="section contact">
      <div className="section-inner">
        <span className="eyebrow">Contact</span>
        <h2 className="section-title">
          Let's build something <span className="gradient-text">great together.</span>
        </h2>
        <p className="section-subtitle">
          Have a project in mind, an internship opportunity, or just want to say hi? My inbox is open.
        </p>

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-item">
              <FaEnvelope />
              <div>
                <span>Email</span>
                <a href="sarthakchavan989@gmail.com">sarthak@example.com</a>
              </div>
            </div>
            <div className="contact-info-item">
              <FaMapMarkerAlt />
              <div>
                <span>Location</span>
                <p>Maharashtra, India</p>
              </div>
            </div>
            <div className="contact-info-item">
              <FaGithub />
              <div>
                <span>GitHub</span>
                <a href="https://github.com/sarthak1234232413" target="_blank" rel="noreferrer">
                  github.com/sarthak1234232413
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <FaLinkedin />
              <div>
                <span>LinkedIn</span>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
              </div>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            className="glass-card contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="user_name" type="text" required placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="user_email" type="email" required placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" type="text" required placeholder="What's this about?" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required placeholder="Tell me about your project..." />
            </div>

            <button type="submit" className="btn btn-primary contact-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {status === 'success' && <p className="contact-status success">Message sent — I'll get back to you soon!</p>}
            {status === 'error' && (
              <p className="contact-status error">
                Couldn't send right now — add your EmailJS credentials in Contact.jsx, or email me directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
