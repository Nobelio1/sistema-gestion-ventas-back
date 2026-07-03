import { Pedido } from './pedido.entity';

export const PEDIDO_REPOSITORY = 'PEDIDO_REPOSITORY';

export interface PedidoRepositoryInterface {
  crearPedido(pedido: Partial<Pedido>): Promise<Pedido>;
  obtenerPedidoPorId(id: number): Promise<Pedido | null>;
  obtenerTodosLosPedidos(): Promise<Pedido[]>;
  obtenerPedidosPorCliente(idCliente: number): Promise<Pedido[]>;
  actualizarEstado(id: number, estadoPedido: string, estadoPago?: string): Promise<Pedido | null>;
}
