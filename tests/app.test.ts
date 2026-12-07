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