import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentaPorCobrar } from '../../../domain/cuenta-por-cobrar/cuenta-por-cobrar.entity';
import { CuentaPorCobrarRepositoryInterface } from '../../../domain/cuenta-por-cobrar/cuenta-por-cobrar.repository.interface';

@Injectable()
export class CuentaPorCobrarTypeOrmRepository implements CuentaPorCobrarRepositoryInterface {
  constructor(
    @InjectRepository(CuentaPorCobrar)
    private readonly repository: Repository<CuentaPorCobrar>,
  ) {}

  async crearCuenta(cuenta: Partial<CuentaPorCobrar>): Promise<CuentaPorCobrar> {
    const nueva = this.repository.create(cuenta);
    return await this.repository.save(nueva);
  }

  async obtenerPorId(id: number): Promise<CuentaPorCobrar | null> {
    return await this.repository.findOne({ where: { idCuenta: id }, relations: ['cliente', 'abonos'] });
  }

  async obtenerPorCliente(idCliente: number): Promise<CuentaPorCobrar[]> {
    return await this.repository.find({ where: { idCliente }, relations: ['abonos'], order: { idCuenta: 'DESC' } });
  }

  async obtenerTodas(): Promise<CuentaPorCobrar[]> {
    return await this.repository.find({ relations: ['cliente', 'abonos'], order: { idCuenta: 'DESC' } });
  }

  async actualizarSaldo(id: number, nuevoSaldo: number): Promise<CuentaPorCobrar | null> {
    const cuenta = await this.obtenerPorId(id);
    if (!cuenta) return null;
    cuenta.saldoPendiente = nuevoSaldo;
    if (nuevoSaldo <= 0) cuenta.estado = 'CANCELADA';
    return await this.repository.save(cuenta);
  }
}
