import express from 'express';

const app = express();

app.use(express.json());

app.get('/health', (_request, response) => {
  response.status(200).json({ ok: true });
});
app.post('/students', (request, response) => {
  const name = request.body?.name;

  if (typeof name !== 'string' || name.trim() === '') {
    response.status(400).json({ error: 'name is required' });
    return;
  }

  response.status(201).json({ name });
});
app.use((_request, response) => {
  response.status(404).json({ error: 'Unknown route' });
});
export default app;