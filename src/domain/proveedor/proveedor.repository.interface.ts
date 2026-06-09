import { Proveedor } from './proveedor.entity';

export const PROVEEDOR_REPOSITORY = 'PROVEEDOR_REPOSITORY';

export interface ProveedorRepositoryInterface {
  crearProveedor(proveedor: Partial<Proveedor>): Promise<Proveedor>;
  obtenerPorId(id: number): Promise<Proveedor | null>;
  obtenerTodos(): Promise<Proveedor[]>;
  actualizarProveedor(id: number, cambios: Partial<Proveedor>): Promise<Proveedor | null>;
}
