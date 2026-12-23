import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { skillsPlugin } from './server/skillsApi.mjs'
import { projectsPlugin } from './server/projectsApi.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), skillsPlugin(), projectsPlugin()],
})
