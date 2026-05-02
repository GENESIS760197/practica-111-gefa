import { Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { HistorialService } from './historial.service';
import { CreateHistorialDto, UpdateHistorialDto, ResponseHistorialDto } from './historial.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Historial')
@Controller('historial')
export class HistorialController {
  constructor(private readonly historialService: HistorialService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los registros' })
  @ApiResponse({ status: 200, type: [ResponseHistorialDto] })
  findAll() { return this.historialService.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un registro por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.historialService.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Crear registro (requiere JWT)' })
  create(@Body() dto: CreateHistorialDto) { return this.historialService.create(dto); }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Actualizar registro (requiere JWT)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateHistorialDto) {
    return this.historialService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Eliminar registro (requiere JWT)' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.historialService.remove(id); }
}