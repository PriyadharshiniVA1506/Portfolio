import React from 'react';

const About = () => (
  <section className="about-section" id="about">
    <h1>About Me</h1>
    
    <div className="about-content">
      <div className="about-card">
        <div className="about-icon">👋</div>
        <h2>Who I Am</h2>
        <p>
          Hello! I'm Priyadharshini V A, a dedicated and enthusiastic learner with a passion for technology and innovation. I thrive on solving problems, building creative solutions, and continuously improving my skills. My interests include web development, coding challenges, and exploring new advancements in software engineering. I believe in lifelong learning and am always eager to take on new challenges that help me grow both personally and professionally.
        </p>
      </div>

      <div className="about-card">
        <div className="about-icon">🎯</div>
        <h2>My Goals</h2>
        <p>
          My goal is to become a versatile full-stack developer, mastering both front-end and back-end technologies. I am passionate about building innovative web applications, participating in hackathons, and continuously learning new skills to stay ahead in the fast-evolving tech world. I strive to contribute to impactful projects and make a positive difference through technology.
        </p>
      </div>

      <div className="about-card education-card">
        <div className="about-icon">🎓</div>
        <h2>Education</h2>
        <div className="education-info">
          <h3>Sri Eshwar College of Engineering</h3>
          <p className="education-period">2024 - 2028</p>
          <p className="education-degree">B.E. Computer Science and Engineering</p>
          <p className="education-description">
            I am currently pursuing my B.E. Computer Science and Engineering at Sri Eshwar College of Engineering. I actively participate in technical clubs, collaborate on real-world projects, and develop my leadership and teamwork skills. My focus is on building a strong foundation in computer science and preparing for a successful career in software engineering.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default About; 