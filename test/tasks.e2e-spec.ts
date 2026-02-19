import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { Task } from '../src/tasks/entities/task.entity';

describe('Tasks (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    dataSource = moduleFixture.get(DataSource);
  });

  beforeEach(async () => {
    await dataSource.getRepository(Task).clear();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /tasks doit créer une tâche et renvoyer 201', async () => {
    const payload = {
      title: 'Task e2e',
      description: 'Créée depuis test e2e',
    };

    const response = await request(app.getHttpServer())
      .post('/tasks')
      .send(payload)
      .expect(201);

    expect(response.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        title: payload.title,
        description: payload.description,
      }),
    );

    const savedTask = await dataSource.getRepository(Task).findOne({
      where: { id: response.body.id },
    });

    expect(savedTask).toBeTruthy();
    expect(savedTask?.title).toBe(payload.title);
  });
});