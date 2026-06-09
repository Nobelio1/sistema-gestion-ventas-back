import { Abono } from './abono.entity';

export const ABONO_REPOSITORY = 'ABONO_REPOSITORY';

export interface AbonoRepositoryInterface {
  registrarAbono(abono: Partial<Abono>): Promise<Abono>;
  obtenerPorCuenta(idCuenta: number): Promise<Abono[]>;
}
