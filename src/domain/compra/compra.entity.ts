import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Proveedor } from '../proveedor/proveedor.entity';
import { Usuario } from '../usuario/usuario.entity';

@Entity('Compras')
export class Compra {
  @PrimaryGeneratedColumn({ name: 'IdCompra' })
  idCompra: number;

  @Column({ name: 'IdProveedor' })
  idProveedor: number;

  @Column({ name: 'IdUsuario' })
  idUsuario: number;

  @Column({ name: 'NumeroFactura', length: 50, nullable: true })
  numeroFactura: string;

  @Column({ name: 'MontoTotal', type: 'decimal', precision: 10, scale: 2 })
  montoTotal: number;

  @Column({ name: 'FechaCompra', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaCompra: Date;

  @ManyToOne(() => Proveedor)
  @JoinColumn({ name: 'IdProveedor' })
  proveedor: Proveedor;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdUsuario' })
  usuario: Usuario;
}
