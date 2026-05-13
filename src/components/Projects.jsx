import { FiExternalLink, FiGithub } from 'react-icons/fi'
import './Projects.css'

export default function Projects({ isDarkMode }) {
  const projectsData = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce application with React, Redux state management, and responsive design.',
      tech: ['React.js', 'Redux', 'REST API', 'CSS3'],
      link: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and team collaboration features.',
      tech: ['React.js', 'Context API', 'Firebase', 'Material-UI'],
      link: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: 'Weather Dashboard',
      description: 'A weather application with real-time data, multiple locations, and beautiful UI animations.',
      tech: ['React.js', 'Axios', 'OpenWeather API', 'Chart.js'],
      link: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: 'Social Media Feed',
      description: 'A social media platform with real-time feed updates, user profiles, and interactions.',
      tech: ['React.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
      link: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: 'Analytics Dashboard',
      description: 'An interactive analytics dashboard with charts, data visualization, and filtering options.',
      tech: ['React.js', 'Chart.js', 'D3.js', 'REST API'],
      link: 'https://github.com',
      demo: 'https://example.com'
    },
    {
      title: 'Video Streaming Platform',
      description: 'A video streaming platform with playlist management, recommendations, and user authentication.',
      tech: ['React.js', 'Redux', 'WebRTC', 'Node.js'],
      link: 'https://github.com',
      demo: 'https://example.com'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title animate-fade-in">Featured Projects</h2>
        
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div 
              key={index}
              className="project-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  title="View on GitHub"
                >
                  <FiGithub size={18} />
                  Code
                </a>
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  title="View Live Demo"
                >
                  <FiExternalLink size={18} />
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-footer animate-slide-in-left">
          <h3>Want to see more projects?</h3>
          <p>Check out my GitHub profile for additional projects and open-source contributions.</p>
          <a 
            href="https://github.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
