import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.jsx'
import AddProject from './pages/AddProject.jsx'
import AddSkill from './pages/AddSkill.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/add-project" element={<AddProject />} />
        <Route path="/add-skill" element={<AddSkill />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
