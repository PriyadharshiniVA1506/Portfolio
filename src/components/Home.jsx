import React from 'react';
import profilePhoto from '../assets/profile.jpg'; // <-- Add this line

const Home = () => (
  <section className="home-section" id="home">
    <img
      src={profilePhoto}
      alt="Priyadharshini V A"
      className="profile-photo"
    />
    <h1>Priyadharshini V A</h1>
    <h2>Student | Aspiring Software Engineer</h2>
    <p>
      Welcome to my portfolio! I am a passionate Computer Science Engineering student at Sri Eshwar College of Engineering. I love building web applications, solving coding challenges, and learning new technologies. Explore my projects, skills, and achievements!
    </p>
  </section>
);

export default Home;
