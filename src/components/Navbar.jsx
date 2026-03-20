import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <nav className="pill-navbar">
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => handleNav('/')}>
          PRIYADHARSHINI V A
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
        </button>
        <ul className={`pill-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} end onClick={() => setMenuOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>About</NavLink></li>
          <li><NavLink to="/projects" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>Projects</NavLink></li>
          <li><NavLink to="/skills" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>Skills</NavLink></li>
          <li><NavLink to="/certifications" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>Certifications</NavLink></li>
          <li><NavLink to="/resume" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>Resume</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'pill-link active' : 'pill-link'} onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar; 