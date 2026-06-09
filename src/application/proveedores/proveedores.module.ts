import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Proveedor } from '../../domain/proveedor/proveedor.entity';
import { PROVEEDOR_REPOSITORY } from '../../domain/proveedor/proveedor.repository.interface';

import { ProveedoresService } from './proveedores.service';

import { ProveedoresController } from '../../infrastructure/proveedores/controllers/proveedores.controller';
import { ProveedorTypeOrmRepository } from '../../infrastructure/proveedores/repositories/proveedor-typeorm.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Proveedor])],
  controllers: [ProveedoresController],
  providers: [
    ProveedoresService,
    { provide: PROVEEDOR_REPOSITORY, useClass: ProveedorTypeOrmRepository },
  ],
  exports: [ProveedoresService],
})
export class ProveedoresModule {}
