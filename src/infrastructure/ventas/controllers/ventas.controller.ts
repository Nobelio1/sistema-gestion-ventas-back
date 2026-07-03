import { Controller, Post, Body, Get, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { VentasService } from '../../../application/ventas/ventas.service';
import { CreatePedidoDto } from '../dtos/create-pedido.dto';
import { UpdatePedidoDto } from '../dtos/update-pedido.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';
import { Usuario } from '../../../domain/usuario/usuario.entity';

@Controller('ventas')
export class VentasController {
  constructor(private readonly ventasService: VentasService) {}

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE)
  @Post()
  async registrarVenta(@Body() dto: CreatePedidoDto, @CurrentUser() usuario: Usuario) {
    const pedido = await this.ventasService.registrarVenta(dto, usuario);
    return { mensaje: 'Venta registrada exitosamente', data: pedido };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Get()
  async listarVentas() {
    return { data: await this.ventasService.listarVentas() };
  }

  @Roles(RolUsuario.CLIENTE)
  @Get('mis-pedidos')
  async misPedidos(@CurrentUser() usuario: Usuario) {
    return { data: await this.ventasService.listarMisPedidos(usuario.idUsuario) };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Get(':id')
  async obtenerVenta(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.ventasService.obtenerVenta(id) };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Patch(':id/estado')
  async actualizarEstado(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePedidoDto) {
    const pedido = await this.ventasService.actualizarEstadoPedido(id, dto.estadoPedido, dto.estadoPago);
    return { mensaje: 'Estado actualizado exitosamente', data: pedido };
  }
}
