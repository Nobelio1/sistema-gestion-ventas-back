import { Producto } from './producto.entity';

export const PRODUCTO_REPOSITORY = 'PRODUCTO_REPOSITORY';

export interface ProductoRepositoryInterface {
  crearProducto(producto: Partial<Producto>): Promise<Producto>;
  obtenerProductoPorId(id: number): Promise<Producto | null>;
  obtenerTodosLosProductos(): Promise<Producto[]>;
  obtenerProductosConFiltros(filtros: {
    nombre?: string;
    sku?: string;
    idCategoria?: number;
  }): Promise<Producto[]>;
  actualizarStock(id: number, cantidad: number): Promise<void>;
  actualizarProducto(id: number, cambios: Partial<Producto>): Promise<Producto | null>;
}
