import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  defaultSkills,
  skillLabels,
  labelFromLevel,
  normalizeSkillName,
} from '../data/skills';
import './AddProject.css';
import '../NavBar.css';
import './AddSkill.css';

function AddSkill() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [level, setLevel] = useState(50);
  const [label, setLabel] = useState('Intermediate');
  const [icon, setIcon] = useState('✨');
  const [existingSkills, setExistingSkills] = useState(defaultSkills);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/skills')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.skills)) {
          setExistingSkills(data.skills);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleLevelChange = (e) => {
    const nextLevel = Number(e.target.value);
    setLevel(nextLevel);
    setLabel(labelFromLevel(nextLevel));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim().replace(/\s+/g, ' ');
    if (!trimmedName) {
      setError('Please enter a skill name.');
      return;
    }

    const key = normalizeSkillName(trimmedName);
    if (existingSkills.some((skill) => normalizeSkillName(skill.name) === key)) {
      setError('That skill already exists.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          level: Number(level),
          label,
          icon: icon.trim() || '✨',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not save the skill. Please try again.');
        setSaving(false);
        return;
      }

      navigate('/', {
        replace: true,
        state: { skillSaved: trimmedName, scrollTo: 'skills' },
      });
    } catch {
      setError('Could not save the skill. Make sure the server is running and try again.');
      setSaving(false);
    }
  };

  return (
    <div className="add-project-page">
      <header className="add-project-header">
        <div className="container add-project-header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">AR</span>
            <span className="brand-name">Peligah</span>
          </Link>
          <Link to="/" className="btn btn-outline btn-sm">Back to Home</Link>
        </div>
      </header>

      <main className="add-project-main">
        <div className="container">
          <p className="section-kicker">New Skill</p>
          <h1 className="section-title">Add a <span className="accent">Skill</span></h1>
          <p className="section-subtitle">
            Fill in the details below to add a new skill to your portfolio.
          </p>
          <div className="section-divider" aria-hidden="true" />

          <form className="add-project-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="skillName">Skill Name</label>
              <input
                id="skillName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter the skill name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="skillLevel">Proficiency Level: {level}%</label>
              <input
                id="skillLevel"
                type="range"
                min="0"
                max="100"
                step="1"
                value={level}
                onChange={handleLevelChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="skillLabel">Level Label</label>
              <select
                id="skillLabel"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
              >
                {skillLabels.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="skillIcon">Icon (emoji)</label>
              <input
                id="skillIcon"
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="✨"
                maxLength={8}
              />
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Add Skill'}
              </button>
              <Link to="/" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddSkill;
