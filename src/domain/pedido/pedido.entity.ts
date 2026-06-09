import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { DetallePedido } from '../detalle-pedido/detalle-pedido.entity';
import { Usuario } from '../usuario/usuario.entity';

@Entity('Pedidos')
export class Pedido {
  @PrimaryGeneratedColumn({ name: 'IdPedido' })
  idPedido: number;

  @Column({ name: 'IdCliente' })
  idCliente: number;

  @Column({ name: 'IdVendedor', nullable: true })
  idVendedor: number;

  @Column({ name: 'CanalVenta', length: 20, nullable: true })
  canalVenta: string;

  @Column({ name: 'EstadoPago', length: 20, default: 'PENDIENTE' })
  estadoPago: string;

  @Column({ name: 'EstadoPedido', length: 20, default: 'RECIBIDO' })
  estadoPedido: string;

  @Column({ name: 'MetodoPago', type: 'nvarchar', length: 30, nullable: true })
  metodoPago: string | null;

  @Column({ name: 'DireccionEnvio', type: 'nvarchar', length: 255, nullable: true })
  direccionEnvio: string | null;

  @Column({ name: 'MontoTotal', type: 'decimal', precision: 10, scale: 2, default: 0 })
  montoTotal: number;

  @Column({ name: 'FechaPedido', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaPedido: Date;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdCliente' })
  cliente: Usuario;

  @ManyToOne(() => Usuario, { nullable: true })
  @JoinColumn({ name: 'IdVendedor' })
  vendedor: Usuario;

  @OneToMany(() => DetallePedido, (detalle) => detalle.pedido, { cascade: true })
  detalles: DetallePedido[];
}
