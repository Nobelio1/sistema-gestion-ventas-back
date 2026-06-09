import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';

@Entity('SesionesCaja')
export class SesionCaja {
  @PrimaryGeneratedColumn({ name: 'IdSesion' })
  idSesion: number;

  @Column({ name: 'IdUsuario' })
  idUsuario: number;

  @Column({ name: 'FechaApertura', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaApertura: Date;

  @Column({ name: 'FechaCierre', type: 'datetime2', nullable: true })
  fechaCierre: Date;

  @Column({ name: 'MontoApertura', type: 'decimal', precision: 10, scale: 2 })
  montoApertura: number;

  @Column({ name: 'MontoCierreEsperado', type: 'decimal', precision: 10, scale: 2, nullable: true })
  montoCierreEsperado: number;

  @Column({ name: 'MontoCierreReal', type: 'decimal', precision: 10, scale: 2, nullable: true })
  montoCierreReal: number;

  @Column({ name: 'Diferencia', type: 'decimal', precision: 10, scale: 2, insert: false, update: false, nullable: true })
  diferencia: number;

  @Column({ name: 'Estado', length: 20, default: 'ABIERTA' })
  estado: string;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'IdUsuario' })
  usuario: Usuario;
}
