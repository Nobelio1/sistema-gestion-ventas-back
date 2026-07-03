import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pedido } from '../../../domain/pedido/pedido.entity';
import { PedidoRepositoryInterface } from '../../../domain/pedido/pedido.repository.interface';

@Injectable()
export class PedidoTypeOrmRepository implements PedidoRepositoryInterface {
  constructor(
    @InjectRepository(Pedido)
    private readonly repository: Repository<Pedido>,
  ) {}

  async crearPedido(pedido: Partial<Pedido>): Promise<Pedido> {
    const nuevo = this.repository.create(pedido);
    return await this.repository.save(nuevo);
  }

  async obtenerPedidoPorId(id: number): Promise<Pedido | null> {
    return await this.repository.findOne({ where: { idPedido: id }, relations: ['detalles'] });
  }

  async obtenerTodosLosPedidos(): Promise<Pedido[]> {
    return await this.repository.find({ relations: ['detalles'], order: { fechaPedido: 'DESC' } });
  }

  async obtenerPedidosPorCliente(idCliente: number): Promise<Pedido[]> {
    return await this.repository.find({
      where: { idCliente },
      relations: ['detalles'],
      order: { fechaPedido: 'DESC' },
    });
  }

  async actualizarEstado(id: number, estadoPedido: string, estadoPago?: string): Promise<Pedido | null> {
    const pedido = await this.obtenerPedidoPorId(id);
    if (!pedido) return null;
    pedido.estadoPedido = estadoPedido;
    if (estadoPago) pedido.estadoPago = estadoPago;
    return await this.repository.save(pedido);
  }
}
