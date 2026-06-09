import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { SESION_CAJA_REPOSITORY } from '../../domain/sesion-caja/sesion-caja.repository.interface';
import type { SesionCajaRepositoryInterface } from '../../domain/sesion-caja/sesion-caja.repository.interface';
import { AbrirSesionDto } from '../../infrastructure/caja/dtos/abrir-sesion.dto';
import { CerrarSesionDto } from '../../infrastructure/caja/dtos/cerrar-sesion.dto';
import { SesionCaja } from '../../domain/sesion-caja/sesion-caja.entity';

@Injectable()
export class CajaService {
  constructor(
    @Inject(SESION_CAJA_REPOSITORY)
    private readonly sesionCajaRepository: SesionCajaRepositoryInterface,
  ) {}

  async abrirSesion(dto: AbrirSesionDto): Promise<SesionCaja> {
    const sesionActiva = await this.sesionCajaRepository.obtenerSesionAbierta(dto.idUsuario);
    if (sesionActiva) {
      throw new BadRequestException('Ya existe una sesión de caja abierta para este usuario');
    }
    return await this.sesionCajaRepository.abrirSesion({
      idUsuario: dto.idUsuario,
      montoApertura: dto.montoApertura,
    });
  }

  async cerrarSesion(idSesion: number, dto: CerrarSesionDto): Promise<SesionCaja> {
    const sesion = await this.sesionCajaRepository.cerrarSesion(
      idSesion,
      dto.montoCierreReal,
      dto.montoCierreEsperado,
    );
    if (!sesion) throw new NotFoundException(`Sesión con ID ${idSesion} no encontrada`);
    return sesion;
  }

  async obtenerHistorial(idUsuario?: number): Promise<SesionCaja[]> {
    return await this.sesionCajaRepository.obtenerHistorial(idUsuario);
  }

  async obtenerSesionAbierta(idUsuario: number): Promise<SesionCaja | null> {
    return await this.sesionCajaRepository.obtenerSesionAbierta(idUsuario);
  }
}
