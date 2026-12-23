import { useEffect, useRef, useState } from 'react';
import { normalizeProjectName } from './data/projects';
import './pages/AddProject.css';
import './EditSkillModal.css';
import './EditProjectModal.css';

function EditProjectModal({ project, projects, onClose, onSave }) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [tags, setTags] = useState((project.tags || []).join(', '));
  const [image, setImage] = useState(project.images?.[0] || '');
  const [imageName, setImageName] = useState('');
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

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(String(reader.result || ''));
      setImageName(file.name);
      setError('');
    };
    reader.onerror = () => {
      setError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim().replace(/\s+/g, ' ');
    if (!trimmedName) {
      setError('Please enter a project name.');
      return;
    }

    const key = normalizeProjectName(trimmedName);
    if (projects.some((item) => String(item.id) !== String(project.id) && normalizeProjectName(item.name) === key)) {
      setError('A project with that name already exists.');
      return;
    }

    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      setError('Please enter a project description.');
      return;
    }

    const trimmedImage = image.trim();
    if (!trimmedImage) {
      setError('Please provide a project image.');
      return;
    }

    const parsedTags = tags.split(',').map((tag) => tag.trim().replace(/\s+/g, ' ')).filter(Boolean);
    const extraImages = (project.images || []).slice(1);

    setSaving(true);
    const result = await onSave({
      id: project.id,
      name: trimmedName,
      description: trimmedDescription,
      tags: parsedTags,
      images: [trimmedImage, ...extraImages],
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
      <div className="skill-modal project-modal" role="dialog" aria-modal="true" aria-labelledby="editProjectTitle">
        <div className="skill-modal-header">
          <h2 id="editProjectTitle">Edit <span className="accent">Project</span></h2>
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
            <label htmlFor="editProjectName">Project Name</label>
            <input
              ref={nameInputRef}
              id="editProjectName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter the project name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="editProjectDescription">Description</label>
            <textarea
              id="editProjectDescription"
              rows="5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a short description about the project"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="editProjectTags">Technologies / Tags (comma separated)</label>
            <input
              id="editProjectTags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Python, Utility"
            />
          </div>

          <div className="form-field">
            <label htmlFor="editProjectImage">Image Path or URL</label>
            <input
              id="editProjectImage"
              type="text"
              value={image}
              onChange={(e) => {
                setImage(e.target.value);
                setImageName('');
              }}
              placeholder="/Screenshot.png or https://..."
              required
            />
            <input
              id="editProjectImageFile"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            {imageName && <p className="file-name">Selected: {imageName}</p>}
            {image.trim() && (
              <div className="image-preview">
                <img src={image.trim()} alt="Project preview" />
              </div>
            )}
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

export default EditProjectModal;
