import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Pedido } from '../pedido/pedido.entity';
import { Usuario } from '../usuario/usuario.entity';
import { Abono } from '../abono/abono.entity';

@Entity('CuentasPorCobrar')
export class CuentaPorCobrar {
  @PrimaryGeneratedColumn({ name: 'IdCuenta' })
  idCuenta: number;

  @Column({ name: 'IdPedido' })
  idPedido: number;

  @Column({ name: 'IdCliente' })
  idCliente: number;

  @Column({ name: 'MontoTotal', type: 'decimal', precision: 10, scale: 2 })
  montoTotal: number;

  @Column({ name: 'SaldoPendiente', type: 'decimal', precision: 10, scale: 2 })
  saldoPendiente: number;

  @Column({ name: 'Estado', length: 20, default: 'ACTIVA' })
  estado: string;

  @Column({ name: 'FechaLimite', type: 'datetime2', nullable: true })
  fechaLimite: Date;

  @ManyToOne(() => Pedido)
  @JoinColumn({ name: 'IdPedido' })
  pedido: Pedido;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdCliente' })
  cliente: Usuario;

  @OneToMany(() => Abono, (abono) => abono.cuenta)
  abonos: Abono[];
}
