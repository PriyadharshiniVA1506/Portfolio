import React from 'react';

const projects = [
  {
    name: 'Healthcare Insurance Cost Prediction System',
    description: 'Developed a machine learning-based web application in Python to predict healthcare insurance costs using patient medical details. Built the model using libraries like Pandas, Scikit-learn, and NumPy, excluding smoking status for ethical data use.',
    technologies: 'Python, HTML, CSS, Machine Learning',
    year: '2025',
    githubUrl: 'https://github.com/PriyadharshiniVA1506/insurance-cost-prediction',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'Hospital Management System',
    description: 'Built a comprehensive hospital management system in C++ with features including patient registration, doctor management, appointment scheduling, billing system, and medical records. Implemented using file handling and data structures for efficient data management.',
    technologies: 'C++, File Handling, Data Structures',
    year: '2024',
    githubUrl: 'https://github.com/Pavithra1912006/HOSPITAL-MANAGEMENT',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'Personal Portfolio Website',
    description: 'Developed a responsive and interactive personal portfolio website using React.js, HTML, CSS, and JavaScript. Showcased personal projects, technical skills, and contact details in a clean and structured layout.',
    technologies: 'HTML, CSS, JavaScript',
    year: '2024',
    githubUrl: 'https://github.com/Pavithra1912006/hackathon',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React logo" style={{width:'32px',height:'32px'}} />
    )
  }
];

const Projects = () => (
  <section className="projects-section" id="projects">
    <h1>Projects</h1>
    <div className="projects-grid">
      {projects.map(project => (
        <div className="project-card" key={project.name}>
          <div className="project-logo">{project.logo}</div>
          <div className="project-info">
            <h3 className="project-name">{project.name}</h3>
            <p className="project-year">{project.year}</p>
            <p className="project-technologies">{project.technologies}</p>
            <p className="project-description">{project.description}</p>
            <button 
              className="view-project-btn"
              onClick={() => window.open(project.githubUrl, '_blank')}
            >
              View on GitHub
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects; 