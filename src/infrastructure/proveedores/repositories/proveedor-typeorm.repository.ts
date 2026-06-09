import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proveedor } from '../../../domain/proveedor/proveedor.entity';
import { ProveedorRepositoryInterface } from '../../../domain/proveedor/proveedor.repository.interface';

@Injectable()
export class ProveedorTypeOrmRepository implements ProveedorRepositoryInterface {
  constructor(
    @InjectRepository(Proveedor)
    private readonly repository: Repository<Proveedor>,
  ) {}

  async crearProveedor(proveedor: Partial<Proveedor>): Promise<Proveedor> {
    const nuevo = this.repository.create(proveedor);
    return await this.repository.save(nuevo);
  }

  async obtenerPorId(id: number): Promise<Proveedor | null> {
    return await this.repository.findOne({ where: { idProveedor: id } });
  }

  async obtenerTodos(): Promise<Proveedor[]> {
    return await this.repository.find({ order: { razonSocial: 'ASC' } });
  }

  async actualizarProveedor(id: number, cambios: Partial<Proveedor>): Promise<Proveedor | null> {
    const proveedor = await this.obtenerPorId(id);
    if (!proveedor) return null;
    const actualizado = this.repository.merge(proveedor, cambios);
    return await this.repository.save(actualizado);
  }
}
