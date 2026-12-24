import request from 'supertest';
import { describe, expect, it } from 'vitest';

import app from '../src/app';

describe('POST /users', () => {
  it('devolve o name e o email recebidos no corpo', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: 'Paulo', email: 'paulo@exemplo.com' });

    expect(response.status).toBe(200);
    expect(response.type).toBe('application/json');
    expect(response.body).toEqual({
      name: 'Paulo',
      email: 'paulo@exemplo.com',
    });
  });

  it('ignora os outros campos do corpo', async () => {
    const response = await request(app).post('/users').send({
      name: 'Paulo',
      email: 'paulo@exemplo.com',
      password: '123',
      admin: true,
    });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      name: 'Paulo',
      email: 'paulo@exemplo.com',
    });
  });

  it('devolve só o campo que foi enviado', async () => {
    const response = await request(app).post('/users').send({ name: 'Paulo' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: 'Paulo' });
  });

  it('devolve os valores sem validar nem converter', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: 123, email: 'isto não é um e-mail' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: 123, email: 'isto não é um e-mail' });
  });

  it('responde um objeto vazio quando não há corpo', async () => {
    const response = await request(app).post('/users');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({});
  });

  it('responde um objeto vazio quando o corpo não é JSON', async () => {
    const response = await request(app)
      .post('/users')
      .type('form')
      .send('name=Paulo&email=paulo@exemplo.com');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({});
  });

  it('responde 400 quando o JSON é inválido', async () => {
    const response = await request(app)
      .post('/users')
      .set('Content-Type', 'application/json')
      .send('{"name": "Paulo"');

    expect(response.status).toBe(400);
  });
});

describe('rotas que não existem', () => {
  it('responde 404 para GET /users', async () => {
    const response = await request(app).get('/users');

    expect(response.status).toBe(404);
  });

  it('responde 404 para outro caminho', async () => {
    const response = await request(app).post('/outra-rota');

    expect(response.status).toBe(404);
  });
});
