import React from 'react';

const Resume = () => (
  <section className="resume-section" id="resume">
    <h1>Resume</h1>
    <div className="resume-content">

      <div className="resume-info-box">
        <div className="resume-info-icon">📄</div>
        <div>
          <p>
            My resume contains my complete educational background, technical skills, project experiences,
            and professional achievements. It showcases my journey as a Computer Science Engineering student
            and my passion for programming and software development.
          </p>
          <p style={{marginTop: '0.8rem'}}>
            Feel free to download my resume to view all my details, experience, and achievements in a professional format.
          </p>
          <div style={{marginTop: '1.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'center'}}>
            <span className="resume-tag">🎓 B.E. CSE (2024–2028)</span>
            <span className="resume-tag">🐍 Python & Flask</span>
            <span className="resume-tag">🤖 Machine Learning</span>
            <span className="resume-tag">💻 Web Development</span>
            <span className="resume-tag">🏆 1400+ Skillrack Problems</span>
            <span className="resume-tag">📜 2 Certifications</span>
            <span className="resume-tag">🚀 3+ Projects</span>
            <span className="resume-tag">🔧 Git & GitHub</span>
          </div>
        </div>
      </div>

      <div className="resume-buttons">
        <button
          className="view-resume-btn"
          onClick={() => window.open('/resume.pdf', '_blank')}
        >
          📄 View Resume
        </button>
        <button
          className="download-resume-btn"
          onClick={() => {
            const link = document.createElement('a');
            link.href = '/resume.pdf';
            link.download = 'Priyadharshini_V_A_Resume.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
        >
          ⬇️ Download PDF
        </button>
      </div>

    </div>
  </section>
);

export default Resume;
