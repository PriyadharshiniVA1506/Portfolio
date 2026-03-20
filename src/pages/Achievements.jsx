import React from 'react';

const Achievements = () => {
  const achievements = [
    {
      title: "850+ Problems Solved",
      platform: "Skillrack",
      description: "Consistently solved coding problems across various difficulty levels, demonstrating strong problem-solving skills and algorithmic thinking.",
      icon: "🏆",
      year: "2024"
    },
    {
      title: "C Programming Certification",
      platform: "Professional Certification",
      description: "Completed comprehensive C programming course with hands-on projects and practical applications.",
      icon: "📜",
      year: "2024"
    },
    {
      title: "DSA in C/C++ Certification",
      platform: "Professional Certification", 
      description: "Mastered Data Structures and Algorithms using C/C++, covering arrays, linked lists, trees, graphs, and advanced algorithms.",
      icon: "🎯",
      year: "2024"
    },
    {
      title: "VocalMed Project",
      platform: "Personal Project",
      description: "Developed an innovative healthcare application using Python and Flask, integrating machine learning for medical assistance.",
      icon: "🚀",
      year: "2024"
    },
    {
      title: "Healthcare Insurance Cost Prediction",
      platform: "ML Project",
      description: "Built a machine learning model to predict healthcare insurance costs using Python, pandas, and scikit-learn.",
      icon: "🤖",
      year: "2024"
    }
  ];

  return (
    <section className="achievements-section" id="achievements">
      <h1>Achievements & Milestones</h1>
      <p className="section-description">
        Here are some of my key achievements, certifications, and milestones that showcase my dedication to continuous learning and growth in technology.
      </p>
      
      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <div key={index} className="achievement-card" style={{animationDelay: `${index * 0.1}s`}}>
            <div className="achievement-icon">{achievement.icon}</div>
            <div className="achievement-content">
              <h3 className="achievement-title">{achievement.title}</h3>
              <div className="achievement-platform">{achievement.platform}</div>
              <div className="achievement-year">{achievement.year}</div>
              <p className="achievement-description">{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;