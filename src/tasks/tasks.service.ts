import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { TaskStatus } from './enums/task-status.enum';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private currentId = 1;

  create(createTaskDto: CreateTaskDto): Task {
    const now = new Date();

    const task: Task = {
      id: this.currentId++,
      title: createTaskDto.title,
      description: createTaskDto.description,
      status: createTaskDto.status ?? TaskStatus.TODO,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((item) => item.id === id);

    if (!task) {
      throw new NotFoundException(`Tâche avec id ${id} non trouvée`);
    }

    return task;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);

    task.title = updateTaskDto.title ?? task.title;
    task.description = updateTaskDto.description ?? task.description;
    task.status = updateTaskDto.status ?? task.status;
    task.updatedAt = new Date();

    return task;
  }

  remove(id: number): { message: string } {
    this.findOne(id); // Vérifie que la tâche existe, sinon NotFoundException est levée
    this.tasks = this.tasks.filter((item) => item.id !== id);
    return { message: `Tâche avec id ${id} supprimée` };
  }
}
