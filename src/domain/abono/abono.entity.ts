import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CuentaPorCobrar } from '../cuenta-por-cobrar/cuenta-por-cobrar.entity';
import { Usuario } from '../usuario/usuario.entity';

@Entity('Abonos')
export class Abono {
  @PrimaryGeneratedColumn({ name: 'IdAbono' })
  idAbono: number;

  @Column({ name: 'IdCuenta' })
  idCuenta: number;

  @Column({ name: 'MontoAbonado', type: 'decimal', precision: 10, scale: 2 })
  montoAbonado: number;

  @Column({ name: 'FechaAbono', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaAbono: Date;

  @Column({ name: 'IdCajero' })
  idCajero: number;

  @Column({ name: 'MetodoPago', length: 30, nullable: true })
  metodoPago: string;

  @ManyToOne(() => CuentaPorCobrar, (cuenta) => cuenta.abonos)
  @JoinColumn({ name: 'IdCuenta' })
  cuenta: CuentaPorCobrar;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdCajero' })
  cajero: Usuario;
}
