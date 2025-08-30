import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) { };

  async create(data: CreateAppointmentDto) {
    const newAppointment = await this.prisma.appointments.create({ data });
    return newAppointment
  }

  async findAll() {
    const appointments = await this.prisma.appointments.findMany({
      select: {
        id: true, time: true,
        Worker: { select: { id: true, full_name: true, email: true, role: true } },
        Patient: { select: { id: true, full_name: true, age: true, phone_number: true } },
      }
    });
    return appointments;
  }

  async findOne(id: number) {
    const appointment = await this.prisma.appointments.findUnique({
      where: { id },
      select: {
        id: true, time: true,
        Worker: { select: { id: true, full_name: true, email: true, role: true } },
        Patient: { select: { id: true, full_name: true, age: true, phone_number: true } },
      }
    })
    if (!appointment) {
      throw new NotFoundException(`Appointment by id: ${id} not found`);
    }
    return appointment;
  }

  async update(id: number, data: UpdateAppointmentDto) {
    const updateAppointment = await this.prisma.appointments.update({
      where: { id },
      data
    })
    return updateAppointment;
  }

  async remove(id: number) {
    const deleteAppoinment = await this.prisma.appointments.delete({ where: { id } })
    return deleteAppoinment;
  }
}
