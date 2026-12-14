import './MyProjects.css';

const projectData = [
  {
    id: 1,
    name: 'Drop Shipping Site',
    images: [
      '/Screenshot%202025-11-08%20171606.png',
      '/Images/Screenshot%202025-11-08%20172736.png',
      '/Images/Screenshot%202025-11-08%20172920.png',
    ],
    description: 'A modern eCommerce platform for global product sourcing and automated order fulfillment.',
    tags: ['E-commerce', 'Web'],
  },
  {
    id: 2,
    name: 'Calculator App',
    images: ['/Screenshot%202025-11-08%20173632.png'],
    description: 'A responsive and functional calculator built with clean UI and Python logic.',
    tags: ['Python', 'Utility'],
  },
  {
    id: 3,
    name: 'Calendar App',
    images: ['/Screenshot%202025-11-08%20174243.png'],
    description: 'A dynamic calendar app with date tracking and event scheduling features.',
    tags: ['Python', 'Utility'],
  },
  {
    id: 4,
    name: 'Slurploops Bakery Website',
    images: [
      '/Screenshot%202025-11-10%20113926.png',
      '/Screenshot%202025-11-10%20114043.png',
      '/Screenshot%202025-11-10%20114305.png',
      '/Screenshot%202025-11-10%20114143.png',
    ],
    description: 'A visually engaging website for a bakery brand featuring responsive design and image sliders.',
    tags: ['HTML/CSS', 'Branding'],
  },
  {
    id: 5,
    name: 'Password Generator',
    images: ['/Screenshot%202025-11-08%20172111.png'],
    description: 'A Python app that generates secure random passwords with adjustable complexity.',
    tags: ['Python', 'Security'],
  },
];

function MyProjects() {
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
          {projectData.map((project) => (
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
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyProjects;
