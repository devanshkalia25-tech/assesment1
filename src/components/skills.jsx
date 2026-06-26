import "../style/skills.css";

const SKILL_CATEGORIES = [
  {
    title: "Frontend Development",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: [
      { name: "HTML5", percentage: 95 },
      { name: "CSS3 & Modern Layouts", percentage: 90 },
      { name: "JavaScript (ES6+)", percentage: 85 },
      { name: "React.js", percentage: 80 },
      { name: "Responsive Web Design", percentage: 95 }
    ]
  },
  {
    title: "Tools & Platforms",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: [
      { name: "Git & GitHub", percentage: 80 },
      { name: "VS Code", percentage: 90 },
      { name: "NPM / Node basics", percentage: 70 },
      { name: "Browser Developer Tools", percentage: 85 }
    ]
  },
  {
    title: "Core IT & Academics",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
    skills: [
      { name: "Database Management (DBMS)", percentage: 75 },
      { name: "Data Structures & Algorithms", percentage: 70 },
      { name: "Information Technology Concepts", percentage: 85 },
      { name: "Software Engineering Principles", percentage: 80 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Technical <span>Skills</span></h2>
        <p className="section-sub">My engineering toolbox and academic foundations</p>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={category.title} className={`skill-category-card fade-up delay-${idx}`}>
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-meta">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.percentage}%</span>
                    </div>
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${skill.percentage}%` }}
                        role="progressbar"
                        aria-valuenow={skill.percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
