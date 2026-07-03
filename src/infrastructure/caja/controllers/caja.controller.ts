import { Controller, Post, Body, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { CajaService } from '../../../application/caja/caja.service';
import { AbrirSesionDto } from '../dtos/abrir-sesion.dto';
import { CerrarSesionDto } from '../dtos/cerrar-sesion.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
@Controller('caja')
export class CajaController {
  constructor(private readonly cajaService: CajaService) {}

  @Post('sesiones/abrir')
  async abrirSesion(@Body() dto: AbrirSesionDto) {
    const sesion = await this.cajaService.abrirSesion(dto);
    return { mensaje: 'Sesión de caja abierta exitosamente', data: sesion };
  }

  @Post('sesiones/:id/cerrar')
  async cerrarSesion(@Param('id', ParseIntPipe) id: number, @Body() dto: CerrarSesionDto) {
    const sesion = await this.cajaService.cerrarSesion(id, dto);
    return { mensaje: 'Sesión de caja cerrada exitosamente', data: sesion };
  }

  @Get('sesiones')
  async obtenerHistorial(@Query('idUsuario') idUsuario?: string) {
    const id = idUsuario ? Number(idUsuario) : undefined;
    return { data: await this.cajaService.obtenerHistorial(id) };
  }

  @Get('sesiones/activa/:idUsuario')
  async obtenerSesionActiva(@Param('idUsuario', ParseIntPipe) idUsuario: number) {
    return { data: await this.cajaService.obtenerSesionAbierta(idUsuario) };
  }
}
