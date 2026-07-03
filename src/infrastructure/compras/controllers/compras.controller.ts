import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ComprasService } from '../../../application/compras/compras.service';
import { CreateCompraDto } from '../dtos/create-compra.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Roles(RolUsuario.ADMIN)
@Controller('compras')
export class ComprasController {
  constructor(private readonly comprasService: ComprasService) {}

  @Post()
  async registrarCompra(@Body() dto: CreateCompraDto) {
    const compra = await this.comprasService.registrarCompra(dto);
    return { mensaje: 'Compra registrada exitosamente', data: compra };
  }

  @Get()
  async listarCompras() {
    return { data: await this.comprasService.listarCompras() };
  }

  @Get(':id')
  async obtenerCompra(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.comprasService.obtenerCompra(id) };
  }

  @Get('proveedor/:idProveedor')
  async listarPorProveedor(@Param('idProveedor', ParseIntPipe) idProveedor: number) {
    return { data: await this.comprasService.listarComprasPorProveedor(idProveedor) };
  }
}
