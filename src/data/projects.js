export const defaultProjects = [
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

const STORAGE_KEY = 'portfolio_custom_projects';

export function getCustomProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomProject(project) {
  const current = getCustomProjects();
  const next = [...current, project];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function getAllProjects() {
  return [...defaultProjects, ...getCustomProjects()];
}
