import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserDto, LoginUserDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: CreateUserDto) {
    const existe = await this.userRepo.findOneBy({ email: dto.email });
    if (existe) throw new ConflictException('Correo duplicado en base de datos');

    const hash = await bcrypt.hash(dto.password, 10);
    const usuario = this.userRepo.create({ name: dto.name, email: dto.email, password: hash });
    const guardado = await this.userRepo.save(usuario);

    return { id: guardado.id, name: guardado.name, email: guardado.email };
  }

  async login(dto: LoginUserDto) {
    const usuario = await this.userRepo.findOneBy({ email: dto.email });
    if (!usuario) throw new UnauthorizedException('Credenciales inválidas');

    const valido = await bcrypt.compare(dto.password, usuario.password);
    if (!valido) throw new UnauthorizedException('Credenciales inválidas');

    const payload = { sub: usuario.id, email: usuario.email };
    return { access_token: this.jwtService.sign(payload) };
  }
}
