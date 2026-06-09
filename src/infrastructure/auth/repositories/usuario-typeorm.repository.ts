import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../../../domain/usuario/usuario.entity';
import { UsuarioRepositoryInterface } from '../../../domain/usuario/usuario.repository.interface';

@Injectable()
export class UsuarioTypeOrmRepository implements UsuarioRepositoryInterface {
  constructor(
    @InjectRepository(Usuario)
    private readonly repository: Repository<Usuario>,
  ) {}

  async crearUsuario(usuario: Partial<Usuario>): Promise<Usuario> {
    const nuevo = this.repository.create(usuario);
    return await this.repository.save(nuevo);
  }

  async buscarPorCorreo(correo: string): Promise<Usuario | null> {
    return await this.repository.findOne({ where: { correo } });
  }

  async buscarPorNombreUsuario(nombreUsuario: string): Promise<Usuario | null> {
    return await this.repository.findOne({ where: { nombreUsuario } });
  }

  async buscarPorId(id: number): Promise<Usuario | null> {
    return await this.repository.findOne({ where: { idUsuario: id } });
  }

  async listarUsuarios(): Promise<Usuario[]> {
    return await this.repository.find({ order: { nombreUsuario: 'ASC' } });
  }
}
