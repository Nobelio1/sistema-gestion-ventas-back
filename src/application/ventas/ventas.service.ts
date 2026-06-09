import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { PEDIDO_REPOSITORY } from '../../domain/pedido/pedido.repository.interface';
import type { PedidoRepositoryInterface } from '../../domain/pedido/pedido.repository.interface';
import { CreatePedidoDto } from '../../infrastructure/ventas/dtos/create-pedido.dto';
import { Pedido } from '../../domain/pedido/pedido.entity';
import { DetallePedido } from '../../domain/detalle-pedido/detalle-pedido.entity';

@Injectable()
export class VentasService {
  constructor(
    @Inject(PEDIDO_REPOSITORY)
    private readonly pedidoRepository: PedidoRepositoryInterface,
  ) {}

  async registrarVenta(dto: CreatePedidoDto): Promise<Pedido> {
    const nuevoPedido = new Pedido();
    nuevoPedido.idCliente = dto.idCliente;
    if (dto.idVendedor) nuevoPedido.idVendedor = dto.idVendedor;
    nuevoPedido.canalVenta = dto.canalVenta;
    nuevoPedido.metodoPago = dto.metodoPago ?? null;
    nuevoPedido.direccionEnvio = dto.direccionEnvio ?? null;

    let montoTotal = 0;
    nuevoPedido.detalles = dto.detalles.map((d) => {
      const detalle = new DetallePedido();
      detalle.idProducto = d.idProducto;
      detalle.cantidad = d.cantidad;
      detalle.precioUnitario = d.precioUnitario;
      montoTotal += d.cantidad * d.precioUnitario;
      return detalle;
    });

    nuevoPedido.montoTotal = montoTotal;
    return await this.pedidoRepository.crearPedido(nuevoPedido);
  }

  async obtenerVenta(id: number): Promise<Pedido> {
    const pedido = await this.pedidoRepository.obtenerPedidoPorId(id);
    if (!pedido) throw new NotFoundException(`Pedido con ID ${id} no encontrado`);
    return pedido;
  }

  async listarVentas(): Promise<Pedido[]> {
    return await this.pedidoRepository.obtenerTodosLosPedidos();
  }

  async actualizarEstadoPedido(id: number, estadoPedido: string, estadoPago?: string): Promise<Pedido> {
    const pedido = await this.pedidoRepository.actualizarEstado(id, estadoPedido, estadoPago);
    if (!pedido) throw new NotFoundException(`Pedido con ID ${id} no encontrado`);
    return pedido;
  }
}
