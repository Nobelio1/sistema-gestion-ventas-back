import { Controller, Post, Body, Get } from '@nestjs/common';
import { AuthService } from '../../../application/auth/auth.service';
import { LoginDto } from '../dtos/login.dto';
import { RegisterDto } from '../dtos/register.dto';
import { CreateUsuarioDto } from '../dtos/create-usuario.dto';
import { Public } from '../decorators/public.decorator';
import { Roles } from '../decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Public()
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.registrar(registerDto);
  }

  @Roles(RolUsuario.ADMIN)
  @Post('usuarios')
  async crearUsuario(@Body() dto: CreateUsuarioDto) {
    return this.authService.crearUsuarioComoAdmin(dto);
  }

  @Roles(RolUsuario.ADMIN)
  @Get('usuarios')
  async listarUsuarios() {
    return { data: await this.authService.listarUsuarios() };
  }
}
