import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Compra } from '../../../domain/compra/compra.entity';
import { CompraRepositoryInterface } from '../../../domain/compra/compra.repository.interface';

@Injectable()
export class CompraTypeOrmRepository implements CompraRepositoryInterface {
  constructor(
    @InjectRepository(Compra)
    private readonly repository: Repository<Compra>,
  ) {}

  async registrarCompra(compra: Partial<Compra>): Promise<Compra> {
    const nueva = this.repository.create(compra);
    return await this.repository.save(nueva);
  }

  async obtenerPorId(id: number): Promise<Compra | null> {
    return await this.repository.findOne({ where: { idCompra: id }, relations: ['proveedor', 'usuario'] });
  }

  async obtenerTodas(): Promise<Compra[]> {
    return await this.repository.find({ relations: ['proveedor', 'usuario'], order: { fechaCompra: 'DESC' } });
  }

  async obtenerPorProveedor(idProveedor: number): Promise<Compra[]> {
    return await this.repository.find({
      where: { idProveedor },
      relations: ['proveedor', 'usuario'],
      order: { fechaCompra: 'DESC' },
    });
  }
}
