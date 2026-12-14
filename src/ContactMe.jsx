import { useState } from 'react';
import './ContactMe.css';

function ContactMe({ CopyRight }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:peligahrahaman123@gmail.com?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with the message ready to send.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <p className="section-kicker">Get In Touch</p>
          <h2 className="section-title">Contact <span className="accent">Me</span></h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
          </p>
          <div className="section-divider" aria-hidden="true" />

          <div className="contact-layout">
            <div className="contact-info">
              <h3 className="contact-info-title">Let&apos;s build something together</h3>
              <p className="contact-info-text">
                I&apos;m open to new opportunities, collaborations, and interesting projects.
                Feel free to reach out through the form or any of my socials.
              </p>

              <div className="contact-cards">
                <a className="contact-card" href="mailto:peligahrahaman123@gmail.com">
                  <span className="contact-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6h16v12H4z"/><path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7"/></svg>
                  </span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">Email</span>
                    <span className="contact-card-value">peligahrahaman123@gmail.com</span>
                  </span>
                </a>

                <a className="contact-card" href="https://github.com/rahaman1212" target="_blank" rel="noreferrer noopener">
                  <span className="contact-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.55.12-3.22 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.67.25 2.91.12 3.22.77.84 1.23 1.92 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/></svg>
                  </span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">GitHub</span>
                    <span className="contact-card-value">@rahaman1212</span>
                  </span>
                </a>

                <a className="contact-card" href="https://www.linkedin.com/in/mahamud-abdul-rahaman-64003a377?utm_source=share&utm_campaign=share_via" target="_blank" rel="noreferrer noopener">
                  <span className="contact-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
                  </span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">LinkedIn</span>
                    <span className="contact-card-value">Mahamud Abdul Rahaman</span>
                  </span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="you@example.com" value={form.email} onChange={onChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." value={form.message} onChange={onChange} required />
              </div>
              <button type="submit" className="btn btn-primary contact-submit">
                Send Message
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg>
              </button>
              {status && <p className="form-status" role="status">{status}</p>}
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">AR</span>
            <div>
              <p className="footer-name">Abdul Rahaman Peligah</p>
              <p className="footer-tag">Building the web, one project at a time.</p>
            </div>
          </div>

          <div className="footer-socials">
            <a href="https://github.com/rahaman1212" target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="footer-social">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.55.12-3.22 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.67.25 2.91.12 3.22.77.84 1.23 1.92 1.23 3.23 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/mahamud-abdul-rahaman-64003a377?utm_source=share&utm_campaign=share_via" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="footer-social">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
            </a>
            <a href="https://x.com/Abdul_Peligah" target="_blank" rel="noreferrer noopener" aria-label="X" className="footer-social">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100077489090287" target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="footer-social">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/></svg>
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>{CopyRight}</p>
        </div>
      </footer>
    </>
  );
}

export default ContactMe;
