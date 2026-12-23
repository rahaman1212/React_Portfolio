import http from 'node:http';
import { handleSkillsRequest } from './skillsApi.mjs';

const port = Number(process.env.PORT) || 3001;

http
  .createServer((req, res) => {
    handleSkillsRequest(req, res).then((handled) => {
      if (!handled) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Not found' }));
      }
    });
  })
  .listen(port, '127.0.0.1', () => {
    console.log(`Skills API listening at http://127.0.0.1:${port}`);
  });
