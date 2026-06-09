import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SesionCaja } from '../../domain/sesion-caja/sesion-caja.entity';
import { SESION_CAJA_REPOSITORY } from '../../domain/sesion-caja/sesion-caja.repository.interface';

import { CajaService } from './caja.service';

import { CajaController } from '../../infrastructure/caja/controllers/caja.controller';
import { SesionCajaTypeOrmRepository } from '../../infrastructure/caja/repositories/sesion-caja-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([SesionCaja])],
  controllers: [CajaController],
  providers: [
    CajaService,
    { provide: SESION_CAJA_REPOSITORY, useClass: SesionCajaTypeOrmRepository },
  ],
  exports: [CajaService],
})
export class CajaModule {}
