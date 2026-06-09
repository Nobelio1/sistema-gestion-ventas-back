import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { Lote } from '../../../domain/lote/lote.entity';
import { LoteRepositoryInterface } from '../../../domain/lote/lote.repository.interface';

@Injectable()
export class LoteTypeOrmRepository implements LoteRepositoryInterface {
  constructor(
    @InjectRepository(Lote)
    private readonly repository: Repository<Lote>,
  ) {}

  async crearLote(lote: Partial<Lote>): Promise<Lote> {
    const nuevo = this.repository.create(lote);
    return await this.repository.save(nuevo);
  }

  async obtenerPorId(id: number): Promise<Lote | null> {
    return await this.repository.findOne({ where: { idLote: id }, relations: ['producto', 'proveedor'] });
  }

  async obtenerPorProducto(idProducto: number): Promise<Lote[]> {
    return await this.repository.find({
      where: { idProducto },
      relations: ['proveedor'],
      order: { fechaVencimiento: 'ASC' },
    });
  }

  async obtenerProximosAVencer(diasLimite: number): Promise<Lote[]> {
    const fechaLimite = new Date();
    fechaLimite.setDate(fechaLimite.getDate() + diasLimite);

    return await this.repository.find({
      where: { fechaVencimiento: LessThanOrEqual(fechaLimite) },
      relations: ['producto', 'proveedor'],
      order: { fechaVencimiento: 'ASC' },
    });
  }

  async actualizarCantidad(id: number, cantidadActual: number): Promise<Lote | null> {
    const lote = await this.obtenerPorId(id);
    if (!lote) return null;
    lote.cantidadActual = cantidadActual;
    return await this.repository.save(lote);
  }
}
