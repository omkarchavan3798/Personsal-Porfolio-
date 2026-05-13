import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Hero.css'

export default function Hero({ isDarkMode }) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-slide-in-left">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Omkar Chavan</span>
            </h1>
            <p className="hero-subtitle">
              Frontend Developer | React.js Specialist 
            </p>
            <p className="hero-description">
              With 4+ years of experience building scalable, responsive web applications using React.js and modern JavaScript.
            </p>
            
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">
                <FiGithub size={24} />
              </a>
              <a href="https://www.linkedin.com/in/omkarchavan3798" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
                <FiLinkedin size={24} />
              </a>
              <a href="mailto:omkarchavan3798@gmail.com" className="social-icon" title="Email">
                <FiMail size={24} />
              </a>
            </div>
          </div>

          <div className="hero-image animate-slide-in-right">
            <img 
              src="images\MyImage.jpeg" 
              alt="Omkar Chavan" 
              className="avatar-image animate-float"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextElementSibling.style.display = 'flex'
              }}
            />
            <div className="avatar-circle animate-float" id="fallback-avatar" style={{display: 'none'}}>
              <div className="avatar-placeholder">OC</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
