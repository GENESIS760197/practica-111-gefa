import { IsInt, IsString, IsNumber, IsOptional, Min, Max, MaxLength, MinLength, IsPositive } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateHistorialDto {
  @ApiProperty({ example: 42 }) @IsInt() @IsPositive() alumnoId: number;
  @ApiProperty({ example: 'Matemáticas' }) @IsString() @MinLength(2) @MaxLength(100) materia: string;
  @ApiProperty({ example: 87.5 }) @IsNumber() @Min(0) @Max(100) calificacion: number;
  @ApiProperty({ example: '2024-1' }) @IsString() @MinLength(3) @MaxLength(20) periodo: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(255) observacion?: string;
}

export class UpdateHistorialDto extends PartialType(CreateHistorialDto) {}

export class ResponseHistorialDto {
  @ApiProperty() id: number;
  @ApiProperty() alumnoId: number;
  @ApiProperty() materia: string;
  @ApiProperty() calificacion: number;
  @ApiProperty() periodo: string;
  @ApiPropertyOptional() observacion?: string;
  @ApiProperty() creadoEn: Date;
}