import { Module } from '@nestjs/common';
import { PrismaModule } from './db/prisma.module';
import { HospitalModule } from './hospital/hospital.module';
import { PatientsModule } from './patients/patients.module';
import { WorkersModule } from './workers/workers.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Module({
  imports: [PrismaModule, HospitalModule, PatientsModule, WorkersModule, AppointmentsModule],
})
export class AppModule {}
