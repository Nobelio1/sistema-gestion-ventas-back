import { CuentaPorCobrar } from './cuenta-por-cobrar.entity';

export const CUENTA_POR_COBRAR_REPOSITORY = 'CUENTA_POR_COBRAR_REPOSITORY';

export interface CuentaPorCobrarRepositoryInterface {
  crearCuenta(cuenta: Partial<CuentaPorCobrar>): Promise<CuentaPorCobrar>;
  obtenerPorId(id: number): Promise<CuentaPorCobrar | null>;
  obtenerPorCliente(idCliente: number): Promise<CuentaPorCobrar[]>;
  obtenerTodas(): Promise<CuentaPorCobrar[]>;
  actualizarSaldo(id: number, nuevoSaldo: number): Promise<CuentaPorCobrar | null>;
}
