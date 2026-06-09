import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { CUENTA_POR_COBRAR_REPOSITORY } from '../../domain/cuenta-por-cobrar/cuenta-por-cobrar.repository.interface';
import type { CuentaPorCobrarRepositoryInterface } from '../../domain/cuenta-por-cobrar/cuenta-por-cobrar.repository.interface';
import { ABONO_REPOSITORY } from '../../domain/abono/abono.repository.interface';
import type { AbonoRepositoryInterface } from '../../domain/abono/abono.repository.interface';
import { CreateCuentaDto } from '../../infrastructure/fiados/dtos/create-cuenta.dto';
import { CreateAbonoDto } from '../../infrastructure/fiados/dtos/create-abono.dto';
import { CuentaPorCobrar } from '../../domain/cuenta-por-cobrar/cuenta-por-cobrar.entity';
import { Abono } from '../../domain/abono/abono.entity';

@Injectable()
export class FiadosService {
  constructor(
    @Inject(CUENTA_POR_COBRAR_REPOSITORY)
    private readonly cuentaRepository: CuentaPorCobrarRepositoryInterface,
    @Inject(ABONO_REPOSITORY)
    private readonly abonoRepository: AbonoRepositoryInterface,
  ) {}

  async crearCuenta(dto: CreateCuentaDto): Promise<CuentaPorCobrar> {
    return await this.cuentaRepository.crearCuenta({
      idPedido: dto.idPedido,
      idCliente: dto.idCliente,
      montoTotal: dto.montoTotal,
      saldoPendiente: dto.montoTotal,
      estado: 'ACTIVA',
      fechaLimite: dto.fechaLimite ? new Date(dto.fechaLimite) : undefined,
    });
  }

  async listarCuentas(): Promise<CuentaPorCobrar[]> {
    return await this.cuentaRepository.obtenerTodas();
  }

  async obtenerCuentasPorCliente(idCliente: number): Promise<CuentaPorCobrar[]> {
    return await this.cuentaRepository.obtenerPorCliente(idCliente);
  }

  async registrarAbono(dto: CreateAbonoDto): Promise<Abono> {
    const cuenta = await this.cuentaRepository.obtenerPorId(dto.idCuenta);
    if (!cuenta) throw new NotFoundException(`Cuenta con ID ${dto.idCuenta} no encontrada`);
    if (cuenta.estado !== 'ACTIVA') throw new BadRequestException('La cuenta no está activa');
    if (dto.montoAbonado > cuenta.saldoPendiente) {
      throw new BadRequestException('El monto del abono supera el saldo pendiente');
    }

    const abono = await this.abonoRepository.registrarAbono(dto);

    const nuevoSaldo = Number(cuenta.saldoPendiente) - Number(dto.montoAbonado);
    const nuevoEstado = nuevoSaldo <= 0 ? 'CANCELADA' : 'ACTIVA';
    await this.cuentaRepository.actualizarSaldo(dto.idCuenta, nuevoSaldo);

    if (nuevoEstado === 'CANCELADA') {
      await this.cuentaRepository.actualizarSaldo(dto.idCuenta, 0);
    }

    return abono;
  }

  async listarAbonosPorCuenta(idCuenta: number): Promise<Abono[]> {
    return await this.abonoRepository.obtenerPorCuenta(idCuenta);
  }
}
