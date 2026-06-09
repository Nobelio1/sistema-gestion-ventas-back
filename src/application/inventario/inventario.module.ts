import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Producto } from '../../domain/producto/producto.entity';
import { Categoria } from '../../domain/categoria/categoria.entity';
import { MovimientoInventario } from '../../domain/movimiento-inventario/movimiento-inventario.entity';
import { Lote } from '../../domain/lote/lote.entity';

import { PRODUCTO_REPOSITORY } from '../../domain/producto/producto.repository.interface';
import { CATEGORIA_REPOSITORY } from '../../domain/categoria/categoria.repository.interface';
import { MOVIMIENTO_INVENTARIO_REPOSITORY } from '../../domain/movimiento-inventario/movimiento-inventario.repository.interface';
import { LOTE_REPOSITORY } from '../../domain/lote/lote.repository.interface';

import { InventarioService } from './inventario.service';

import { InventarioController } from '../../infrastructure/inventario/controllers/inventario.controller';
import { ProductoTypeOrmRepository } from '../../infrastructure/inventario/repositories/producto-typeorm.repository';
import { CategoriaTypeOrmRepository } from '../../infrastructure/inventario/repositories/categoria-typeorm.repository';
import { MovimientoInventarioTypeOrmRepository } from '../../infrastructure/inventario/repositories/movimiento-inventario-typeorm.repository';
import { LoteTypeOrmRepository } from '../../infrastructure/inventario/repositories/lote-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Producto, Categoria, MovimientoInventario, Lote])],
  controllers: [InventarioController],
  providers: [
    InventarioService,
    { provide: PRODUCTO_REPOSITORY, useClass: ProductoTypeOrmRepository },
    { provide: CATEGORIA_REPOSITORY, useClass: CategoriaTypeOrmRepository },
    { provide: MOVIMIENTO_INVENTARIO_REPOSITORY, useClass: MovimientoInventarioTypeOrmRepository },
    { provide: LOTE_REPOSITORY, useClass: LoteTypeOrmRepository },
  ],
  exports: [InventarioService],
})
export class InventarioModule {}
