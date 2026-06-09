import { Lote } from './lote.entity';

export const LOTE_REPOSITORY = 'LOTE_REPOSITORY';

export interface LoteRepositoryInterface {
  crearLote(lote: Partial<Lote>): Promise<Lote>;
  obtenerPorId(id: number): Promise<Lote | null>;
  obtenerPorProducto(idProducto: number): Promise<Lote[]>;
  obtenerProximosAVencer(diasLimite: number): Promise<Lote[]>;
  actualizarCantidad(id: number, cantidadActual: number): Promise<Lote | null>;
}
