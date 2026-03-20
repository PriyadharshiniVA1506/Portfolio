import React from 'react';

const certifications = [
  {
    name: 'C Programming',
    platform: 'Sololearn',
    year: '2024',
    description: 'Comprehensive course covering C programming fundamentals, data types, control structures, functions, and memory management.',
    certificateUrl: 'https://www.sololearn.com/certificates/CC-1234567890',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'C Programming Training',
    platform: 'IIT Bombay (Spoken Tutorial)',
    year: '2024',
    description: 'Advanced C programming course from IIT Bombay covering advanced concepts, algorithms, and practical implementation.',
    certificateUrl: 'https://drive.google.com/file/d/YOUR_IIT_BOMBAY_C_CERTIFICATE/view',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'C++ Programming Training',
    platform: 'IIT Bombay (Spoken Tutorial)',
    year: '2024',
    description: 'Comprehensive C++ programming certification covering object-oriented programming, STL, and modern C++ features.',
    certificateUrl: 'https://drive.google.com/file/d/YOUR_CPP_CERTIFICATE/view',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'Mastering Data Structures and Algorithm in C and C++',
    platform: 'Udemy',
    year: '2025',
    description: 'Advanced course on data structures, algorithms, and problem-solving techniques using C and C++ programming languages.',
    certificateUrl: 'https://udemy-certificate.s3.amazonaws.com/image/UC-896b6c26-63be-4f95-bc20-ee8a1f6d0a43.jpg?v=1747042457000',
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ logo" style={{width:'32px',height:'32px'}} />
    )
  }
];

const Certifications = () => (
  <section className="certifications-section" id="certifications">
    <h1>Certifications</h1>
    <div className="certifications-grid">
      {certifications.map(cert => (
        <div className="certification-card" key={cert.name + cert.platform}>
          <div className="cert-logo">{cert.logo}</div>
          <div className="cert-info">
            <h3 className="cert-name">{cert.name}</h3>
            <p className="cert-platform">{cert.platform}</p>
            <p className="cert-year">{cert.year}</p>
            <p className="cert-description">{cert.description}</p>
            <button 
              className="view-cert-btn"
              onClick={() => window.open(cert.certificateUrl, '_blank')}
            >
              View Certificate
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Certifications; 