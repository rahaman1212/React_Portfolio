import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './AddProject.css';

function AddProject() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageData, setImageData] = useState('');
  const [imageName, setImageName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setImageData('');
      setImageName('');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageData(String(reader.result || ''));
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

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedDesc || !imageData) {
      setError('Please fill in all fields and choose an image.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          description: trimmedDesc,
          images: [imageData],
          tags: ['Custom'],
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not save the project. Please try again.');
        setSaving(false);
        return;
      }
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch {
      setError('Could not save the project. Make sure the server is running and try again.');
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
          <p className="section-kicker">New Project</p>
          <h1 className="section-title">Add a <span className="accent">Project</span></h1>
          <p className="section-subtitle">
            Fill in the details below to add a new project to your portfolio.
          </p>
          <div className="section-divider" aria-hidden="true" />

          <form className="add-project-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="projectName">Project Name</label>
              <input
                id="projectName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter the project name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="projectImage">Project Image</label>
              <input
                id="projectImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
              />
              {imageName && <p className="file-name">Selected: {imageName}</p>}
              {imageData && (
                <div className="image-preview">
                  <img src={imageData} alt="Project preview" />
                </div>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="projectDescription">Project Description</label>
              <textarea
                id="projectDescription"
                rows="5"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a short description about the project"
                required
              />
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Submit'}
              </button>
              <Link to="/" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddProject;
