import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('historial')
export class Historial {
  @ApiProperty() @PrimaryGeneratedColumn() id: number;
  @ApiProperty({ example: 42 }) @Column() alumnoId: number;
  @ApiProperty({ example: 'Matemáticas' }) @Column({ length: 100 }) materia: string;
  @ApiProperty({ example: 87.5 }) @Column('decimal', { precision: 5, scale: 2 }) calificacion: number;
  @ApiProperty({ example: '2024-1' }) @Column({ length: 20 }) periodo: string;
  @ApiPropertyOptional() @Column({ length: 255, nullable: true }) observacion?: string;
  @ApiProperty() @CreateDateColumn() creadoEn: Date;
}