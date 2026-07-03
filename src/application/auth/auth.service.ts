import { Injectable, Inject, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { USUARIO_REPOSITORY } from '../../domain/usuario/usuario.repository.interface';
import type { UsuarioRepositoryInterface } from '../../domain/usuario/usuario.repository.interface';
import { RolUsuario } from '../../domain/usuario/rol-usuario.enum';
import { LoginDto } from '../../infrastructure/auth/dtos/login.dto';
import { RegisterDto } from '../../infrastructure/auth/dtos/register.dto';
import { CreateUsuarioDto } from '../../infrastructure/auth/dtos/create-usuario.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject(USUARIO_REPOSITORY)
    private readonly usuarioRepository: UsuarioRepositoryInterface,
    private readonly jwtService: JwtService,
  ) {}

  private async crearUsuarioConRol(
    datos: { nombreUsuario: string; contrasena: string; correo: string; nombres?: string; apellidos?: string },
    rol: RolUsuario,
  ) {
    const existeUsuario = await this.usuarioRepository.buscarPorNombreUsuario(datos.nombreUsuario);
    if (existeUsuario) {
      throw new BadRequestException('El nombre de usuario ya está en uso');
    }

    const salt = await bcrypt.genSalt();
    const hashContrasena = await bcrypt.hash(datos.contrasena, salt);

    const usuario = await this.usuarioRepository.crearUsuario({
      nombreUsuario: datos.nombreUsuario,
      correo: datos.correo,
      nombres: datos.nombres,
      apellidos: datos.apellidos,
      hashContrasena,
      rol,
    });

    return {
      mensaje: 'Usuario registrado exitosamente',
      usuarioId: usuario.idUsuario,
    };
  }

  async registrar(registerDto: RegisterDto) {
    return this.crearUsuarioConRol(registerDto, RolUsuario.CLIENTE);
  }

  async crearUsuarioComoAdmin(dto: CreateUsuarioDto) {
    return this.crearUsuarioConRol(dto, dto.rol);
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
