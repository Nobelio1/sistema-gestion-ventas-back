import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Pedido } from '../pedido/pedido.entity';
import { Producto } from '../producto/producto.entity';

@Entity('DetallesPedido')
export class DetallePedido {
  @PrimaryGeneratedColumn({ name: 'IdDetalle' })
  idDetalle: number;

  @Column({ name: 'IdPedido' })
  idPedido: number;

  @Column({ name: 'IdProducto' })
  idProducto: number;

  @Column({ name: 'Cantidad', type: 'decimal', precision: 10, scale: 2 })
  cantidad: number;

  @Column({ name: 'PrecioUnitario', type: 'decimal', precision: 10, scale: 2 })
  precioUnitario: number;

  @Column({ name: 'SubTotal', type: 'decimal', precision: 10, scale: 2, insert: false, update: false, nullable: true })
  subTotal: number;

  @ManyToOne(() => Pedido, (pedido) => pedido.detalles)
  @JoinColumn({ name: 'IdPedido' })
  pedido: Pedido;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'IdProducto' })
  producto: Producto;
}
