import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import './Footer.css'

export default function Footer({ isDarkMode }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">OC</h3>
            <p className="footer-text">
              Frontend Developer | React Specialist | Building beautiful web experiences
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Connect</h4>
            <div className="footer-socials">
              <a 
                href="https://github.com/omkarchavan3798"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                title="GitHub"
              >
                <FiGithub size={20} />
              </a>
              <a 
                href="https://linkedin.com/in/omkarchavan3798"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                title="LinkedIn"
              >
                <FiLinkedin size={20} />
              </a>
              <a 
                href="mailto:omkarchavan3798@gmail.com"
                className="footer-social"
                title="Email"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            Made with <FiHeart size={16} className="heart-icon" /> by Omkar Chavan © {currentYear}
          </p>
          <p className="footer-text-small">
            Designed & Built with React + Vite
          </p>
        </div>
      </div>
    </footer>
  )
}
