import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Producto } from '../producto/producto.entity';

@Entity('Categorias')
export class Categoria {
  @PrimaryGeneratedColumn({ name: 'IdCategoria' })
  idCategoria: number;

  @Column({ name: 'Nombre', length: 50 })
  nombre: string;

  @Column({ name: 'Descripcion', length: 150, nullable: true })
  descripcion: string;

  @OneToMany(() => Producto, (producto) => producto.categoria)
  productos: Producto[];
}
