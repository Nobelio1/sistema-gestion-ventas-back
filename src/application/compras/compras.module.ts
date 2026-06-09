import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Compra } from '../../domain/compra/compra.entity';
import { COMPRA_REPOSITORY } from '../../domain/compra/compra.repository.interface';

import { ComprasService } from './compras.service';

import { ComprasController } from '../../infrastructure/compras/controllers/compras.controller';
import { CompraTypeOrmRepository } from '../../infrastructure/compras/repositories/compra-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Compra])],
  controllers: [ComprasController],
  providers: [
    ComprasService,
    { provide: COMPRA_REPOSITORY, useClass: CompraTypeOrmRepository },
  ],
  exports: [ComprasService],
})
export class ComprasModule {}
