import './About.css'

export default function About({ isDarkMode }) {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title animate-fade-in">About Me</h2>
        
        <div className="about-content">
          <div className="about-text animate-slide-in-left">
            <p className="about-intro">
              I'm a passionate Frontend Developer with 4+ years of professional experience in building modern web applications using React.js, JavaScript, HTML, CSS, and TypeScript.
            </p>

            <h3 className="about-subtitle">My Journey</h3>
            <p className="about-paragraph">
              I started my career as a web developer and quickly fell in love with React.js. Over the years, I've worked on diverse projects, from small startups to established companies, always focusing on creating intuitive and performant user interfaces.
            </p>

            <h3 className="about-subtitle">What I Do</h3>
            <ul className="about-list">
              <li>Build responsive and visually appealing web applications</li>
              <li>Develop reusable React components and design systems</li>
              <li>Integrate REST APIs and manage application state</li>
              <li>Optimize performance and ensure cross-browser compatibility</li>
              <li>Collaborate with designers and backend developers</li>
              <li>Always learning and staying updated with latest technologies</li>
            </ul>

            <h3 className="about-subtitle">When I'm Not Coding</h3>
            <p className="about-paragraph">
              I enjoy exploring new technologies, contributing to open-source projects, and sharing knowledge with the community through articles and mentoring.
            </p>

            <div className="about-stats">
              <div className="stat">
                <h4>4+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>20+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h4>15+</h4>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>

          <div className="about-image animate-slide-in-right">
            <div className="about-box">
              <div className="about-card-highlight">
                <p className="card-text">Frontend Developer</p>
              </div>
              <div className="about-card-highlight secondary">
                <p className="card-text">React Specialist</p>
              </div>
              <div className="about-card-highlight">
                <p className="card-text">UI/UX Enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
