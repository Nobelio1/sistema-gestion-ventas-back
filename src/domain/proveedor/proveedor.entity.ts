import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('Proveedores')
export class Proveedor {
  @PrimaryGeneratedColumn({ name: 'IdProveedor' })
  idProveedor: number;

  @Column({ name: 'RUC', length: 20, unique: true })
  ruc: string;

  @Column({ name: 'RazonSocial', length: 150 })
  razonSocial: string;

  @Column({ name: 'Contacto', length: 100, nullable: true })
  contacto: string;
}
