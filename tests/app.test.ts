import { describe, it, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app';

describe('GET /health', () => {
  it('should return 200 and ok true', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });
});
describe('POST /students', () => {
  it('should return 201 and the name when the name is valid', async () => {
    const response = await request(app).post('/students').send({ name: 'Ada' });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({ name: 'Ada' });
  });
   it('should return 400 when the name is missing', async () => {
    const response = await request(app).post('/students').send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'name is required' });
  });
});
describe('Unknown route', () => {
  it('should return 404 with an error message', async () => {
    const response = await request(app).get('/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Unknown route' });
  });
});