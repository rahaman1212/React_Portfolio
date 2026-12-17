import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getAllProjects } from './data/projects';
import './MyProjects.css';

function MyProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(getAllProjects());
  }, []);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <p className="section-kicker">My Work</p>
        <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
        <p className="section-subtitle">
          A selection of projects that showcase my growth as a developer and my passion for building useful things.
        </p>
        <div className="section-divider" aria-hidden="true" />

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-media">
                <img src={project.images[0]} alt={`${project.name} preview`} loading="lazy" />
                <div className="project-media-overlay">
                  <span className="project-media-count">
                    {project.images.length} {project.images.length === 1 ? 'shot' : 'shots'}
                  </span>
                </div>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {(project.tags && project.tags.length ? project.tags : ['Project']).map((tag) => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-actions">
          <Link to="/add-project" className="btn btn-primary">Add Project</Link>
        </div>
      </div>
    </section>
  );
}

export default MyProjects;
