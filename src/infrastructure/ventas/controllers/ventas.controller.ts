import { Controller, Post, Body, Get, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { VentasService } from '../../../application/ventas/ventas.service';
import { CreatePedidoDto } from '../dtos/create-pedido.dto';
import { UpdatePedidoDto } from '../dtos/update-pedido.dto';

@Controller('ventas')
export class VentasController {
  constructor(private readonly ventasService: VentasService) {}

  @Post()
  async registrarVenta(@Body() dto: CreatePedidoDto) {
    const pedido = await this.ventasService.registrarVenta(dto);
    return { mensaje: 'Venta registrada exitosamente', data: pedido };
  }

  @Get()
  async listarVentas() {
    return { data: await this.ventasService.listarVentas() };
  }

  @Get(':id')
  async obtenerVenta(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.ventasService.obtenerVenta(id) };
  }

  @Patch(':id/estado')
  async actualizarEstado(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePedidoDto) {
    const pedido = await this.ventasService.actualizarEstadoPedido(id, dto.estadoPedido, dto.estadoPago);
    return { mensaje: 'Estado actualizado exitosamente', data: pedido };
  }
}
