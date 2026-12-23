import http from 'node:http';
import { handleSkillsRequest } from './skillsApi.mjs';
import { handleProjectsRequest } from './projectsApi.mjs';

const port = Number(process.env.PORT) || 3001;

http
  .createServer(async (req, res) => {
    const handled = await handleSkillsRequest(req, res);
    if (!handled) {
      const projectsHandled = await handleProjectsRequest(req, res);
      if (!projectsHandled) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Not found' }));
      }
    }
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Portfolio API listening at http://127.0.0.1:${port}`);
  });
