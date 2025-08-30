import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { UpdateWorkerDto } from './dto/update-worker.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class WorkersService {
  constructor(private prisma: PrismaService) { }

  async create(data: CreateWorkerDto) {
    const newWorker = await this.prisma.workers.create({ data });
    return newWorker;
  }

  async findAll() {
    const workers = await this.prisma.workers.findMany({
      select: {
        id: true, full_name: true, email: true, role: true,
        Hospital: { select: { name: true, address: true, email: true }, },
        Appointments: {
          select: {
            id: true, time: true,
            Patient: { select: { full_name: true, age: true, phone_number: true } }
          }
        }
      }
    });
    return workers;
  }

  async findOne(id: number) {
    const worker = await this.prisma.workers.findUnique({
      where: { id },
      select: {
        id: true, full_name: true, email: true, role: true,
        Hospital: { select: { name: true, address: true, email: true }, },
        Appointments: {
          select: {
            time: true,
            Patient: { select: { full_name: true, age: true, phone_number: true } }
          }
        }
      }
    });
    if (!worker) {
      throw new NotFoundException(`Worker by id: ${id} not found`);
    }
    return worker;
  }

  async update(id: number, data: UpdateWorkerDto) {
    const updateWorker = await this.prisma.workers.update({
      where: { id },
      data
    });
    return updateWorker
  }

  async remove(id: number) {
    const deleteWorker = await this.prisma.workers.delete({ where: { id } });
    return deleteWorker;
  }
}
