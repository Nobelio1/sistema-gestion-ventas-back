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

@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Post('productos')
  async crearProducto(@Body() dto: CreateProductoDto) {
    const producto = await this.inventarioService.crearProducto(dto);
    return { mensaje: 'Producto creado exitosamente', data: producto };
  }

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

  @Get('productos/:id')
  async obtenerProducto(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.inventarioService.obtenerProducto(id) };
  }

  @Put('productos/:id')
  async editarProducto(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductoDto) {
    const producto = await this.inventarioService.editarProducto(id, dto);
    return { mensaje: 'Producto actualizado exitosamente', data: producto };
  }

  @Get('categorias/select')
  async listarCategoriasSelect() {
    return { data: await this.inventarioService.listarCategoriasSelect() };
  }

  @Get('categorias')
  async listarCategorias() {
    return { data: await this.inventarioService.listarCategorias() };
  }

  @Post('movimientos')
  async registrarMovimiento(@Body() dto: CreateMovimientoDto) {
    const movimiento = await this.inventarioService.registrarMovimiento(dto);
    return { mensaje: 'Movimiento registrado exitosamente', data: movimiento };
  }

  @Get('movimientos')
  async listarMovimientos() {
    return { data: await this.inventarioService.listarMovimientos() };
  }

  @Post('lotes')
  async registrarLote(@Body() dto: CreateLoteDto) {
    const lote = await this.inventarioService.registrarLote(dto);
    return { mensaje: 'Lote registrado exitosamente', data: lote };
  }

  @Get('lotes/producto/:id')
  async listarLotesPorProducto(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.inventarioService.listarLotesPorProducto(id) };
  }

  @Get('lotes/proximos-a-vencer')
  async lotesProximosAVencer(@Query('dias') dias?: string) {
    const diasLimite = dias ? Number(dias) : 30;
    return { data: await this.inventarioService.lotesProximosAVencer(diasLimite) };
  }
}
