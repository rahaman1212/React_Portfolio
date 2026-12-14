import './MySkills.css';

const skills = [
  { name: 'HTML & CSS', level: 70, label: 'Intermediate', icon: '🧱' },
  { name: 'Python', level: 85, label: 'Advanced', icon: '🐍' },
  { name: 'JavaScript', level: 45, label: 'Beginner', icon: '⚡' },
  { name: 'React.js', level: 25, label: 'Learning', icon: '⚛️' },
];

function MySkills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-kicker">What I Do</p>
        <h2 className="section-title">My <span className="accent">Skills</span></h2>
        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life. Always learning, always growing.
        </p>
        <div className="section-divider" aria-hidden="true" />

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-top">
                <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
                <div className="skill-meta">
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-label">{skill.label}</span>
                </div>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-track" role="progressbar" aria-label={`${skill.name} proficiency`} aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
                <div className="skill-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MySkills;
