import { Categoria } from './categoria.entity';

export const CATEGORIA_REPOSITORY = 'CATEGORIA_REPOSITORY';

export type CategoriaSelectItem = Pick<Categoria, 'idCategoria' | 'nombre'>;

export interface CategoriaRepositoryInterface {
  listarCategoriasSelect(): Promise<CategoriaSelectItem[]>;
  listarCategorias(): Promise<Categoria[]>;
  obtenerPorId(id: number): Promise<Categoria | null>;
}
