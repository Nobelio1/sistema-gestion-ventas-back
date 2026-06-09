import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { COMPRA_REPOSITORY } from '../../domain/compra/compra.repository.interface';
import type { CompraRepositoryInterface } from '../../domain/compra/compra.repository.interface';
import { CreateCompraDto } from '../../infrastructure/compras/dtos/create-compra.dto';
import { Compra } from '../../domain/compra/compra.entity';

@Injectable()
export class ComprasService {
  constructor(
    @Inject(COMPRA_REPOSITORY)
    private readonly compraRepository: CompraRepositoryInterface,
  ) {}

  async registrarCompra(dto: CreateCompraDto): Promise<Compra> {
    return await this.compraRepository.registrarCompra(dto);
  }

  async listarCompras(): Promise<Compra[]> {
    return await this.compraRepository.obtenerTodas();
  }

  async obtenerCompra(id: number): Promise<Compra> {
    const compra = await this.compraRepository.obtenerPorId(id);
    if (!compra) throw new NotFoundException(`Compra con ID ${id} no encontrada`);
    return compra;
  }

  async listarComprasPorProveedor(idProveedor: number): Promise<Compra[]> {
    return await this.compraRepository.obtenerPorProveedor(idProveedor);
  }
}
