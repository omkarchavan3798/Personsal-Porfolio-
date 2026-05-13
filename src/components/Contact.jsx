import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiExternalLink } from 'react-icons/fi'
import './Contact.css'

export default function Contact({ isDarkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title animate-fade-in">Get In Touch</h2>

        <div className="contact-content">
          <div className="contact-info animate-slide-in-left">
            <p className="contact-intro">
              Have a project in mind or want to collaborate? I'd love to hear from you! Feel free to reach out.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FiMail size={24} />
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <a href="mailto:omkarchavan3798@gmail.com">omkarchavan3798@gmail.com</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FiPhone size={24} />
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <a href="tel:+919767112823">+91 9767112823</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FiMapPin size={24} />
                </div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>Available for remote work worldwide</p>
                </div>
              </div>
            </div>

            <div className="contact-social">
              <h4 className="social-title">Connect With Me</h4>
              <div className="contact-social-links">
                <a 
                  href="https://linkedin.com/in/omkarchavan3798"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  title="LinkedIn"
                >
                  <FiLinkedin size={20} />
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/omkarchavan3798"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  title="GitHub"
                >
                  <FiGithub size={20} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form animate-slide-in-right" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project subject"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary form-submit"
              disabled={submitted}
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </button>

            {submitted && (
              <div className="success-message">
                Thank you for your message! I'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
