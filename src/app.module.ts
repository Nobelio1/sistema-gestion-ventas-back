import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';

import { AuthModule } from './application/auth/auth.module';
import { JwtAuthGuard } from './infrastructure/auth/guards/jwt-auth.guard';
import { RolesGuard } from './infrastructure/auth/guards/roles.guard';
import { InventarioModule } from './application/inventario/inventario.module';
import { VentasModule } from './application/ventas/ventas.module';
import { ProveedoresModule } from './application/proveedores/proveedores.module';
import { CajaModule } from './application/caja/caja.module';
import { ComprasModule } from './application/compras/compras.module';
import { FiadosModule } from './application/fiados/fiados.module';
import { ReportesModule } from './application/reportes/reportes.module';

import { Usuario } from './domain/usuario/usuario.entity';
import { Categoria } from './domain/categoria/categoria.entity';
import { Producto } from './domain/producto/producto.entity';
import { Proveedor } from './domain/proveedor/proveedor.entity';
import { Pedido } from './domain/pedido/pedido.entity';
import { DetallePedido } from './domain/detalle-pedido/detalle-pedido.entity';
import { MovimientoInventario } from './domain/movimiento-inventario/movimiento-inventario.entity';
import { CuentaPorCobrar } from './domain/cuenta-por-cobrar/cuenta-por-cobrar.entity';
import { Abono } from './domain/abono/abono.entity';
import { Lote } from './domain/lote/lote.entity';
import { SesionCaja } from './domain/sesion-caja/sesion-caja.entity';
import { Compra } from './domain/compra/compra.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: parseInt(configService.get<string>('DB_PORT', '1433'), 10),
        username: configService.get<string>('DB_USERNAME', 'sa'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME', 'BodegaChavin'),
        entities: [
          Usuario,
          Categoria,
          Producto,
          Proveedor,
          Pedido,
          DetallePedido,
          MovimientoInventario,
          CuentaPorCobrar,
          Abono,
          Lote,
          SesionCaja,
          Compra,
        ],
        synchronize: false,
        logging: false,
        options: {
          encrypt: false,
          trustServerCertificate: true,
          enableArithAbort: true,
          instanceName: undefined,
        },
      }),
      inject: [ConfigService],
    }),

    AuthModule,
    InventarioModule,
    VentasModule,
    ProveedoresModule,
    CajaModule,
    ComprasModule,
    FiadosModule,
    ReportesModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
