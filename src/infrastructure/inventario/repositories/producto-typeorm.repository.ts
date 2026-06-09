import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '../../../domain/producto/producto.entity';
import { ProductoRepositoryInterface } from '../../../domain/producto/producto.repository.interface';

@Injectable()
export class ProductoTypeOrmRepository implements ProductoRepositoryInterface {
  constructor(
    @InjectRepository(Producto)
    private readonly repository: Repository<Producto>,
  ) {}

  async crearProducto(producto: Partial<Producto>): Promise<Producto> {
    const nuevo = this.repository.create(producto);
    return await this.repository.save(nuevo);
  }

  async obtenerProductoPorId(id: number): Promise<Producto | null> {
    return await this.repository.findOne({ where: { idProducto: id }, relations: ['categoria'] });
  }

  async obtenerTodosLosProductos(): Promise<Producto[]> {
    return await this.repository.find({ relations: ['categoria'] });
  }

  async obtenerProductosConFiltros(filtros: { nombre?: string; sku?: string; idCategoria?: number }): Promise<Producto[]> {
    const query = this.repository.createQueryBuilder('producto').leftJoinAndSelect('producto.categoria', 'categoria');

    if (filtros.nombre) {
      query.andWhere('producto.nombre LIKE :nombre', { nombre: `%${filtros.nombre}%` });
    }
    if (filtros.sku) {
      query.andWhere('producto.sku LIKE :sku', { sku: `%${filtros.sku}%` });
    }
    if (filtros.idCategoria !== undefined) {
      query.andWhere('producto.idCategoria = :idCategoria', { idCategoria: filtros.idCategoria });
    }

    return await query.getMany();
  }

  async actualizarStock(id: number, cantidadModificacion: number): Promise<void> {
    const producto = await this.obtenerProductoPorId(id);
    if (producto) {
      producto.stockActual = Number(producto.stockActual) + Number(cantidadModificacion);
      await this.repository.save(producto);
    }
  }

  async actualizarProducto(id: number, cambios: Partial<Producto>): Promise<Producto | null> {
    const producto = await this.obtenerProductoPorId(id);
    if (!producto) return null;
    const actualizado = this.repository.merge(producto, cambios);
    return await this.repository.save(actualizado);
  }
}
