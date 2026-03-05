import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('DocuMind API (e2e)', () => {
  let app: INestApplication;
  let accessToken: string;
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'TestPassword123!',
    name: 'Test User',
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should register a new user', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `mutation { register(input: { email: "${testUser.email}", password: "${testUser.password}", name: "${testUser.name}" }) { accessToken userId } }`,
      })
      .expect(200);

    expect(res.body.data.register.accessToken).toBeDefined();
    expect(res.body.data.register.userId).toBeDefined();
    accessToken = res.body.data.register.accessToken;
  });

  it('should login with registered user', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `mutation { login(input: { email: "${testUser.email}", password: "${testUser.password}" }) { accessToken userId } }`,
      })
      .expect(200);

    expect(res.body.data.login.accessToken).toBeDefined();
  });

  it('should return current user via me query', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ query: '{ me { _id email name } }' })
      .expect(200);

    expect(res.body.data.me.email).toBe(testUser.email);
    expect(res.body.data.me.name).toBe(testUser.name);
  });

  it('should reject unauthenticated requests', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .send({ query: '{ me { _id email } }' })
      .expect(200);

    expect(res.body.errors).toBeDefined();
  });

  it('should create a document', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        query: `mutation { createDocument(input: { title: "Test Doc", content: "Test content for e2e" }) { _id title content } }`,
      })
      .expect(200);

    expect(res.body.data.createDocument.title).toBe('Test Doc');
    expect(res.body.data.createDocument.content).toBe('Test content for e2e');
  });

  it('should list documents', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ query: '{ documents { _id title } }' })
      .expect(200);

    expect(res.body.data.documents.length).toBeGreaterThan(0);
  });

  it('should create a collection', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        query: `mutation { createCollection(input: { name: "Test Collection", description: "E2E test", color: "#6366f1" }) { _id name description color } }`,
      })
      .expect(200);

    expect(res.body.data.createCollection.name).toBe('Test Collection');
    expect(res.body.data.createCollection.color).toBe('#6366f1');
  });

  it('should list collections', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ query: '{ collections { _id name } }' })
      .expect(200);

    expect(res.body.data.collections.length).toBeGreaterThan(0);
  });

  it('should reject login with wrong password', async () => {
    const res = await request(app.getHttpServer())
      .post('/graphql')
      .send({
        query: `mutation { login(input: { email: "${testUser.email}", password: "wrong" }) { accessToken } }`,
      })
      .expect(200);

    expect(res.body.errors).toBeDefined();
  });
});
