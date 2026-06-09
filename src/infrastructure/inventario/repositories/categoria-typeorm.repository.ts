import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from '../../../domain/categoria/categoria.entity';
import { CategoriaRepositoryInterface } from '../../../domain/categoria/categoria.repository.interface';

@Injectable()
export class CategoriaTypeOrmRepository implements CategoriaRepositoryInterface {
  constructor(
    @InjectRepository(Categoria)
    private readonly repository: Repository<Categoria>,
  ) {}

  async listarCategoriasSelect(): Promise<Pick<Categoria, 'idCategoria' | 'nombre'>[]> {
    return await this.repository.find({ select: { idCategoria: true, nombre: true }, order: { nombre: 'ASC' } });
  }

  async listarCategorias(): Promise<Categoria[]> {
    return await this.repository.find({ order: { nombre: 'ASC' } });
  }

  async obtenerPorId(id: number): Promise<Categoria | null> {
    return await this.repository.findOne({ where: { idCategoria: id } });
  }
}
