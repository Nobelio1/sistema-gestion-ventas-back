import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { PRODUCTO_REPOSITORY } from '../../domain/producto/producto.repository.interface';
import type { ProductoRepositoryInterface } from '../../domain/producto/producto.repository.interface';
import { CATEGORIA_REPOSITORY } from '../../domain/categoria/categoria.repository.interface';
import type { CategoriaRepositoryInterface } from '../../domain/categoria/categoria.repository.interface';
import { MOVIMIENTO_INVENTARIO_REPOSITORY } from '../../domain/movimiento-inventario/movimiento-inventario.repository.interface';
import type { MovimientoInventarioRepositoryInterface } from '../../domain/movimiento-inventario/movimiento-inventario.repository.interface';
import { LOTE_REPOSITORY } from '../../domain/lote/lote.repository.interface';
import type { LoteRepositoryInterface } from '../../domain/lote/lote.repository.interface';
import { CreateProductoDto } from '../../infrastructure/inventario/dtos/create-producto.dto';
import { UpdateProductoDto } from '../../infrastructure/inventario/dtos/update-producto.dto';
import { CreateMovimientoDto } from '../../infrastructure/inventario/dtos/create-movimiento.dto';
import { CreateLoteDto } from '../../infrastructure/inventario/dtos/create-lote.dto';
import { Producto } from '../../domain/producto/producto.entity';
import { MovimientoInventario } from '../../domain/movimiento-inventario/movimiento-inventario.entity';
import { Lote } from '../../domain/lote/lote.entity';

@Injectable()
export class InventarioService {
  constructor(
    @Inject(PRODUCTO_REPOSITORY)
    private readonly productoRepository: ProductoRepositoryInterface,
    @Inject(CATEGORIA_REPOSITORY)
    private readonly categoriaRepository: CategoriaRepositoryInterface,
    @Inject(MOVIMIENTO_INVENTARIO_REPOSITORY)
    private readonly movimientoRepository: MovimientoInventarioRepositoryInterface,
    @Inject(LOTE_REPOSITORY)
    private readonly loteRepository: LoteRepositoryInterface,
  ) {}

  async crearProducto(dto: CreateProductoDto): Promise<Producto> {
    return await this.productoRepository.crearProducto(dto);
  }

  async listarProductos(filtros?: { nombre?: string; sku?: string; idCategoria?: number }): Promise<Producto[]> {
    const hayFiltros = Boolean(filtros && (filtros.nombre || filtros.sku || filtros.idCategoria !== undefined));
    if (!hayFiltros) {
      return await this.productoRepository.obtenerTodosLosProductos();
    }
    return await this.productoRepository.obtenerProductosConFiltros(filtros!);
  }

  async listarCategoriasSelect() {
    return await this.categoriaRepository.listarCategoriasSelect();
  }

  async listarCategorias() {
    return await this.categoriaRepository.listarCategorias();
  }

  async obtenerProducto(id: number): Promise<Producto> {
    const producto = await this.productoRepository.obtenerProductoPorId(id);
    if (!producto) throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    return producto;
  }

  async editarProducto(id: number, dto: UpdateProductoDto): Promise<Producto> {
    const producto = await this.productoRepository.actualizarProducto(id, dto);
    if (!producto) throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    return producto;
  }

  async registrarMovimiento(dto: CreateMovimientoDto): Promise<MovimientoInventario> {
    const movimiento = await this.movimientoRepository.registrarMovimiento(dto);
    const delta = dto.tipo === 'INGRESO' ? dto.cantidad : -dto.cantidad;
    await this.productoRepository.actualizarStock(dto.idProducto, delta);
    return movimiento;
  }

  async listarMovimientos(): Promise<MovimientoInventario[]> {
    return await this.movimientoRepository.obtenerTodos();
  }

  async registrarLote(dto: CreateLoteDto): Promise<Lote> {
    return await this.loteRepository.crearLote({
      ...dto,
      fechaVencimiento: new Date(dto.fechaVencimiento),
    });
  }

  async listarLotesPorProducto(idProducto: number): Promise<Lote[]> {
    return await this.loteRepository.obtenerPorProducto(idProducto);
  }

  async lotesProximosAVencer(dias: number): Promise<Lote[]> {
    return await this.loteRepository.obtenerProximosAVencer(dias);
  }
}
