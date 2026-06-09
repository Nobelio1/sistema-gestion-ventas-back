import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Producto } from '../producto/producto.entity';
import { Usuario } from '../usuario/usuario.entity';
import { Proveedor } from '../proveedor/proveedor.entity';
import { Pedido } from '../pedido/pedido.entity';

@Entity('MovimientosInventario')
export class MovimientoInventario {
  @PrimaryGeneratedColumn({ name: 'IdMovimiento' })
  idMovimiento: number;

  @Column({ name: 'IdProducto' })
  idProducto: number;

  @Column({ name: 'Tipo', length: 20 })
  tipo: string;

  @Column({ name: 'Cantidad', type: 'decimal', precision: 10, scale: 2 })
  cantidad: number;

  @Column({ name: 'Fecha', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fecha: Date;

  @Column({ name: 'IdUsuario' })
  idUsuario: number;

  @Column({ name: 'IdProveedor', nullable: true })
  idProveedor: number;

  @Column({ name: 'IdPedido', nullable: true })
  idPedido: number;

  @Column({ name: 'Observaciones', length: 255, nullable: true })
  observaciones: string;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'IdProducto' })
  producto: Producto;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdUsuario' })
  usuario: Usuario;

  @ManyToOne(() => Proveedor, { nullable: true })
  @JoinColumn({ name: 'IdProveedor' })
  proveedor: Proveedor;

  @ManyToOne(() => Pedido, { nullable: true })
  @JoinColumn({ name: 'IdPedido' })
  pedido: Pedido;
}
