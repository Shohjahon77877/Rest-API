import { IsDate, IsNotEmpty, IsNumber } from "class-validator";

export class CreateAppointmentDto {
    @IsDate()
    @IsNotEmpty()
    time: Date;

    @IsNumber()
    @IsNotEmpty()
    patientId: number;

    @IsNumber()
    @IsNotEmpty()
    workerId: number;
}
