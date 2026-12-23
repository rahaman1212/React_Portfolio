import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultProjects, normalizeProjectName } from '../src/data/projects.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(__dirname, 'projects.json');
const seedProjects = defaultProjects.map((project) => ({ ...project }));

let writeQueue = Promise.resolve();

function writeProjects(projects) {
  const payload = `${JSON.stringify({ version: 1, projects }, null, 2)}\n`;
  const task = writeQueue.then(async () => {
    const tempFile = `${dataFile}.tmp`;
    await fs.writeFile(tempFile, payload, 'utf8');
    await fs.rename(tempFile, dataFile);
  });
  writeQueue = task.catch(() => {});
  return task;
}

async function readProjects() {
  let raw;
  try {
    raw = await fs.readFile(dataFile, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeProjects(seedProjects);
      return seedProjects.map((project) => ({ ...project }));
    }
    throw error;
  }

  const parsed = JSON.parse(raw);
  if (parsed && Array.isArray(parsed.projects)) {
    return parsed.projects;
  }
  throw new Error('Invalid projects file');
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 8 * 1024 * 1024) {
        reject(new Error('Request too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function cleanText(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

function cleanImages(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item ?? '').trim())
    .filter(Boolean);
}

function cleanTags(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item ?? '').trim().replace(/\s+/g, ' '))
    .filter(Boolean);
}

function validateFields(input, fallback = {}) {
  const name = cleanText(input?.name);
  if (!name) return { error: 'Please enter a project name.' };

  const description = String(input?.description ?? '').trim();
  if (!description) return { error: 'Please enter a project description.' };

  const images = input?.images !== undefined
    ? cleanImages(input.images)
    : cleanImages(fallback.images);
  if (!images.length) return { error: 'Please provide a project image.' };

  const tags = input?.tags !== undefined
    ? cleanTags(input.tags)
    : cleanTags(fallback.tags);

  return { name, description, images, tags: tags.length ? tags : ['Project'] };
}

export async function handleProjectsRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname !== '/api/projects') return false;

  try {
    if (req.method === 'GET') {
      const projects = await readProjects();
      sendJson(res, 200, { projects });
      return true;
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const raw = await readBody(req);
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' });
        return true;
      }

      const projects = await readProjects();
      let index = -1;
      if (req.method === 'PUT') {
        const id = url.searchParams.get('id');
        index = projects.findIndex((project) => String(project.id) === String(id));
        if (index === -1) {
          sendJson(res, 404, { error: 'Project not found.' });
          return true;
        }
      }

      const fields = validateFields(input, projects[index] || {});
      if (fields.error) {
        sendJson(res, 400, { error: fields.error });
        return true;
      }

      const key = normalizeProjectName(fields.name);
      if (projects.some((project, i) => i !== index && normalizeProjectName(project.name) === key)) {
        sendJson(res, 400, { error: 'A project with that name already exists.' });
        return true;
      }

      let project;
      let next;
      if (req.method === 'POST') {
        project = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          ...fields,
          custom: true,
        };
        next = [...projects, project];
      } else {
        project = { ...projects[index], ...fields };
        next = [...projects];
        next[index] = project;
      }

      await writeProjects(next);
      sendJson(res, req.method === 'POST' ? 201 : 200, { project, projects: next });
      return true;
    }

    sendJson(res, 405, { error: 'Method not allowed' });
    return true;
  } catch (error) {
    console.error('Projects API error:', error);
    sendJson(res, 500, { error: 'Could not save projects. Please try again.' });
    return true;
  }
}

export function projectsPlugin() {
  const middleware = (req, res, next) => {
    handleProjectsRequest(req, res).then((handled) => {
      if (!handled) next();
    });
  };

  return {
    name: 'projects-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
