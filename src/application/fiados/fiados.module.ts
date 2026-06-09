import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CuentaPorCobrar } from '../../domain/cuenta-por-cobrar/cuenta-por-cobrar.entity';
import { Abono } from '../../domain/abono/abono.entity';
import { CUENTA_POR_COBRAR_REPOSITORY } from '../../domain/cuenta-por-cobrar/cuenta-por-cobrar.repository.interface';
import { ABONO_REPOSITORY } from '../../domain/abono/abono.repository.interface';

import { FiadosService } from './fiados.service';

import { FiadosController } from '../../infrastructure/fiados/controllers/fiados.controller';
import { CuentaPorCobrarTypeOrmRepository } from '../../infrastructure/fiados/repositories/cuenta-por-cobrar-typeorm.repository';
import { AbonoTypeOrmRepository } from '../../infrastructure/fiados/repositories/abono-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([CuentaPorCobrar, Abono])],
  controllers: [FiadosController],
  providers: [
    FiadosService,
    { provide: CUENTA_POR_COBRAR_REPOSITORY, useClass: CuentaPorCobrarTypeOrmRepository },
    { provide: ABONO_REPOSITORY, useClass: AbonoTypeOrmRepository },
  ],
  exports: [FiadosService],
})
export class FiadosModule {}
