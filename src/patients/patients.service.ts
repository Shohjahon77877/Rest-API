import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) { }

  async create(data: CreatePatientDto) {
    const newPatient = await this.prisma.patients.create({ data });
    return newPatient;
  }

  async findAll() {
    const patients = await this.prisma.patients.findMany({
      select: {
        id: true, full_name: true, age: true, phone_number: true,
        Appointments: {
          select: {
            id: true, time: true,
            Worker: { select: { full_name: true, email: true, role: true } }
          }
        },
      }
    });
    return patients;
  }

  async findOne(id: number) {
    const patient = await this.prisma.patients.findUnique({
      where: { id },
      select: {
        id: true, full_name: true, age: true, phone_number: true,
        Appointments: {
          select: {
            id: true, time: true,
            Worker: { select: { full_name: true, email: true, role: true } }
          }
        },
      }
    });
    if (!patient) {
      throw new NotFoundException(`Patient by id: ${id} not found`);
    }
    return patient;
  }

  async update(id: number, data: UpdatePatientDto) {
    const updatePatient = await this.prisma.patients.update({
      where: { id },
      data,
    });
    return updatePatient;
  }

  async remove(id: number) {
    const deletePatient = this.prisma.patients.delete({ where: { id } });
    return deletePatient;
  }
}
