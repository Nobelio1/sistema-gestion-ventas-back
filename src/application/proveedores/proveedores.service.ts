import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { PROVEEDOR_REPOSITORY } from '../../domain/proveedor/proveedor.repository.interface';
import type { ProveedorRepositoryInterface } from '../../domain/proveedor/proveedor.repository.interface';
import { CreateProveedorDto } from '../../infrastructure/proveedores/dtos/create-proveedor.dto';
import { UpdateProveedorDto } from '../../infrastructure/proveedores/dtos/update-proveedor.dto';
import { Proveedor } from '../../domain/proveedor/proveedor.entity';

@Injectable()
export class ProveedoresService {
  constructor(
    @Inject(PROVEEDOR_REPOSITORY)
    private readonly proveedorRepository: ProveedorRepositoryInterface,
  ) {}

  async crearProveedor(dto: CreateProveedorDto): Promise<Proveedor> {
    return await this.proveedorRepository.crearProveedor(dto);
  }

  async listarProveedores(): Promise<Proveedor[]> {
    return await this.proveedorRepository.obtenerTodos();
  }

  async obtenerProveedor(id: number): Promise<Proveedor> {
    const proveedor = await this.proveedorRepository.obtenerPorId(id);
    if (!proveedor) throw new NotFoundException(`Proveedor con ID ${id} no encontrado`);
    return proveedor;
  }

  async actualizarProveedor(id: number, dto: UpdateProveedorDto): Promise<Proveedor> {
    const proveedor = await this.proveedorRepository.actualizarProveedor(id, dto);
    if (!proveedor) throw new NotFoundException(`Proveedor con ID ${id} no encontrado`);
    return proveedor;
  }
}
