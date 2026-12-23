import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { defaultSkills } from './data/skills';
import EditSkillModal from './EditSkillModal';
import './MySkills.css';

function MySkills() {
  const location = useLocation();
  const [skills, setSkills] = useState(defaultSkills);
  const [localMessage, setLocalMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [removingId, setRemovingId] = useState('');
  const [editingId, setEditingId] = useState('');
  const editingSkill = skills.find((skill) => skill.id === editingId);
  const handleCloseModal = useCallback(() => setEditingId(''), []);
  const savedName = location.state?.skillSaved;
  const message = localMessage || (savedName ? `${savedName} has been saved to your Skills.` : '');

  useEffect(() => {
    let active = true;
    fetch('/api/skills')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.skills)) {
          setSkills(data.skills);
        }
      })
      .catch(() => {
        if (active) {
          setIsError(true);
          setLocalMessage('Could not load saved skills. Showing default skills only.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (location.state?.scrollTo === 'skills') {
      const el = document.getElementById('skills');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.state]);

  const handleSave = async (updated) => {
    try {
      const res = await fetch(`/api/skills?id=${encodeURIComponent(updated.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.skills)) {
        return { error: data.error || 'Could not save the skill. Please try again.' };
      }
      setSkills(data.skills);
      setLocalMessage(`${updated.name} was updated.`);
      setIsError(false);
      setEditingId('');
      return {};
    } catch {
      return { error: 'Could not save the skill. Please try again.' };
    }
  };

  const handleRemove = async (skill) => {
    setRemovingId(skill.id);
    try {
      const res = await fetch(`/api/skills?id=${encodeURIComponent(skill.id)}`, {
        method: 'DELETE',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.skills)) {
        throw new Error(data.error || 'Could not remove the skill.');
      }
      setSkills(data.skills);
      setLocalMessage(`${skill.name} was removed.`);
      setIsError(false);
    } catch {
      setLocalMessage('Could not remove the skill. Please try again.');
      setIsError(true);
    } finally {
      setRemovingId('');
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-kicker">What I Do</p>
        <h2 className="section-title">My <span className="accent">Skills</span></h2>
        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life. Always learning, always growing.
        </p>
        <div className="section-divider" aria-hidden="true" />

        {message && (
          <p className={isError ? 'skills-message skills-message-error' : 'skills-message'} role={isError ? 'alert' : 'status'}>
            {message}
          </p>
        )}

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.id || skill.name}>
              <div className="skill-top">
                <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
                <div className="skill-meta">
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-label">{skill.label}</span>
                </div>
                <span className="skill-percent">{skill.level}%</span>
                <button
                  type="button"
                  className="skill-edit"
                  onClick={() => {
                    setLocalMessage('');
                    setIsError(false);
                    setEditingId(skill.id || skill.name);
                  }}
                  aria-label={`Edit ${skill.name}`}
                >
                  Edit
                </button>
                {skill.custom && (
                  <button
                    type="button"
                    className="skill-remove"
                    onClick={() => handleRemove(skill)}
                    disabled={removingId === skill.id}
                    aria-label={`Remove ${skill.name}`}
                    title="Remove skill"
                  >
                    ×
                  </button>
                )}
              </div>
              <div className="skill-track" role="progressbar" aria-label={`${skill.name} proficiency`} aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
                <div className="skill-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="skills-actions">
          <Link to="/add-skill" className="btn btn-primary">Add Skill</Link>
        </div>

        {editingSkill && (
          <EditSkillModal
            skill={editingSkill}
            skills={skills}
            onClose={handleCloseModal}
            onSave={handleSave}
          />
        )}
      </div>
    </section>
  );
}

export default MySkills;
