import { Compra } from './compra.entity';

export const COMPRA_REPOSITORY = 'COMPRA_REPOSITORY';

export interface CompraRepositoryInterface {
  registrarCompra(compra: Partial<Compra>): Promise<Compra>;
  obtenerPorId(id: number): Promise<Compra | null>;
  obtenerTodas(): Promise<Compra[]>;
  obtenerPorProveedor(idProveedor: number): Promise<Compra[]>;
}
