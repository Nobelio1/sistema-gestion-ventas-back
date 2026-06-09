import { Usuario } from './usuario.entity';

export const USUARIO_REPOSITORY = 'USUARIO_REPOSITORY';

export interface UsuarioRepositoryInterface {
  crearUsuario(usuario: Partial<Usuario>): Promise<Usuario>;
  buscarPorCorreo(correo: string): Promise<Usuario | null>;
  buscarPorNombreUsuario(nombreUsuario: string): Promise<Usuario | null>;
  buscarPorId(id: number): Promise<Usuario | null>;
  listarUsuarios(): Promise<Usuario[]>;
}
