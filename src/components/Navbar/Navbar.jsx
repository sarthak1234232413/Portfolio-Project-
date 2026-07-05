import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import { motion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import useActiveSection from '../../hooks/useActiveSection'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="navbar-inner">
        <Link to="hero" smooth duration={600} className="navbar-logo" data-cursor-hover>
          <span className="logo-bracket">{'{'}</span>SC<span className="logo-bracket">{'}'}</span>
        </Link>

        <nav className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth
              duration={600}
              offset={-80}
              spy
              className={`navbar-link ${active === item.id ? 'active' : ''}`}
              data-cursor-hover
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="contact" smooth duration={600} offset={-80} className="btn btn-primary navbar-cta" data-cursor-hover>
          Let's Talk
        </Link>

        <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>

      {open && (
        <motion.nav
          className="navbar-mobile"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth
              duration={600}
              offset={-60}
              onClick={() => setOpen(false)}
              className="navbar-mobile-link"
            >
              {item.label}
            </Link>
          ))}
        </motion.nav>
      )}
    </motion.header>
  )
}
