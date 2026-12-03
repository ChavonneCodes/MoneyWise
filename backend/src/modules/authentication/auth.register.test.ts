import request from 'supertest';
import mongoose from 'mongoose';
import { app } from '../../app';
import { User } from '../users/user.model';

jest.setTimeout(20000);

const testUri = process.env.MONGODB_URI_TEST;
const valid = { name: 'Chavonne', email: 'Test@Example.com', password: 'Secret123' };

beforeAll(async () => {
  if (!testUri || testUri === process.env.MONGODB_URI) {
    throw new Error('Set MONGODB_URI_TEST to a separate test database');
  }
  await mongoose.connect(testUri);
  await User.init();
});

afterEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('POST /api/v1/auth/register', () => {
  it('creates a user and never returns the hash', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(valid);
    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe('test@example.com');
    expect(res.body.user).not.toHaveProperty('passwordHash');
  });

  it('stores a hash, not the password', async () => {
    await request(app).post('/api/v1/auth/register').send(valid);
    const stored = await User.findOne({ email: 'test@example.com' }).select('+passwordHash');
    expect(stored?.passwordHash).not.toBe(valid.password);
    expect(stored?.passwordHash.startsWith('$2')).toBe(true);
  });

  it('rejects a duplicate email, ignoring case', async () => {
    await request(app).post('/api/v1/auth/register').send(valid);
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ ...valid, email: 'TEST@example.com' });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('EMAIL_TAKEN');
  });

  it('rejects a short password', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({ ...valid, password: 'a1' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects an invalid email', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({ ...valid, email: 'nope' });
    expect(res.status).toBe(400);
  });

  it('rejects a missing body', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({});
    expect(res.status).toBe(400);
    expect(res.body.error.details.length).toBeGreaterThan(0);
  });
});