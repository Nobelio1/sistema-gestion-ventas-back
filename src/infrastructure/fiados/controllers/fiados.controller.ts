import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { FiadosService } from '../../../application/fiados/fiados.service';
import { CreateCuentaDto } from '../dtos/create-cuenta.dto';
import { CreateAbonoDto } from '../dtos/create-abono.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
@Controller('fiados')
export class FiadosController {
  constructor(private readonly fiadosService: FiadosService) {}

  @Post('cuentas')
  async crearCuenta(@Body() dto: CreateCuentaDto) {
    const cuenta = await this.fiadosService.crearCuenta(dto);
    return { mensaje: 'Cuenta por cobrar creada exitosamente', data: cuenta };
  }

  @Get('cuentas')
  async listarCuentas() {
    return { data: await this.fiadosService.listarCuentas() };
  }

  @Get('cuentas/cliente/:idCliente')
  async obtenerCuentasPorCliente(@Param('idCliente', ParseIntPipe) idCliente: number) {
    return { data: await this.fiadosService.obtenerCuentasPorCliente(idCliente) };
  }

  @Post('abonos')
  async registrarAbono(@Body() dto: CreateAbonoDto) {
    const abono = await this.fiadosService.registrarAbono(dto);
    return { mensaje: 'Abono registrado exitosamente', data: abono };
  }

  @Get('abonos/cuenta/:idCuenta')
  async listarAbonosPorCuenta(@Param('idCuenta', ParseIntPipe) idCuenta: number) {
    return { data: await this.fiadosService.listarAbonosPorCuenta(idCuenta) };
  }
}
