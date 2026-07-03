import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseIntPipe,
  Query,
  Put,
  BadRequestException,
} from '@nestjs/common';
import { InventarioService } from '../../../application/inventario/inventario.service';
import { CreateProductoDto } from '../dtos/create-producto.dto';
import { UpdateProductoDto } from '../dtos/update-producto.dto';
import { CreateMovimientoDto } from '../dtos/create-movimiento.dto';
import { CreateLoteDto } from '../dtos/create-lote.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { RolUsuario } from '../../../domain/usuario/rol-usuario.enum';

@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Roles(RolUsuario.ADMIN)
  @Post('productos')
  async crearProducto(@Body() dto: CreateProductoDto) {
    const producto = await this.inventarioService.crearProducto(dto);
    return { mensaje: 'Producto creado exitosamente', data: producto };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE)
  @Get('productos')
  async listarProductos(
    @Query('nombre') nombre?: string,
    @Query('sku') sku?: string,
    @Query('categoria') categoria?: string,
  ) {
    const idCategoria = categoria ? Number(categoria) : undefined;
    if (categoria && Number.isNaN(idCategoria)) {
      throw new BadRequestException('El parámetro categoria debe ser numérico');
    }
    const productos = await this.inventarioService.listarProductos({
      nombre: nombre?.trim() || undefined,
      sku: sku?.trim() || undefined,
      idCategoria,
    });
    return { data: productos };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE)
  @Get('productos/:id')
  async obtenerProducto(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.inventarioService.obtenerProducto(id) };
  }

  @Roles(RolUsuario.ADMIN)
  @Put('productos/:id')
  async editarProducto(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductoDto) {
    const producto = await this.inventarioService.editarProducto(id, dto);
    return { mensaje: 'Producto actualizado exitosamente', data: producto };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE)
  @Get('categorias/select')
  async listarCategoriasSelect() {
    return { data: await this.inventarioService.listarCategoriasSelect() };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO, RolUsuario.CLIENTE)
  @Get('categorias')
  async listarCategorias() {
    return { data: await this.inventarioService.listarCategorias() };
  }

  @Roles(RolUsuario.ADMIN)
  @Post('movimientos')
  async registrarMovimiento(@Body() dto: CreateMovimientoDto) {
    const movimiento = await this.inventarioService.registrarMovimiento(dto);
    return { mensaje: 'Movimiento registrado exitosamente', data: movimiento };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Get('movimientos')
  async listarMovimientos() {
    return { data: await this.inventarioService.listarMovimientos() };
  }

  @Roles(RolUsuario.ADMIN)
  @Post('lotes')
  async registrarLote(@Body() dto: CreateLoteDto) {
    const lote = await this.inventarioService.registrarLote(dto);
    return { mensaje: 'Lote registrado exitosamente', data: lote };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Get('lotes/producto/:id')
  async listarLotesPorProducto(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.inventarioService.listarLotesPorProducto(id) };
  }

  @Roles(RolUsuario.ADMIN, RolUsuario.CAJERO)
  @Get('lotes/proximos-a-vencer')
  async lotesProximosAVencer(@Query('dias') dias?: string) {
    const diasLimite = dias ? Number(dias) : 30;
    return { data: await this.inventarioService.lotesProximosAVencer(diasLimite) };
  }
}
