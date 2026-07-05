import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa'
import { HiOutlineDownload } from 'react-icons/hi'
import profileImg from '../../assets/images/profile.jpg'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="aurora-bg">
        <motion.div
          className="aurora-blob"
          style={{ width: 520, height: 520, background: '#915EFF', top: '-10%', left: '-10%' }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="aurora-blob"
          style={{ width: 480, height: 480, background: '#00F5FF', top: '20%', right: '-12%' }}
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="aurora-blob"
          style={{ width: 420, height: 420, background: '#6C63FF', bottom: '-15%', left: '30%' }}
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="hero-grid" />

      <div className="section-inner hero-inner">
        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="hero-photo-glow" />
          <div className="hero-photo-ring">
            <img src={profileImg} alt="Sarthak Chavan" className="hero-photo" />
          </div>
        </motion.div>

        <motion.p
          className="eyebrow hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Frontend Developer · React Developer · UI/UX Enthusiast
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Hi, I'm <span className="gradient-text">Sarthak Chavan</span>
        </motion.h1>

        <motion.div
          className="hero-type"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <TypeAnimation
            sequence={[
              'I build modern web experiences.',
              2000,
              'I craft clean, reusable React components.',
              2000,
              'I design premium, futuristic interfaces.',
              2000,
              'I love solving real-world problems.',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Building modern web experiences with creativity, performance, and clean code.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <Link to="projects" smooth duration={600} offset={-70} className="btn btn-primary" data-cursor-hover>
            View Projects
          </Link>
          <Link to="contact" smooth duration={600} offset={-70} className="btn btn-outline" data-cursor-hover>
            Contact Me
          </Link>
          <a href="/resume.pdf" download className="btn btn-outline" data-cursor-hover>
            <HiOutlineDownload /> Resume
          </a>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <a href="https://github.com/sarthak1234232413" target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor-hover>
            <FaGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor-hover>
            <FaLinkedin />
          </a>
          <a href="mailto:sarthak@example.com" aria-label="Email" data-cursor-hover>
            <FaEnvelope />
          </a>
        </motion.div>
      </div>

      <Link to="about" smooth duration={600} offset={-70} className="hero-scroll-indicator" data-cursor-hover>
        <FaArrowDown />
      </Link>
    </section>
  )
}
