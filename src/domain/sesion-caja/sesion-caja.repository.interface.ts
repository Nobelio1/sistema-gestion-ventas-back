import { SesionCaja } from './sesion-caja.entity';

export const SESION_CAJA_REPOSITORY = 'SESION_CAJA_REPOSITORY';

export interface SesionCajaRepositoryInterface {
  abrirSesion(sesion: Partial<SesionCaja>): Promise<SesionCaja>;
  obtenerSesionAbierta(idUsuario: number): Promise<SesionCaja | null>;
  obtenerPorId(id: number): Promise<SesionCaja | null>;
  cerrarSesion(id: number, montoCierreReal: number, montoCierreEsperado: number): Promise<SesionCaja | null>;
  obtenerHistorial(idUsuario?: number): Promise<SesionCaja[]>;
}
