import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Abono } from '../../../domain/abono/abono.entity';
import { AbonoRepositoryInterface } from '../../../domain/abono/abono.repository.interface';

@Injectable()
export class AbonoTypeOrmRepository implements AbonoRepositoryInterface {
  constructor(
    @InjectRepository(Abono)
    private readonly repository: Repository<Abono>,
  ) {}

  async registrarAbono(abono: Partial<Abono>): Promise<Abono> {
    const nuevo = this.repository.create(abono);
    return await this.repository.save(nuevo);
  }

  async obtenerPorCuenta(idCuenta: number): Promise<Abono[]> {
    return await this.repository.find({ where: { idCuenta }, relations: ['cajero'], order: { fechaAbono: 'DESC' } });
  }
}
