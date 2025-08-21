import {
  IsString,
  IsOptional,
  IsEmail,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../enums/user-role.enum';

export class CreateUserDto {
  @ApiProperty({
    description: 'First name of the user',
    required: false,
    example: 'Yovan',
  })
  @IsOptional()
  @IsString()
  @MaxLength(75)
  frist_name: string;

  @ApiProperty({
    description: 'Last name of the user',
    required: false,
    example: 'Enovore',
  })
  @IsOptional()
  @IsString()
  @MaxLength(75)
  last_name: string;

  @ApiProperty({
    description: 'Email address',
    required: true,
    example: 'yovan@example.com',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({
    description: 'Password for user login',
    required: true,
    example: 'mySecret123',
  })
  @IsOptional()
  @IsString()
  @MaxLength(45)
  password: string;

  @ApiProperty({
    description: 'Cellphone number',
    required: true,
    example: '+59170000000',
  })
  @IsOptional()
  @IsString()
  @MaxLength(45)
  cellphone: string;

  @ApiProperty({
    description: 'Address of the user',
    required: false,
    example: 'Av. Siempre Viva 742',
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  address: string;

  @ApiProperty({
    description: 'User role',
    enum: UserRole,
    default: UserRole.USER,
    required: false,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
