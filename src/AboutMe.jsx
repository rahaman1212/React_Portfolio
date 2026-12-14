import './AboutMe.css';

function AboutMe({ MyProfile }) {
  return (
    <section id="about" className="hero section">
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">Hello, I&apos;m</p>
          <h1 className="hero-title">
            Abdul Rahaman <span className="accent">Peligah</span>
          </h1>
          <p className="hero-role">Aspiring Web Developer</p>
          <p className="hero-bio">{MyProfile}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View My Work</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
          </div>

          <div className="hero-socials">
            <a className="social-pill" href="https://github.com/rahaman1212" target="_blank" rel="noreferrer noopener" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.55.12-3.22 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.67.25 2.91.12 3.22.77.84 1.23 1.92 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/></svg>
              <span>GitHub</span>
            </a>
            <a className="social-pill" href="https://www.linkedin.com/in/mahamud-abdul-rahaman-64003a377?utm_source=share&utm_campaign=share_via" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
              <span>LinkedIn</span>
            </a>
            <a className="social-pill" href="https://x.com/Abdul_Peligah" target="_blank" rel="noreferrer noopener" aria-label="X">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              <span>X</span>
            </a>
            <a className="social-pill" href="https://www.facebook.com/profile.php?id=100077489090287" target="_blank" rel="noreferrer noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/></svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <div className="hero-image-ring" aria-hidden="true" />
            <img
              className="hero-image"
              src="/WhatsApp%20Image%202025-11-08%20at%2008.33.25.jpeg"
              alt="Abdul Rahaman Peligah portrait"
            />
          </div>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Open to opportunities
          </div>
        </div>
      </div>

      <a className="scroll-hint" href="#projects" aria-label="Scroll to projects" onClick={(e) => { e.preventDefault(); const t = document.querySelector('#projects'); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); }}>
        <span>Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" aria-hidden="true"><path d="M8 4v14m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
      </a>
    </section>
  );
}

export default AboutMe;
