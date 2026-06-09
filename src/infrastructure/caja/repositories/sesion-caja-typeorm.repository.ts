import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SesionCaja } from '../../../domain/sesion-caja/sesion-caja.entity';
import { SesionCajaRepositoryInterface } from '../../../domain/sesion-caja/sesion-caja.repository.interface';

@Injectable()
export class SesionCajaTypeOrmRepository implements SesionCajaRepositoryInterface {
  constructor(
    @InjectRepository(SesionCaja)
    private readonly repository: Repository<SesionCaja>,
  ) {}

  async abrirSesion(sesion: Partial<SesionCaja>): Promise<SesionCaja> {
    const nueva = this.repository.create(sesion);
    return await this.repository.save(nueva);
  }

  async obtenerSesionAbierta(idUsuario: number): Promise<SesionCaja | null> {
    return await this.repository.findOne({ where: { idUsuario, estado: 'ABIERTA' } });
  }

  async obtenerPorId(id: number): Promise<SesionCaja | null> {
    return await this.repository.findOne({ where: { idSesion: id }, relations: ['usuario'] });
  }

  async cerrarSesion(id: number, montoCierreReal: number, montoCierreEsperado: number): Promise<SesionCaja | null> {
    const sesion = await this.obtenerPorId(id);
    if (!sesion) return null;
    sesion.fechaCierre = new Date();
    sesion.montoCierreReal = montoCierreReal;
    sesion.montoCierreEsperado = montoCierreEsperado;
    sesion.estado = 'CERRADA';
    return await this.repository.save(sesion);
  }

  async obtenerHistorial(idUsuario?: number): Promise<SesionCaja[]> {
    const where = idUsuario ? { idUsuario } : {};
    return await this.repository.find({ where, relations: ['usuario'], order: { fechaApertura: 'DESC' } });
  }
}
