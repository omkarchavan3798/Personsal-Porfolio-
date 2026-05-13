import { FiCode, FiDatabase, FiTool, FiSettings } from 'react-icons/fi'
import './Skills.css'

export default function Skills({ isDarkMode }) {
  const skillsData = [
    {
      category: 'Frontend',
      icon: <FiCode size={32} />,
      skills: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Responsive Design']
    },
    {
      category: 'State Management',
      icon: <FiDatabase size={32} />,
      skills: ['Redux', 'Context API', 'Redux Thunk', 'Redux Saga', 'Zustand', 'Recoil']
    },
    {
      category: 'Tools & Libraries',
      icon: <FiTool size={32} />,
      skills: ['Vite', 'Webpack', 'Git', 'NPM', 'Axios', 'React Router']
    },
    {
      category: 'Additional Skills',
      icon: <FiSettings size={32} />,
      skills: ['REST APIs', 'Performance Optimization', 'Debugging', 'Testing', 'UI/UX Design', 'Problem Solving']
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title animate-fade-in">Skills & Expertise</h2>
        
        <div className="skills-grid">
          {skillsData.map((skillCategory, index) => (
            <div 
              key={index}
              className="skill-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-icon">
                {skillCategory.icon}
              </div>
              <h3 className="skill-category">{skillCategory.category}</h3>
              <ul className="skill-list">
                {skillCategory.skills.map((skill, idx) => (
                  <li key={idx} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="proficiency-section animate-slide-in-left">
          <h3 className="proficiency-title">Proficiency Level</h3>
          <div className="proficiency-wrapper">
            <div className="proficiency-item">
              <span className="proficiency-label">React.js</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '95%' }}></div>
              </div>
              <span className="proficiency-percent">95%</span>
            </div>

            <div className="proficiency-item">
              <span className="proficiency-label">JavaScript</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '90%' }}></div>
              </div>
              <span className="proficiency-percent">90%</span>
            </div>

            <div className="proficiency-item">
              <span className="proficiency-label">TypeScript</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '85%' }}></div>
              </div>
              <span className="proficiency-percent">85%</span>
            </div>

            <div className="proficiency-item">
              <span className="proficiency-label">CSS3 & Design</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '88%' }}></div>
              </div>
              <span className="proficiency-percent">88%</span>
            </div>

            <div className="proficiency-item">
              <span className="proficiency-label">State Management</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '87%' }}></div>
              </div>
              <span className="proficiency-percent">87%</span>
            </div>

            <div className="proficiency-item">
              <span className="proficiency-label">REST APIs</span>
              <div className="proficiency-bar">
                <div className="proficiency-fill" style={{ width: '92%' }}></div>
              </div>
              <span className="proficiency-percent">92%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
