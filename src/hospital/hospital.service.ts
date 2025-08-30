import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class HospitalService {
  constructor(private prisma: PrismaService) { }

  async create(data: CreateHospitalDto) {
    const newHospital = await this.prisma.hospital.create({ data });
    return newHospital;
  }

  async findAll() {
    const hospitals = await this.prisma.hospital.findMany({ include: { workers: true } });
    return hospitals;
  }

  async findOne(id: number) {
    const hospital = await this.prisma.hospital.findUnique({
      where: { id }, include: { workers: true }
    });
    if (!hospital) {
      throw new NotFoundException(`Hospital by id: ${id} not found`);
    }
    return hospital;
  }

  async update(id: number, data: UpdateHospitalDto) {
    const updateHospital = await this.prisma.hospital.update({
      where: { id },
      data,
    });
    if (!updateHospital) {
      throw new NotFoundException(`Hospital by id: ${id} not found`);
    }

    return updateHospital;
  }

  async remove(id: number) {
    const deleteHospital = await this.prisma.hospital.delete({ where: { id } });
    return deleteHospital;
  }
}
