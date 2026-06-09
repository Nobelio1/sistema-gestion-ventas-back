import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Pedido } from '../../domain/pedido/pedido.entity';
import { DetallePedido } from '../../domain/detalle-pedido/detalle-pedido.entity';

import { PEDIDO_REPOSITORY } from '../../domain/pedido/pedido.repository.interface';

import { VentasService } from './ventas.service';

import { VentasController } from '../../infrastructure/ventas/controllers/ventas.controller';
import { PedidoTypeOrmRepository } from '../../infrastructure/ventas/repositories/pedido-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Pedido, DetallePedido])],
  controllers: [VentasController],
  providers: [
    VentasService,
    { provide: PEDIDO_REPOSITORY, useClass: PedidoTypeOrmRepository },
  ],
  exports: [VentasService],
})
export class VentasModule {}
