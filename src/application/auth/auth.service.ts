import { Injectable, Inject, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { USUARIO_REPOSITORY } from '../../domain/usuario/usuario.repository.interface';
import type { UsuarioRepositoryInterface } from '../../domain/usuario/usuario.repository.interface';
import { LoginDto } from '../../infrastructure/auth/dtos/login.dto';
import { RegisterDto } from '../../infrastructure/auth/dtos/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly usuarioRepository: UsuarioRepositoryInterface,
    private readonly jwtService: JwtService,
  ) {}

  async registrar(registerDto: RegisterDto) {
    const existeUsuario = await this.usuarioRepository.buscarPorNombreUsuario(registerDto.nombreUsuario);
    if (existeUsuario) {
      throw new BadRequestException('El nombre de usuario ya está en uso');
    }

    const salt = await bcrypt.genSalt();
    const hashContrasena = await bcrypt.hash(registerDto.contrasena, salt);

    const usuario = await this.usuarioRepository.crearUsuario({
      ...registerDto,
      hashContrasena,
    });

    return {
      mensaje: 'Usuario registrado exitosamente',
      usuarioId: usuario.idUsuario,
    };
  }

  async login(loginDto: LoginDto) {
    const usuario = await this.usuarioRepository.buscarPorNombreUsuario(loginDto.nombreUsuario);

    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const contrasenaValida = await bcrypt.compare(loginDto.contrasena, usuario.hashContrasena);

    if (!contrasenaValida) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { sub: usuario.idUsuario, nombreUsuario: usuario.nombreUsuario, rol: usuario.rol };

    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        idUsuario: usuario.idUsuario,
        nombreUsuario: usuario.nombreUsuario,
        rol: usuario.rol,
      },
    };
  }

  async listarUsuarios() {
    return await this.usuarioRepository.listarUsuarios();
  }
}
