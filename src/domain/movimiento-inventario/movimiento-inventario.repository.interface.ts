import { MovimientoInventario } from './movimiento-inventario.entity';

export const MOVIMIENTO_INVENTARIO_REPOSITORY = 'MOVIMIENTO_INVENTARIO_REPOSITORY';

export interface MovimientoInventarioRepositoryInterface {
  registrarMovimiento(movimiento: Partial<MovimientoInventario>): Promise<MovimientoInventario>;
  obtenerPorProducto(idProducto: number): Promise<MovimientoInventario[]>;
  obtenerTodos(): Promise<MovimientoInventario[]>;
}
