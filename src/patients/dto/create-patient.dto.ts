import { IsNotEmpty, IsNumber, IsPhoneNumber, IsString } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsNumber()
  @IsNotEmpty()
  age: number;

  @IsString()
  @IsPhoneNumber('UZ')
  @IsNotEmpty()
  phone_number: string;
}
