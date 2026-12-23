import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultSkills, skillLabels, normalizeSkillName, labelFromLevel } from '../src/data/skills.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(__dirname, 'skills.json');
const seedSkills = defaultSkills.map((skill) => ({ ...skill }));

let writeQueue = Promise.resolve();

function writeSkills(skills) {
  const payload = `${JSON.stringify({ version: 1, skills }, null, 2)}\n`;
  const task = writeQueue.then(async () => {
    const tempFile = `${dataFile}.tmp`;
    await fs.writeFile(tempFile, payload, 'utf8');
    await fs.rename(tempFile, dataFile);
  });
  writeQueue = task.catch(() => {});
  return task;
}

async function readSkills() {
  let raw;
  try {
    raw = await fs.readFile(dataFile, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeSkills(seedSkills);
      return seedSkills.map((skill) => ({ ...skill }));
    }
    throw error;
  }

  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const migrated = [...seedSkills, ...parsed.filter((item) => item && typeof item === 'object')];
    await writeSkills(migrated);
    return migrated;
  }
  if (parsed && Array.isArray(parsed.skills)) {
    return parsed.skills;
  }
  throw new Error('Invalid skills file');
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
      if (body.length > 64 * 1024) {
        reject(new Error('Request too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function cleanName(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

function parsePercentage(value) {
  const raw = String(value ?? '').trim();
  if (!/^\d+$/.test(raw)) return null;
  const number = Number(raw);
  return number >= 0 && number <= 100 ? number : null;
}

export async function handleSkillsRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname !== '/api/skills') return false;

  try {
    if (req.method === 'GET') {
      const skills = await readSkills();
      sendJson(res, 200, { skills });
      return true;
    }

    if (req.method === 'POST') {
      const raw = await readBody(req);
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' });
        return true;
      }

      const name = cleanName(input?.name);
      if (!name) {
        sendJson(res, 400, { error: 'Please enter a skill name.' });
        return true;
      }

      const skills = await readSkills();
      const key = normalizeSkillName(name);
      if (skills.some((skill) => normalizeSkillName(skill.name) === key)) {
        sendJson(res, 400, { error: 'That skill already exists.' });
        return true;
      }

      const level = parsePercentage(input?.level);
      if (level === null) {
        sendJson(res, 400, { error: 'Percentage must be a whole number from 0 to 100.' });
        return true;
      }

      const label = skillLabels.includes(input?.label)
        ? input.label
        : labelFromLevel(level);
      const icon = String(input?.icon ?? '').trim().slice(0, 8) || '✨';

      const skill = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        level,
        label,
        icon,
        custom: true,
      };

      const next = [...skills, skill];
      await writeSkills(next);
      sendJson(res, 201, { skill, skills: next });
      return true;
    }

    if (req.method === 'PUT') {
      const id = url.searchParams.get('id');
      const raw = await readBody(req);
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        sendJson(res, 400, { error: 'Invalid request body.' });
        return true;
      }

      const skills = await readSkills();
      const index = skills.findIndex((skill) => skill.id === id);
      if (index === -1) {
        sendJson(res, 404, { error: 'Skill not found.' });
        return true;
      }

      const name = cleanName(input?.name);
      if (!name) {
        sendJson(res, 400, { error: 'Please enter a skill name.' });
        return true;
      }

      const key = normalizeSkillName(name);
      if (skills.some((skill, i) => i !== index && normalizeSkillName(skill.name) === key)) {
        sendJson(res, 400, { error: 'That skill already exists.' });
        return true;
      }

      const level = parsePercentage(input?.level);
      if (level === null) {
        sendJson(res, 400, { error: 'Percentage must be a whole number from 0 to 100.' });
        return true;
      }

      if (!skillLabels.includes(input?.label)) {
        sendJson(res, 400, { error: 'Please choose a valid level.' });
        return true;
      }

      const existing = skills[index];
      const updated = {
        ...existing,
        name,
        level,
        label: input.label,
        icon: String(input?.icon ?? existing.icon ?? '').trim().slice(0, 8) || '✨',
      };
      const next = [...skills];
      next[index] = updated;
      await writeSkills(next);
      sendJson(res, 200, { skill: updated, skills: next });
      return true;
    }

    if (req.method === 'DELETE') {
      const id = url.searchParams.get('id');
      const skills = await readSkills();
      const existing = skills.find((skill) => skill.id === id);
      if (!existing || !existing.custom) {
        sendJson(res, 404, { error: 'Skill not found.' });
        return true;
      }
      const next = skills.filter((skill) => skill.id !== id);
      await writeSkills(next);
      sendJson(res, 200, { skills: next });
      return true;
    }

    sendJson(res, 405, { error: 'Method not allowed' });
    return true;
  } catch (error) {
    console.error('Skills API error:', error);
    sendJson(res, 500, { error: 'Could not save skills. Please try again.' });
    return true;
  }
}

export function skillsPlugin() {
  const middleware = (req, res, next) => {
    handleSkillsRequest(req, res).then((handled) => {
      if (!handled) next();
    });
  };

  return {
    name: 'skills-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
