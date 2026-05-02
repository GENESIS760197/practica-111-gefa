import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail({}, { message: 'email no válido' })
  email: string;

  @ApiProperty({ example: 'miPassword123' })
  @IsString()
  @MinLength(8, { message: 'password debe tener al menos 8 caracteres' })
  password: string;
}

export class LoginUserDto {
  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail({}, { message: 'email no válido' })
  email: string;

  @ApiProperty({ example: 'miPassword123' })
  @IsString()
  @MinLength(8)
  password: string;
}

export class ResponseUserDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Juan Pérez' })
  name: string;

  @ApiProperty({ example: 'juan@example.com' })
  email: string;
}

export class ResponseTokenDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  access_token: string;
}