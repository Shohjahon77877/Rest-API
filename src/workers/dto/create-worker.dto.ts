import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';
import { Roles } from 'generated/prisma';

export class CreateWorkerDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsEnum(Roles)
  @IsNotEmpty()
  role: Roles;

  @IsNumber()
  @IsNotEmpty()
  hospitalId: number;
}
