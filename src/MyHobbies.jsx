import './MyHobbies.css';

const hobbies = [
  { name: 'Reading', icon: '📚', description: 'Exploring ideas and stories that broaden my perspective.' },
  { name: 'Coding', icon: '💻', description: 'Building projects and solving problems through code.' },
  { name: 'Watching Movies', icon: '🎬', description: 'Enjoying great stories and visual storytelling.' },
  { name: 'Playing Games', icon: '🎮', description: 'Unwinding and having fun with interactive experiences.' },
];

function MyHobbies() {
  return (
    <section id="hobbies" className="section section-alt">
      <div className="container">
        <p className="section-kicker">Beyond Code</p>
        <h2 className="section-title">My <span className="accent">Hobbies</span></h2>
        <p className="section-subtitle">
          A few things I enjoy when I&apos;m not building for the web.
        </p>
        <div className="section-divider" aria-hidden="true" />

        <div className="hobbies-grid">
          {hobbies.map((hobby) => (
            <div className="hobby-card" key={hobby.name}>
              <div className="hobby-icon" aria-hidden="true">{hobby.icon}</div>
              <h3 className="hobby-name">{hobby.name}</h3>
              <p className="hobby-desc">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyHobbies;
