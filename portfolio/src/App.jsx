import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const projects = [
    {
      title: "KindCoins - Donation and Campaign Tracker App",
      date: "November 2025",
      description: "Built a full-stack donation app with campaign-wise tracking, donor filters, payment modes, leaderboards, and analytics.",
      tech: ["Node.js", "Express", "Prisma", "PostgreSQL", "React", "Docker"],
      github: "https://github.com/krishx06/KindCoins",
      demo: "https://drive.google.com/file/d/1OqphJ9LcLpdgQz_QIa2YXswz-kRrN2dN/view?usp=sharing"
    },
    {
      title: "GitInsights Pro – GitHub Analytics Platform",
      date: "October 2025",
      description: "Built a GitHub analytics dashboard using React, Tailwind, and GitHub REST API for repo and PR insights.",
      tech: ["React", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker"],
      github: "https://github.com/krishx06/gitinsights-pro",
      demo: "https://gitinsights-pro.vercel.app/"
    },
    {
      title: "Recipify – AI-Powered Recipe Discovery App",
      date: "September 2025",
      description: "Built a full-stack React Native mobile app for ingredient- and cuisine-based recipe discovery.",
      tech: ["React Native", "Node.js", "Express.js", "MongoDB", "Supabase", "Gemini AI"],
      github: "https://github.com/krishx06/Recipify",
      demo: "https://drive.google.com/file/d/1G0UstDc0bv_34IdQ_36FItwO0CX74XFw/view?usp=sharing"
    }
  ]

  const skills = {
    languages: ["SQL", "JavaScript", "CSS", "HTML", "Python"],
    tools: ["PostgreSQL", "MongoDB", "MySQL", "Docker", "Git", "Github"],
    frameworks: ["React", "React Native", "Node.js", "Express.js", "Prisma ORM"],
    others: ["Bootstrap", "Tailwind CSS", "Figma", "Pandas", "API Testing", "UI/UX"]
  }

  const certifications = [
    {
      title: "Letter of Recommendation",
      issuer: "Newton School of Technology",
      date: "June 2025",
      link: "https://drive.google.com/file/d/10LPJMpyB7TLB9OCcN3UsZ4Qz-Guxi7w-/view?usp=sharing",
      description: "Project Maintainer and Team Leader for Campus Buddy, a full-stack web platform for campus event management."
    },
    {
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Meta",
      date: "January 2025",
      link: "https://www.coursera.org/account/accomplishments/specialization/98273F4L4RWJ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=prof",
      description: "Learned modern web technologies and responsive design through a React-based front-end development course."
    },
    {
      title: "Nirmaan - Hackathon",
      issuer: "NST-SDC",
      date: "November 2024",
      link: "https://drive.google.com/file/d/18RvT54jNQt8jo53Qlo53Nldvb2Mp9lIe/view?usp=sharing",
      description: "Led team to top 10 at Nirmaan Hackathon with a sneaker store website built using HTML, CSS, and JavaScript."
    }
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">Krish Patil</div>
          <div className="nav-links">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills') }}>Skills</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>Projects</a>
            <a href="#education" onClick={(e) => { e.preventDefault(); scrollToSection('education') }}>Education</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">Hi, I'm Krish Patil</span>
            </h1>
            <h2 className="hero-subtitle">Full-Stack Developer</h2>
            <p className="hero-description">
              Building modern web and mobile applications with React, React Native, and Node.js.
              Passionate about open-source contributions and creating impactful digital solutions.
            </p>
            <div className="hero-buttons">
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className="btn btn-primary">
                View My Work
              </a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }} className="btn btn-secondary">
                Get In Touch
              </a>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/krishx06/" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://github.com/krishx06" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://leetcode.com/u/xkrishx/" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662L2.102 17.93c-.956-.956-.956-2.513 0-3.47l5.126-5.21c.617-.625.846-1.538.613-2.499L6.74 3.94c-.214-1.161-.214-2.322 0-3.483.214-1.16.617-2.006 1.23-2.62L9.76.66c.956-.956 2.512-.956 3.47 0l2.697 2.607c.466.467 1.111.662 1.824.662s1.357-.195 1.823-.662l5.127-5.21c.617-.625 1.538-.846 2.499-.613l3.22.613c1.16.214 2.321.214 3.482 0s2.007-.617 2.621-1.23l2.607-2.697c.956-.956 2.513-.956 3.47 0l2.606 2.697c.625.617.846 1.538.613 2.499l-.613 3.22c-.214 1.161-.214 2.322 0 3.483.214 1.16.617 2.007 1.23 2.62l5.21 5.127c.956.956.956 2.512 0 3.47l-5.126 5.21c-.617.625-1.538.846-2.499.613l-3.22-.613c-1.16-.214-2.321-.214-3.482 0s-2.006.617-2.62 1.23l-2.608 2.697c-.956.956-2.513.956-3.47 0l-2.697-2.607c-.466-.467-1.111-.662-1.823-.662s-1.357.195-1.824.662l-5.127 5.21c-.617.625-.846 1.538-.613 2.499l.613 3.22c.214 1.16.214 2.321 0 3.482-.214 1.16-.617 2.007-1.23 2.621l-2.607 2.697c-.956.956-2.512.956-3.47 0L.66 14.24c-.956-.956-.956-2.513 0-3.47l5.21-5.126c.625-.617.846-1.538.613-2.499L5.88.325c-.214-1.16-.214-2.321 0-3.482.214-1.16.617-2.006 1.23-2.62L9.76.66c.956-.956 2.512-.956 3.47 0l2.697 2.607c.466.467 1.111.662 1.824.662s1.357-.195 1.823-.662l5.127-5.21c.617-.625 1.538-.846 2.499-.613l3.22.613c1.16.214 2.321.214 3.482 0s2.007-.617 2.621-1.23l2.607-2.697c.956-.956 2.513-.956 3.47 0l2.606 2.697c.625.617.846 1.538.613 2.499l-.613 3.22c-.214 1.161-.214 2.322 0 3.483.214 1.16.617 2.007 1.23 2.62l5.21 5.127c.956.956.956 2.512 0 3.47l-5.126 5.21c-.617.625-1.538.846-2.499.613l-3.22-.613c-1.16-.214-2.321-.214-3.482 0s-2.006.617-2.62 1.23l-2.608 2.697c-.956.956-2.513.956-3.47 0l-2.697-2.607c-.466-.467-1.111-.662-1.823-.662s-1.357.195-1.824.662l-5.127 5.21c-.617.625-.846 1.538-.613 2.499l.613 3.22c.214 1.16.214 2.321 0 3.482-.214 1.16-.617 2.007-1.23 2.621l-2.607 2.697c-.956.956-2.512.956-3.47 0z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p className="about-text">
              Full-stack developer with hands-on experience in React.js, React Native, and Node.js. 
              I've contributed to open-source projects including React Native, DrawDB, and MemeCam, 
              focusing on UI and feature enhancements. Maintained the Campus Buddy full-stack project 
              with a team of five during Open Source Summer Projects 2025, ensuring team guidance and 
              collaboration. Developed two production-level mobile apps and deployed GitInsights-Pro, 
              a full-stack GitHub analytics and insights platform.
            </p>
            <div className="about-highlights">
              <div className="highlight-card">
                <div className="highlight-number">3+</div>
                <div className="highlight-label">Production Apps</div>
              </div>
              <div className="highlight-card">
                <div className="highlight-number">5</div>
                <div className="highlight-label">Team Members Led</div>
              </div>
              <div className="highlight-card">
                <div className="highlight-number">Open Source</div>
                <div className="highlight-label">Contributor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3 className="skill-category-title">Languages</h3>
              <div className="skill-tags">
                {skills.languages.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Frameworks & Libraries</h3>
              <div className="skill-tags">
                {skills.frameworks.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Tools & Databases</h3>
              <div className="skill-tags">
                {skills.tools.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Others</h3>
              <div className="skill-tags">
                {skills.others.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-date">{project.date}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section education">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="timeline-title">Bachelor of Technology (Computer Science)</h3>
                <p className="timeline-institution">Newton School of Technology, (ADYPU), Pune</p>
                <p className="timeline-period">2024 - 2028</p>
                <p className="timeline-grade">Grade: 7.77/10.0</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="timeline-title">Intermediate (Class XII)</h3>
                <p className="timeline-institution">SSV Gyan Kendra</p>
                <p className="timeline-period">2023 - 2024</p>
                <p className="timeline-grade">Grade: 61.8%</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="timeline-title">Matriculation (Class X)</h3>
                <p className="timeline-institution">Fr Agnelo English School</p>
                <p className="timeline-period">2021 - 2022</p>
                <p className="timeline-grade">Grade: 88.3%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section certifications">
        <div className="container">
          <h2 className="section-title">Certifications & Achievements</h2>
          <div className="certifications-grid">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-card">
                <div className="cert-icon">🏆</div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-description">{cert.description}</p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                  View Certificate →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="contact-info">
            <a href="tel:+919726851618" className="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>+91 9726851618</span>
            </a>
            <a href="mailto:krish.patil@adypu.edu.in" className="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>krish.patil@adypu.edu.in</span>
            </a>
          </div>
          <div className="contact-social">
            <a href="https://linkedin.com/in/krishx06/" target="_blank" rel="noopener noreferrer" className="contact-social-link">
              LinkedIn
            </a>
            <a href="https://github.com/krishx06" target="_blank" rel="noopener noreferrer" className="contact-social-link">
              GitHub
            </a>
            <a href="https://leetcode.com/u/xkrishx/" target="_blank" rel="noopener noreferrer" className="contact-social-link">
              LeetCode
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Krish Patil. Built with React & Vite.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
