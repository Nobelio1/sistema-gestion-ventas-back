import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Producto } from '../producto/producto.entity';
import { Proveedor } from '../proveedor/proveedor.entity';

@Entity('Lotes')
export class Lote {
  @PrimaryGeneratedColumn({ name: 'IdLote' })
  idLote: number;

  @Column({ name: 'IdProducto' })
  idProducto: number;

  @Column({ name: 'IdProveedor' })
  idProveedor: number;

  @Column({ name: 'CodigoLote', length: 50, nullable: true })
  codigoLote: string;

  @Column({ name: 'FechaEntrada', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaEntrada: Date;

  @Column({ name: 'FechaVencimiento', type: 'datetime2' })
  fechaVencimiento: Date;

  @Column({ name: 'CantidadInicial', type: 'decimal', precision: 10, scale: 2 })
  cantidadInicial: number;

  @Column({ name: 'CantidadActual', type: 'decimal', precision: 10, scale: 2 })
  cantidadActual: number;

  @Column({ name: 'PrecioCompra', type: 'decimal', precision: 10, scale: 2 })
  precioCompra: number;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'IdProducto' })
  producto: Producto;

  @ManyToOne(() => Proveedor)
  @JoinColumn({ name: 'IdProveedor' })
  proveedor: Proveedor;
}
