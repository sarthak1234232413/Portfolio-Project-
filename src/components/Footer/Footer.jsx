import { Link } from 'react-scroll'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner footer-inner">
        <div className="footer-top">
          <Link to="hero" smooth duration={600} className="footer-logo" data-cursor-hover>
            <span className="logo-bracket">{'{'}</span>SC<span className="logo-bracket">{'}'}</span>
          </Link>

          <nav className="footer-nav">
            <Link to="about" smooth duration={600} offset={-80}>About</Link>
            <Link to="skills" smooth duration={600} offset={-80}>Skills</Link>
            <Link to="projects" smooth duration={600} offset={-80}>Projects</Link>
            <Link to="contact" smooth duration={600} offset={-80}>Contact</Link>
          </nav>

          <div className="footer-socials">
            <a href="https://github.com/sarthak1234232413" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="mailto:sarthak@example.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sarthak Chavan. All rights reserved.</p>
          <Link to="hero" smooth duration={600} className="footer-top-btn" aria-label="Back to top" data-cursor-hover>
            <FaArrowUp />
          </Link>
        </div>
      </div>
    </footer>
  )
}
