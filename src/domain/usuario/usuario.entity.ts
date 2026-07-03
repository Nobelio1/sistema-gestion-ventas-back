import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { RolUsuario } from './rol-usuario.enum';

@Entity('Usuarios')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'IdUsuario' })
  idUsuario: number;

  @Column({ name: 'NombreUsuario', length: 50, unique: true })
  nombreUsuario: string;

  @Column({ name: 'HashContrasena', length: 255 })
  hashContrasena: string;

  @Column({ name: 'Correo', length: 100, unique: true })
  correo: string;

  @Column({ name: 'Rol', length: 20 })
  rol: RolUsuario;

  @Column({ name: 'TipoDocumento', length: 20, nullable: true })
  tipoDocumento: string;

  @Column({ name: 'NumeroDocumento', length: 20, unique: true, nullable: true })
  numeroDocumento: string;

  @Column({ name: 'Nombres', length: 100, nullable: true })
  nombres: string;

  @Column({ name: 'Apellidos', length: 100, nullable: true })
  apellidos: string;

  @Column({ name: 'Telefono', length: 20, nullable: true })
  telefono: string;

  @Column({ name: 'TipoCliente', length: 30, default: 'REGULAR' })
  tipoCliente: string;

  @Column({ name: 'Cargo', length: 50, nullable: true })
  cargo: string;

  @Column({ name: 'Activo', type: 'bit', default: 1 })
  activo: boolean;

  @Column({ name: 'FechaCreacion', type: 'datetime2', default: () => 'SYSUTCDATETIME()' })
  fechaCreacion: Date;
}
