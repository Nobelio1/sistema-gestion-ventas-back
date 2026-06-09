import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MovimientoInventario } from '../../../domain/movimiento-inventario/movimiento-inventario.entity';
import { MovimientoInventarioRepositoryInterface } from '../../../domain/movimiento-inventario/movimiento-inventario.repository.interface';

@Injectable()
export class MovimientoInventarioTypeOrmRepository implements MovimientoInventarioRepositoryInterface {
  constructor(
    @InjectRepository(MovimientoInventario)
    private readonly repository: Repository<MovimientoInventario>,
  ) {}

  async registrarMovimiento(movimiento: Partial<MovimientoInventario>): Promise<MovimientoInventario> {
    const nuevo = this.repository.create(movimiento);
    return await this.repository.save(nuevo);
  }

  async obtenerPorProducto(idProducto: number): Promise<MovimientoInventario[]> {
    return await this.repository.find({
      where: { idProducto },
      relations: ['producto', 'usuario', 'proveedor'],
      order: { fecha: 'DESC' },
    });
  }

  async obtenerTodos(): Promise<MovimientoInventario[]> {
    return await this.repository.find({
      relations: ['producto', 'usuario', 'proveedor'],
      order: { fecha: 'DESC' },
    });
  }
}
