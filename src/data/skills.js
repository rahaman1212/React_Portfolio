export const defaultSkills = [
  { id: 'default-html-css', name: 'HTML & CSS', level: 70, label: 'Intermediate', icon: '🧱' },
  { id: 'default-python', name: 'Python', level: 85, label: 'Advanced', icon: '🐍' },
  { id: 'default-javascript', name: 'JavaScript', level: 45, label: 'Beginner', icon: '⚡' },
  { id: 'default-react-js', name: 'React.js', level: 25, label: 'Learning', icon: '⚛️' },
];

export const skillLabels = ['Learning', 'Beginner', 'Intermediate', 'Advanced'];

export function normalizeSkillName(name) {
  return String(name ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function labelFromLevel(level) {
  if (level >= 71) return 'Advanced';
  if (level >= 46) return 'Intermediate';
  if (level >= 26) return 'Beginner';
  return 'Learning';
}
