import express from 'express';

const app = express();

app.use(express.json());

app.get('/health', (_request, response) => {
  response.status(200).json({ ok: true });
});
app.post('/students', (request, response) => {
  response.status(201).json({ name: request.body.name });
});
export default app;