import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Historial } from './historial.entity';
import { CreateHistorialDto, UpdateHistorialDto } from './historial.dto';

@Injectable()
export class HistorialService {
  constructor(
    @InjectRepository(Historial)
    private readonly historialRepo: Repository<Historial>,
  ) {}

  findAll() { return this.historialRepo.find(); }

  async findOne(id: number) {
    const r = await this.historialRepo.findOneBy({ id });
    if (!r) throw new NotFoundException(`Registro #${id} no encontrado`);
    return r;
  }

  create(dto: CreateHistorialDto) {
    return this.historialRepo.save(this.historialRepo.create(dto));
  }

  async update(id: number, dto: UpdateHistorialDto) {
    const r = await this.findOne(id);
    Object.assign(r, dto);
    return this.historialRepo.save(r);
  }

  async remove(id: number) {
    await this.historialRepo.remove(await this.findOne(id));
    return { message: `Registro #${id} eliminado` };
  }
}