import { useEffect, useRef, useState } from 'react';
import { skillLabels, normalizeSkillName } from './data/skills';
import './pages/AddProject.css';
import './EditSkillModal.css';

function EditSkillModal({ skill, skills, onClose, onSave }) {
  const [name, setName] = useState(skill.name);
  const [level, setLevel] = useState(String(skill.level));
  const [label, setLabel] = useState(skill.label);
  const [icon, setIcon] = useState(skill.icon || '✨');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, saving]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim().replace(/\s+/g, ' ');
    if (!trimmedName) {
      setError('Please enter a skill name.');
      return;
    }

    const key = normalizeSkillName(trimmedName);
    if (skills.some((item) => item.id !== skill.id && normalizeSkillName(item.name) === key)) {
      setError('That skill already exists.');
      return;
    }

    const trimmedLevel = level.trim();
    if (!/^\d+$/.test(trimmedLevel)) {
      setError('Percentage must be a whole number from 0 to 100.');
      return;
    }
    const levelNumber = Number(trimmedLevel);
    if (levelNumber < 0 || levelNumber > 100) {
      setError('Percentage must be a whole number from 0 to 100.');
      return;
    }

    if (!skillLabels.includes(label)) {
      setError('Please choose a valid level.');
      return;
    }

    setSaving(true);
    const result = await onSave({
      id: skill.id,
      name: trimmedName,
      level: levelNumber,
      label,
      icon: icon.trim() || '✨',
    });
    if (result?.error) {
      setError(result.error);
      setSaving(false);
    }
  };

  return (
    <div
      className="skill-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="skill-modal" role="dialog" aria-modal="true" aria-labelledby="editSkillTitle">
        <div className="skill-modal-header">
          <h2 id="editSkillTitle">Edit <span className="accent">Skill</span></h2>
          <button
            type="button"
            className="skill-modal-close"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form className="skill-modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="editSkillName">Skill Name</label>
            <input
              ref={nameInputRef}
              id="editSkillName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter the skill name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="editSkillLabel">Advancement Level</label>
            <select
              id="editSkillLabel"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            >
              {skillLabels.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="editSkillPercentage">Percentage (0–100)</label>
            <input
              id="editSkillPercentage"
              type="number"
              min="0"
              max="100"
              step="1"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="editSkillIcon">Icon (emoji)</label>
            <input
              id="editSkillIcon"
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
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={saving}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditSkillModal;
