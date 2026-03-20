import React, { useState, useEffect } from 'react';
import profilePhoto from '../assets/profile.jpg';

const Home = () => {
  const [text, setText] = useState('');
  const roles = ['Software Engineer', 'Web Developer', 'ML Enthusiast', 'Problem Solver'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <section className="home-section hero-section" id="home">
      <div className="hero-content">
        <div className="hero-photo">
          <img
            src={profilePhoto}
            alt="Priyadharshini V A"
            className="profile-photo animate-float"
          />
        </div>
        <div className="hero-text">
          <div className="hero-text-wrapper">
            <h1 className="hero-name">Priyadharshini V A</h1>
            <div className="hero-role">
              <span className="role-label">Aspiring </span>
              <span className="typewriter">{text}</span>
              <span className="cursor">|</span>
            </div>
            <div className="hero-education">
              <svg className="education-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
              <span>B.E. CSE (2024–2028) | Sri Eshwar College of Engineering</span>
            </div>
            <p className="hero-description">
              Passionate Computer Science student with expertise in <strong>Python, Flask, Machine Learning</strong>, and web technologies. 
              Solved <strong>1400+ problems on Skillrack</strong> and built innovative projects like VocalMed and Healthcare Insurance Cost Prediction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home; 