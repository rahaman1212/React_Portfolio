import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  defaultProjects,
  getCustomProjects,
  needsProjectMigration,
  clearCustomProjects,
} from './data/projects';
import EditProjectModal from './EditProjectModal';
import './MyProjects.css';

function MyProjects() {
  const [projects, setProjects] = useState(defaultProjects);
  const [localMessage, setLocalMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [editingId, setEditingId] = useState('');
  const editingProject = projects.find((project) => String(project.id) === String(editingId));
  const handleCloseModal = useCallback(() => setEditingId(''), []);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const legacy = needsProjectMigration() ? getCustomProjects() : [];
        if (legacy.length) {
          clearCustomProjects();
          for (const project of legacy) {
            await fetch('/api/projects', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(project),
            }).catch(() => {});
          }
        }

        const res = await fetch('/api/projects');
        if (!res.ok) throw new Error('Could not load projects');
        const data = await res.json();
        if (active && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      } catch {
        if (active) {
          setIsError(true);
          setLocalMessage('Could not load saved projects. Showing default projects only.');
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (updated) => {
    try {
      const res = await fetch(`/api/projects?id=${encodeURIComponent(updated.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.projects)) {
        return { error: data.error || 'Could not save the project. Please try again.' };
      }
      setProjects(data.projects);
      setLocalMessage(`${updated.name} was updated.`);
      setIsError(false);
      setEditingId('');
      return {};
    } catch {
      return { error: 'Could not save the project. Please try again.' };
    }
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <p className="section-kicker">My Work</p>
        <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
        <p className="section-subtitle">
          A selection of projects that showcase my growth as a developer and my passion for building useful things.
        </p>
        <div className="section-divider" aria-hidden="true" />

        {localMessage && (
          <p className={isError ? 'projects-message projects-message-error' : 'projects-message'} role={isError ? 'alert' : 'status'}>
            {localMessage}
          </p>
        )}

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
                <div className="project-card-actions">
                  <button
                    type="button"
                    className="project-edit"
                    onClick={() => {
                      setLocalMessage('');
                      setIsError(false);
                      setEditingId(project.id);
                    }}
                    aria-label={`Edit ${project.name}`}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-actions">
          <Link to="/add-project" className="btn btn-primary">Add Project</Link>
        </div>

        {editingProject && (
          <EditProjectModal
            project={editingProject}
            projects={projects}
            onClose={handleCloseModal}
            onSave={handleSave}
          />
        )}
      </div>
    </section>
  );
}

export default MyProjects;
