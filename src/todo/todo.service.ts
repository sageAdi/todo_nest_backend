import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Todo } from '../generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TodoService {
  constructor(private prisma: PrismaService) {}
  async create(createTodoDto: Prisma.TodoCreateInput): Promise<Todo> {
    return this.prisma.todo.create({ data: createTodoDto });
  }

  async findAll(): Promise<Todo[]> {
    return await this.prisma.todo.findMany();
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.prisma.todo.findUnique({ where: { id } });
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }
    return todo;
  }

  async update(
    id: number,
    updateTodoDto: Prisma.TodoUpdateInput,
  ): Promise<Todo> {
    const todo = await this.prisma.todo.update({
      where: { id },
      data: updateTodoDto,
    });
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }
    return todo;
  }

  async remove(id: number): Promise<Todo> {
    const todo = await this.prisma.todo.findUnique({ where: { id } });
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }
    return await this.prisma.todo.delete({ where: { id } });
  }
}
