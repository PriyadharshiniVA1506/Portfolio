import React from 'react';

const programmingSkills = [
  {
    name: 'C',
    percent: 90,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'C++',
    percent: 75,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'Python',
    percent: 85,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python logo" style={{width:'32px',height:'32px'}} />
    )
  }
];

const webDevSkills = [
  {
    name: 'HTML',
    percent: 85,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'CSS',
    percent: 80,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'JavaScript',
    percent: 75,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript logo" style={{width:'32px',height:'32px'}} />
    )
  }
];

const toolSkills = [
  {
    name: 'VS Code',
    percent: 90,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'GitHub',
    percent: 85,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub logo" style={{width:'32px',height:'32px'}} />
    )
  },
  {
    name: 'Canva',
    percent: 80,
    logo: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" alt="Canva logo" style={{width:'32px',height:'32px'}} />
    )
  }
];

const Skills = () => (
  <section className="skills-section" id="skills">
    <h1>Technical Skills</h1>
    <div className="skills-boxes-vertical">
      <div className="skill-box">
        <h2>Programming Languages</h2>
        <div className="prog-lang-list-grid">
          <div className="prog-lang-row">
            {programmingSkills.slice(0,2).map(skill => (
              <div className="prog-lang-card small" key={skill.name}>
                <div className="prog-lang-item">
                  <div className="prog-lang-logo">{skill.logo}</div>
                  <div className="prog-lang-info">
                    <span className="prog-lang-name">{skill.name}</span>
                    <div className="prog-lang-bar-bg">
                      <div className="prog-lang-bar" style={{width: `${skill.percent}%`}}></div>
                    </div>
                    <span className="prog-lang-percent">{skill.percent}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="prog-lang-row center-row">
            <div className="prog-lang-card small">
              <div className="prog-lang-item">
                <div className="prog-lang-logo">{programmingSkills[2].logo}</div>
                <div className="prog-lang-info">
                  <span className="prog-lang-name">{programmingSkills[2].name}</span>
                  <div className="prog-lang-bar-bg">
                    <div className="prog-lang-bar" style={{width: `${programmingSkills[2].percent}%`}}></div>
                  </div>
                  <span className="prog-lang-percent">{programmingSkills[2].percent}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="skill-box">
        <h2>Web Development</h2>
        <div className="prog-lang-list-grid">
          <div className="prog-lang-row">
            {webDevSkills.slice(0,2).map(skill => (
              <div className="prog-lang-card small" key={skill.name}>
                <div className="prog-lang-item">
                  <div className="prog-lang-logo">{skill.logo}</div>
                  <div className="prog-lang-info">
                    <span className="prog-lang-name">{skill.name}</span>
                    <div className="prog-lang-bar-bg">
                      <div className="prog-lang-bar" style={{width: `${skill.percent}%`}}></div>
                    </div>
                    <span className="prog-lang-percent">{skill.percent}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="prog-lang-row center-row">
            <div className="prog-lang-card small">
              <div className="prog-lang-item">
                <div className="prog-lang-logo">{webDevSkills[2].logo}</div>
                <div className="prog-lang-info">
                  <span className="prog-lang-name">{webDevSkills[2].name}</span>
                  <div className="prog-lang-bar-bg">
                    <div className="prog-lang-bar" style={{width: `${webDevSkills[2].percent}%`}}></div>
                  </div>
                  <span className="prog-lang-percent">{webDevSkills[2].percent}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="skill-box">
        <h2>Tools Used</h2>
        <div className="prog-lang-list-grid">
          <div className="prog-lang-row">
            {toolSkills.slice(0,2).map(skill => (
              <div className="prog-lang-card small" key={skill.name}>
                <div className="prog-lang-item">
                  <div className="prog-lang-logo">{skill.logo}</div>
                  <div className="prog-lang-info">
                    <span className="prog-lang-name">{skill.name}</span>
                    <div className="prog-lang-bar-bg">
                      <div className="prog-lang-bar" style={{width: `${skill.percent}%`}}></div>
                    </div>
                    <span className="prog-lang-percent">{skill.percent}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="prog-lang-row center-row">
            <div className="prog-lang-card small">
              <div className="prog-lang-item">
                <div className="prog-lang-logo">{toolSkills[2].logo}</div>
                <div className="prog-lang-info">
                  <span className="prog-lang-name">{toolSkills[2].name}</span>
                  <div className="prog-lang-bar-bg">
                    <div className="prog-lang-bar" style={{width: `${toolSkills[2].percent}%`}}></div>
                  </div>
                  <span className="prog-lang-percent">{toolSkills[2].percent}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Skills; 