import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { TasksService } from './tasks.service';
import { TaskStatus } from './enums/task-status.enum';

describe('TasksService', () => {
  let service: TasksService;
  let repository: jest.Mocked<Repository<Task>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    repository = module.get(getRepositoryToken(Task));
  });

  it('create() doit créer et sauvegarder une tâche', async () => {
    const dto = {
      title: 'Écrire des tests',
      description: 'Unit test du service',
      status: TaskStatus.TODO,
    };

    const entity = {
      id: 1,
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Task;

    repository.create.mockReturnValue(entity);
    repository.save.mockResolvedValue(entity);

    const result = await service.create(dto);

    expect(repository.create).toHaveBeenCalledWith({
      title: dto.title,
      description: dto.description,
      status: dto.status,
    });
    expect(repository.save).toHaveBeenCalledWith(entity);
    expect(result).toEqual(entity);
  });
});